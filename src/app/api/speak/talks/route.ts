import { z } from "zod";
import { getTalkScene } from "@/data/talk-scenes";
import { getSayUrl, isSignedText } from "@/lib/natural-voice";
import { WRITES_PER_MINUTE, checkRateLimits } from "@/lib/rate-limit";
import { FeedbackSchema } from "@/lib/speaking-coach";
import { MAX_LINE_LENGTH, MAX_SAID_LENGTH, TALK_ANSWERS } from "@/lib/talk";
import type { SavedTalk, TalkSummary } from "@/lib/talk-history";
import { getUserContext } from "@/lib/user-data";
import { getSentenceStress } from "@/lib/word-stress";

const MAX_BODY_LENGTH = 100_000;
// The newest conversations shown for a topic.
const LIST_LENGTH = 20;

const Line = z.object({ text: z.string().min(1).max(MAX_LINE_LENGTH), sig: z.string().max(64) });
const Feedback = FeedbackSchema.extend({ sayUrl: z.string().startsWith("/api/speak/say?").max(3000).nullable() });
const Turns = z.array(z.object({ ai: Line, said: z.string().min(1).max(MAX_SAID_LENGTH), isTyped: z.boolean(), feedback: Feedback.nullable() })).max(TALK_ANSWERS);
const TalkSchema = z.object({ id: z.uuid(), scene: z.string().max(60), line: Line, turns: Turns, isDone: z.boolean() });

const badRequest = () => Response.json({ error: "Bad request" }, { status: 400 });
const signedOut = () => Response.json({ error: "Sign in to keep your conversations." }, { status: 401 });
// Also when migration 032 hasn't run: conversations work, they just aren't kept.
const unavailable = () => Response.json({ error: "Couldn't reach your conversations." }, { status: 503 });

interface SummaryRow {
  id: string;
  answer_count: number;
  mistake_count: number;
  is_done: boolean;
  created_at: string;
}

// The learner's conversations on a topic (?scene=), or one of them in full (?id=).
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return signedOut();

  const scene = params.get("scene");
  if (scene !== null) {
    const { data, error } = await ctx.supabase
      .from("talks")
      .select("id, answer_count, mistake_count, is_done, created_at")
      .eq("scene", scene)
      .gt("answer_count", 0)
      .order("created_at", { ascending: false })
      .limit(LIST_LENGTH);
    if (error) return unavailable();
    const talks = ((data ?? []) as SummaryRow[]).map(
      (row): TalkSummary => ({ id: row.id, answers: row.answer_count, mistakes: row.mistake_count, isDone: row.is_done, createdAt: row.created_at }),
    );
    return Response.json({ talks });
  }

  const id = z.uuid().safeParse(params.get("id"));
  if (!id.success) return badRequest();
  const { data, error } = await ctx.supabase.from("talks").select("id, scene, line, turns, is_done").eq("id", id.data).maybeSingle();
  if (error) return unavailable();
  const row = data as { id: string; scene: string; line: unknown; turns: unknown; is_done: boolean } | null;
  const parsed = row ? TalkSchema.safeParse({ id: row.id, scene: row.scene, line: row.line, turns: row.turns, isDone: row.is_done }) : null;
  if (!parsed?.success) return Response.json({ error: "That conversation isn't there any more." }, { status: 404 });

  const { line, turns, isDone } = parsed.data;
  const isSigned = (item: z.infer<typeof Line>) => isSignedText(item.text, item.sig);
  // Only a line with its own signature is read out: nothing stored is signed again here.
  const toLine = (item: z.infer<typeof Line>) => ({ ...item, sayUrl: isSigned(item) ? getSayUrl(item.text) : null });
  const talk: SavedTalk = {
    id: id.data,
    line: toLine(line),
    turns: turns.map(({ ai, said, isTyped, feedback }) => ({
      ai: toLine(ai),
      said,
      isTyped,
      feedback: feedback && { ...feedback, stress: getSentenceStress(feedback.corrected) },
    })),
    isDone,
    canContinue: !isDone && turns.length < TALK_ANSWERS && [line, ...turns.map((turn) => turn.ai)].every(isSigned),
  };
  return Response.json({ talk });
}

// Keeps a conversation as it is now, in place of how it was.
export async function POST(request: Request) {
  const text = await request.text().catch(() => "");
  if (text.length > MAX_BODY_LENGTH) return badRequest();
  let body: unknown = null;
  try {
    body = JSON.parse(text);
  } catch {
    return badRequest();
  }
  const parsed = TalkSchema.safeParse(body);
  if (!parsed.success || !getTalkScene(parsed.data.scene)) return badRequest();

  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return signedOut();
  if (!(await checkRateLimits(`user:${ctx.user.id}`, [WRITES_PER_MINUTE]))) {
    return Response.json({ error: "Too many changes. Please wait a minute." }, { status: 429, headers: { "Retry-After": "60" } });
  }

  const { id, scene, line, turns, isDone } = parsed.data;
  const { error } = await ctx.supabase.from("talks").upsert(
    {
      user_id: ctx.user.id,
      id,
      scene,
      line,
      turns,
      answer_count: turns.length,
      mistake_count: turns.reduce((sum, turn) => sum + (turn.feedback?.mistakes.length ?? 0), 0),
      is_done: isDone,
    },
    { onConflict: "user_id,id" },
  );
  return error ? unavailable() : Response.json({ ok: true });
}

// Removes one of the learner's conversations for good.
export async function DELETE(request: Request) {
  const id = z.uuid().safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return badRequest();
  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return signedOut();
  if (!(await checkRateLimits(`user:${ctx.user.id}`, [WRITES_PER_MINUTE]))) {
    return Response.json({ error: "Too many changes. Please wait a minute." }, { status: 429, headers: { "Retry-After": "60" } });
  }
  const { error } = await ctx.supabase.from("talks").delete().eq("user_id", ctx.user.id).eq("id", id.data);
  return error ? unavailable() : Response.json({ ok: true });
}
