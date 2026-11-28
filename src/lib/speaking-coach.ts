// Feedback on a spoken answer, on Cloudflare Workers AI's free daily allowance: Whisper writes down what was said,
// then Llama points out grammar and word-choice mistakes and says the answer naturally, with its stress marked.
// Needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (a token with Workers AI access).
import { z } from "zod";

const TRANSCRIBE_MODEL = "@cf/openai/whisper-large-v3-turbo";
const COACH_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

const SYSTEM_PROMPT = `You are a friendly English speaking coach for a Vietnamese learner at CEFR level A2-B1. The learner answered a question out loud. You get a speech-to-text transcript, so ignore punctuation, capital letters and spelling, and never count fillers (um, uh) or self-corrections as mistakes.

Fields:
- answersQuestion: true if the transcript answers the question, even badly; false if it is about something else.
- mistakes: real grammar or word-choice mistakes only, at most 4. said = the learner's exact words, better = the fix, why = one short, simple English sentence. Empty when there are none.
- corrected: the learner's answer said naturally, keeping their meaning and ideas, with A2-B1 words, in 1-2 sentences. If they didn't answer the question, give a short natural answer to it instead.
- stressed: exactly the corrected text, but with the stressed syllable of each stressed word in CAPITALS. Stress content words (nouns, main verbs, adjectives, adverbs, negatives, question words); leave other words in lower case. Example: "I'm GOOD at COOKing. My FRIENDS ALways ASK me to make SPRING ROLLS."`;

const FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    answersQuestion: { type: "boolean" },
    mistakes: {
      type: "array",
      items: {
        type: "object",
        properties: { said: { type: "string" }, better: { type: "string" }, why: { type: "string" } },
        required: ["said", "better", "why"],
      },
    },
    corrected: { type: "string" },
    stressed: { type: "string" },
  },
  required: ["answersQuestion", "mistakes", "corrected", "stressed"],
};

const FeedbackSchema = z.object({
  answersQuestion: z.boolean(),
  mistakes: z.array(z.object({ said: z.string(), better: z.string(), why: z.string() })).max(6),
  corrected: z.string(),
  stressed: z.string(),
});

export type AnswerFeedback = z.infer<typeof FeedbackSchema>;

export function isSpeakingCoachConfigured(): boolean {
  return Boolean(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN);
}

async function runModel(model: string, body: object): Promise<unknown> {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${model}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Workers AI ${model} answered ${res.status}`);
  const { result } = (await res.json()) as { result: unknown };
  return result;
}

export async function transcribeAnswer(audio: ArrayBuffer): Promise<string> {
  const result = (await runModel(TRANSCRIBE_MODEL, {
    audio: Buffer.from(audio).toString("base64"),
    language: "en",
    // Skips silence, where Whisper tends to invent words.
    vad_filter: true,
  })) as { text?: string };
  return (result.text ?? "").trim();
}

export async function reviewAnswer(question: string, transcript: string): Promise<AnswerFeedback> {
  const result = (await runModel(COACH_MODEL, {
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Question: ${question}\nTranscript: ${transcript}` },
    ],
    response_format: { type: "json_schema", json_schema: FEEDBACK_SCHEMA },
    max_tokens: 600,
    temperature: 0.2,
  })) as { response: unknown };
  const response = typeof result.response === "string" ? JSON.parse(result.response) : result.response;
  return FeedbackSchema.parse(response);
}
