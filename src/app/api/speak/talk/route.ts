import { z } from "zod";
import { getPlanOpenings, getPlanTalkDay } from "@/data/plan-talks";
import { getTalkScene } from "@/data/talk-scenes";
import { getSayUrl, isSignedText, signText } from "@/lib/natural-voice";
import { getTalkNotes } from "@/lib/plan-talk";
import { SPEAK_TALK_PER_DAY, SPEAK_TALK_PER_MINUTE, checkRateLimits, getRateLimitSubject } from "@/lib/rate-limit";
import { isSpeakingCoachConfigured, transcribeAnswer } from "@/lib/speaking-coach";
import { MAX_LINE_LENGTH, MAX_SAID_LENGTH, TALK_ANSWERS, getTalkHabits, getTalkHelp, getTalkReply, getTalkSkills } from "@/lib/talk";
import { getUserContext } from "@/lib/user-data";

const MAX_AUDIO_BYTES = 2_500_000;

const Line = z.object({ text: z.string().min(1).max(MAX_LINE_LENGTH), sig: z.string().max(64) });
// The day's video in a talk of the 30-day plan.
const Video = z
  .string()
  .regex(/^[A-Za-z0-9_-]{11}$/)
  .nullish();
const Conversation = {
  scene: z.string().max(60),
  video: Video,
  // Finished turns, then the line being answered. The AI's lines are signed, so only real conversations go on.
  turns: z.array(z.object({ ai: Line, said: z.string().min(1).max(MAX_SAID_LENGTH) })).max(TALK_ANSWERS - 1),
  line: Line,
};
const RequestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), scene: z.string().max(60), video: Video }),
  z.object({ action: z.literal("answer"), ...Conversation, text: z.string().max(MAX_SAID_LENGTH).optional() }),
  z.object({ action: z.literal("help"), ...Conversation }),
  z.object({
    action: z.literal("recap"),
    mistakes: z.array(z.object({ said: z.string().max(300), better: z.string().max(300), why: z.string().max(300) })).min(2).max(40),
  }),
  // How a small talk was kept going; only looked at, so its lines need no signature.
  z.object({
    action: z.literal("skills"),
    scene: z.string().max(60),
    turns: z.array(z.object({ ai: z.string().min(1).max(MAX_LINE_LENGTH), said: z.string().min(1).max(MAX_SAID_LENGTH) })).min(1).max(TALK_ANSWERS),
  }),
]);

const toLine = (text: string) => ({ text, sig: signText(text), sayUrl: getSayUrl(text) });
const badRequest = () => Response.json({ error: "Bad request" }, { status: 400 });
const failed = () => Response.json({ error: "Couldn't do that this time. Please try again." }, { status: 502 });

function parseJson(text: FormDataEntryValue | null | undefined): unknown {
  try {
    return typeof text === "string" ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

// A conversation with the AI: its first line, its reply to a recorded or typed answer, help with answering, the
// mistakes that keep coming back, and how a small talk was kept going. The learner's browser holds the conversation; /api/speak/talks keeps it.
export async function POST(request: Request) {
  if (!isSpeakingCoachConfigured()) return Response.json({ error: "Conversations aren't set up." }, { status: 503 });

  const form = await request.formData().catch(() => null);
  const parsed = RequestSchema.safeParse(parseJson(form?.get("request")));
  if (!parsed.success) return badRequest();
  const body = parsed.data;
  const isInTalk = body.action === "answer" || body.action === "help";
  if (isInTalk && ![...body.turns.map((turn) => turn.ai), body.line].every((line) => isSignedText(line.text, line.sig))) return badRequest();

  const ctx = await getUserContext().catch(() => null);
  const subject = await getRateLimitSubject(ctx?.user.id ?? null);
  if (!(await checkRateLimits(subject, [SPEAK_TALK_PER_MINUTE, SPEAK_TALK_PER_DAY]))) {
    return Response.json({ error: "That's a lot of talking! Please wait a minute." }, { status: 429, headers: { "Retry-After": "60" } });
  }

  if (body.action === "recap") {
    const habits = await getTalkHabits(body.mistakes).catch(() => null);
    return habits ? Response.json({ habits }) : failed();
  }
  const scene = getTalkScene(body.scene);
  if (!scene) return badRequest();
  if (body.action === "skills") {
    if (!scene.isSmallTalk) return badRequest();
    const skills = await getTalkSkills(scene, body.turns).catch(() => null);
    return skills ? Response.json({ skills }) : failed();
  }
  const video = body.video ?? null;
  if (body.action === "start") {
    const day = getPlanTalkDay(scene.slug);
    const openings = day === null ? scene.openings : getPlanOpenings(day, video);
    return Response.json({ line: toLine(openings[Math.floor(Math.random() * openings.length)]) });
  }

  const turns = body.turns.map(({ ai, said }) => ({ ai: ai.text, said }));
  if (body.action === "help") {
    const notes = await getTalkNotes(scene.slug, video, turns, null);
    const help = await getTalkHelp(scene, turns, body.line.text, notes).catch(() => null);
    return help ? Response.json({ help }) : failed();
  }

  const typed = body.text?.trim() ?? "";
  const audio = form?.get("audio");
  const recording = audio instanceof Blob && audio.size > 0 && audio.size <= MAX_AUDIO_BYTES ? audio : null;
  if (!typed && !recording) return badRequest();
  const heard = !typed && recording ? await transcribeAnswer(await recording.arrayBuffer(), body.line.text).catch(() => null) : typed;
  if (heard === null) return Response.json({ error: "Couldn't hear your answer this time. Please try again." }, { status: 502 });
  const said = heard.slice(0, MAX_SAID_LENGTH);
  if (!said) return Response.json({ said });
  const answered = [...turns, { ai: body.line.text, said }];
  const notes = await getTalkNotes(scene.slug, video, answered, ctx);
  const reply = await getTalkReply(scene, answered, notes).catch(() => null);
  // What was said comes back even without a reply, so the learner doesn't have to say it again.
  if (!reply) return Response.json({ said, error: "Emma couldn't answer this time. Please try again." });
  return Response.json({ said, line: toLine(reply.line), isOver: reply.isOver });
}
