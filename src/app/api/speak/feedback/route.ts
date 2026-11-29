import { QUICK_TOPICS } from "@/data/quick-answers";
import { SONGS } from "@/data/songs";
import { getSayUrl } from "@/lib/natural-voice";
import { SPEAK_FEEDBACK_PER_DAY, SPEAK_FEEDBACK_PER_MINUTE, checkRateLimits, getRateLimitSubject } from "@/lib/rate-limit";
import { isSpeakingCoachConfigured, reviewAnswer, transcribeAnswer } from "@/lib/speaking-coach";
import { getUserContext } from "@/lib/user-data";
import { getSentenceStress } from "@/lib/word-stress";

// A one-minute answer is under this in any format a browser records.
const MAX_AUDIO_BYTES = 2_500_000;
const MAX_TEXT_LENGTH = 600;
const QUESTIONS = new Set([
  ...QUICK_TOPICS.flatMap((topic) => topic.questions.map((item) => item.question)),
  ...SONGS.flatMap((song) => song.talk.map((item) => item.question)),
]);

// Reviews a typed answer, or writes down a recorded answer to a quick-answers or song question and reviews it. The audio is passed on and not kept.
export async function POST(request: Request) {
  if (!isSpeakingCoachConfigured()) return Response.json({ error: "Feedback isn't set up." }, { status: 503 });

  const form = await request.formData().catch(() => null);
  const audio = form?.get("audio");
  const question = form?.get("question");
  const typed = form?.get("text");
  const text = typeof typed === "string" ? typed.trim().slice(0, MAX_TEXT_LENGTH) : "";
  const recording = audio instanceof Blob && audio.size > 0 && audio.size <= MAX_AUDIO_BYTES ? audio : null;
  if ((!text && !recording) || typeof question !== "string" || !QUESTIONS.has(question)) {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  const ctx = await getUserContext().catch(() => null);
  const subject = await getRateLimitSubject(ctx?.user.id ?? null);
  if (!(await checkRateLimits(subject, [SPEAK_FEEDBACK_PER_MINUTE, SPEAK_FEEDBACK_PER_DAY]))) {
    return Response.json({ error: "Too many answers checked. Please wait a minute." }, { status: 429, headers: { "Retry-After": "60" } });
  }

  const transcript = recording && !text ? await transcribeAnswer(await recording.arrayBuffer(), question).catch(() => null) : text;
  if (transcript === null) return Response.json({ error: "Couldn't hear your answer this time." }, { status: 502 });
  if (!transcript) return Response.json({ transcript, feedback: null });
  const feedback = await reviewAnswer(question, transcript, text !== "").catch(() => null);
  if (!feedback) return Response.json({ transcript, feedback, error: "Couldn't check your answer this time." });
  return Response.json({ transcript, feedback: { ...feedback, stress: getSentenceStress(feedback.corrected), sayUrl: getSayUrl(feedback.corrected) } });
}
