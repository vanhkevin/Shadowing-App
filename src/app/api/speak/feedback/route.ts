import { QUICK_TOPICS } from "@/data/quick-answers";
import { SONGS } from "@/data/songs";
import { PATH_USE_QUESTIONS } from "@/data/vocab-path";
import { getSayUrl, isSignedText } from "@/lib/natural-voice";
import { SPEAK_FEEDBACK_PER_DAY, SPEAK_FEEDBACK_PER_MINUTE, checkRateLimits, getRateLimitSubject } from "@/lib/rate-limit";
import { isSpeakingCoachConfigured, reviewAnswer, transcribeAnswer } from "@/lib/speaking-coach";
import { getUserContext } from "@/lib/user-data";
import { getSentenceStress } from "@/lib/word-stress";

// A one-minute answer is under this in any format a browser records.
const MAX_AUDIO_BYTES = 2_500_000;
const MAX_TEXT_LENGTH = 1500;
const QUESTIONS = new Set([
  ...QUICK_TOPICS.flatMap((topic) => topic.questions.map((item) => item.question)),
  ...PATH_USE_QUESTIONS,
  ...SONGS.flatMap((song) => song.talk.map((item) => item.question)),
]);

// Reviews a typed answer (or, with "isSpoken", one already written down), or writes down a recorded answer and reviews it.
// The question is a quick-answers or song one, or a signed line of a conversation. The audio is passed on and not kept.
export async function POST(request: Request) {
  if (!isSpeakingCoachConfigured()) return Response.json({ error: "Feedback isn't set up." }, { status: 503 });

  const form = await request.formData().catch(() => null);
  const audio = form?.get("audio");
  const question = form?.get("question");
  const typed = form?.get("text");
  const signature = form?.get("sig");
  const text = typeof typed === "string" ? typed.trim().slice(0, MAX_TEXT_LENGTH) : "";
  const recording = audio instanceof Blob && audio.size > 0 && audio.size <= MAX_AUDIO_BYTES ? audio : null;
  if ((!text && !recording) || typeof question !== "string") return Response.json({ error: "Bad request" }, { status: 400 });
  if (!QUESTIONS.has(question) && !(typeof signature === "string" && isSignedText(question, signature))) {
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
  const feedback = await reviewAnswer(question, transcript, text !== "" && !form?.has("isSpoken"), !QUESTIONS.has(question) || form?.has("sig")).catch(() => null);
  if (!feedback) return Response.json({ transcript, feedback, error: "Couldn't check your answer this time." });
  return Response.json({ transcript, feedback: { ...feedback, stress: getSentenceStress(feedback.corrected), sayUrl: getSayUrl(feedback.corrected) } });
}
