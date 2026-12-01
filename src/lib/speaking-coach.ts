// Feedback on a spoken or typed answer, on Cloudflare Workers AI's free daily allowance: Whisper writes down what was said,
// then gpt-oss works out what the learner meant, points out grammar and word-choice mistakes and says it naturally.
// Needs CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (a token with Workers AI access).
import { z } from "zod";

const TRANSCRIBE_MODEL = "@cf/openai/whisper-large-v3-turbo";
// Understood learners' meaning better than Llama 3.3 70B and Mistral Small in tests, in 3-8 s with low reasoning.
const COACH_MODEL = "@cf/openai/gpt-oss-120b";

const getSystemPrompt = (isTalk: boolean) => `You are an English speaking coach for a Vietnamese learner at CEFR level A2-B1. ${
  isTalk
    ? "They are in a conversation. You get the other person's last line and a speech-to-text transcript of the learner's reply."
    : "The learner answered a question out loud, as fast as they could. You get a speech-to-text transcript of it."
}

The transcript is imperfect: punctuation, capitals and spelling come from the machine, and a word that makes no sense there (often a name or a place) was probably misheard. Never count those, capital letters (i for I), punctuation, fillers (um, uh) or self-corrections as mistakes.

Work in this order:
1. meaning: one sentence to the learner, starting "You wanted to say", saying what they meant, read in the light of the question. Guess sensibly; for a misheard word, use the most likely real word, or "a place", "a person" and so on.
2. answersQuestion: ${
  isTalk
    ? "true for any reply you can make sense of. Asking something back, asking what a word means, ordering, refusing or changing the subject are all fine in a conversation. false only for words you can't make sense of."
    : "whether they answered the question, even indirectly."
}
3. corrected: what a native speaker would say to mean the same, with A2-B1 words. ${
  isTalk
    ? "It is the learner's own reply, as short as theirs; if they asked something, it is that same question asked correctly (\"and you how many people in family\" becomes \"How many people are there in your family?\"). Never answer the other person's line for them."
    : `Answer the question directly first (e.g. "I'm good at ..." for "What are you good at?"), then the learner's own ideas.`
} Add no new ideas or sentences of your own. Leave out a misheard word you can't guess; never put a new idea in its place. Keep every word that was already correct (don't swap "go" for "get" or "friend" for "friends").${
  isTalk ? "" : " If they didn't answer the question, give a short, simple example answer to it instead."
}
4. mistakes: the grammar and word-choice mistakes you fixed in corrected, the most useful first, at most 4: missing or wrong articles, plurals, verb forms, prepositions, word order, wrong words. said = their exact words, better = the fixed words, why = a short, simple rule in English the learner can use again (e.g. "After 'good at', use the -ing form."). Never list a misheard word, capitals, fillers or a missing answer to the question. Empty if there are none, or if they didn't answer the question.`;

// What changes when the answer was typed: spelling counts, and nothing was misheard.
const TYPED_NOTE = `

This answer was TYPED, not spoken, so ignore what is said above about transcripts and misheard words:
- fixed: the learner's own text with every spelling, grammar, capital letter and punctuation mistake fixed and nothing else changed. Fix every one, such as a wrong tense or a missing article, but keep their words and word order.
- mistakes: each misspelled word (kind "spelling") and each grammar mistake you fixed in fixed, at most 8, even if the question wasn't answered. said and better are the few words that change. Leave out capital letters and punctuation.
- corrected must be spelled and punctuated correctly.`;

const FEEDBACK_SCHEMA = {
  type: "object",
  properties: {
    meaning: { type: "string" },
    answersQuestion: { type: "boolean" },
    corrected: { type: "string" },
    mistakes: {
      type: "array",
      items: {
        type: "object",
        properties: {
          kind: { type: "string", enum: ["spelling", "grammar", "word choice"] },
          said: { type: "string" },
          better: { type: "string" },
          why: { type: "string" },
        },
        required: ["kind", "said", "better", "why"],
      },
    },
  },
  required: ["meaning", "answersQuestion", "corrected", "mistakes"],
};

const { mistakes, ...properties } = FEEDBACK_SCHEMA.properties;
const TYPED_SCHEMA = {
  ...FEEDBACK_SCHEMA,
  // In this order: the mistakes are read off the fixed text.
  properties: { ...properties, fixed: { type: "string" }, mistakes },
  required: [...FEEDBACK_SCHEMA.required, "fixed"],
};

export const FeedbackSchema = z.object({
  meaning: z.string(),
  answersQuestion: z.boolean(),
  mistakes: z.array(z.object({ kind: z.string(), said: z.string(), better: z.string(), why: z.string() })).max(12),
  corrected: z.string(),
  // A typed answer with only its mistakes fixed.
  fixed: z.string().optional(),
});

export type AnswerFeedback = z.infer<typeof FeedbackSchema>;

export function isSpeakingCoachConfigured(): boolean {
  return Boolean(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN);
}

export async function runModel(model: string, body: object, timeoutMs = 40_000): Promise<unknown> {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${model}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`Workers AI ${model} answered ${res.status}`);
  const { result } = (await res.json()) as { result: unknown };
  return result;
}

// The question, given as earlier context, helps Whisper pick the words an answer to it would use.
export async function transcribeAnswer(audio: ArrayBuffer, question: string): Promise<string> {
  const result = (await runModel(TRANSCRIBE_MODEL, {
    audio: Buffer.from(audio).toString("base64"),
    language: "en",
    initial_prompt: question,
    // Skips silence, where Whisper tends to invent words.
    vad_filter: true,
  })) as { text?: string };
  return (result.text ?? "").trim();
}

// gpt-oss takes the Responses API format. With a format, the text is JSON that follows its schema.
export async function askCoach(system: string, user: string, format?: { name: string; schema: object }): Promise<string> {
  const result = (await runModel(COACH_MODEL, {
    input: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    ...(format && { text: { format: { type: "json_schema", ...format } } }),
    reasoning: { effort: "low" },
    max_output_tokens: 2500,
  })) as { output?: { type: string; content?: { text?: string }[] }[] };
  const text = result.output?.find((item) => item.type === "message")?.content?.[0]?.text;
  if (!text) throw new Error("No answer from the model");
  return text;
}

// Now and then the model's JSON never closes; asking again gives a good one.
async function askFeedback(system: string, user: string, isTyped: boolean): Promise<AnswerFeedback> {
  const text = await askCoach(system, user, { name: "feedback", schema: isTyped ? TYPED_SCHEMA : FEEDBACK_SCHEMA });
  // gpt-oss writes narrow and non-breaking spaces, which some fonts show as nothing.
  return FeedbackSchema.parse(JSON.parse(text.replace(/\p{Zs}/gu, " ")));
}

// The model sometimes lists a mistake and leaves it in the fixed text.
function fixListedMistakes(fixed: string, found: AnswerFeedback["mistakes"]): string {
  return found.reduce((text, { said, better }) => {
    if (!said || text.toLowerCase().includes(better.toLowerCase())) return text;
    const pattern = new RegExp(`(?<![\\p{L}'])${said.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}'])`, "iu");
    return text.replace(pattern, () => better);
  }, fixed);
}

// Several entries for the same words say one thing in pieces; the fullest one is kept.
function dropRepeats(mistakes: AnswerFeedback["mistakes"]): AnswerFeedback["mistakes"] {
  return mistakes.filter(({ said, better }, i) =>
    mistakes.every((other, j) => i === j || other.said.toLowerCase() !== said.toLowerCase() || better.length > other.better.length || (better.length === other.better.length && i < j)),
  );
}

export async function reviewAnswer(question: string, answer: string, isTyped = false, isTalk = false): Promise<AnswerFeedback> {
  const system = getSystemPrompt(isTalk) + (isTyped ? TYPED_NOTE : "");
  const user = `${isTalk ? "The other person" : "Question"}: ${question}\n${isTyped ? "Typed answer" : "Transcript"}: ${answer}`;
  const feedback = await askFeedback(system, user, isTyped).catch(() => askFeedback(system, user, isTyped));
  feedback.mistakes = dropRepeats(feedback.mistakes);
  if (feedback.fixed) feedback.fixed = fixListedMistakes(feedback.fixed, feedback.mistakes);
  // Off-topic speech may just be misheard; its mistakes would be guesses. Typed mistakes are there to see.
  if (!feedback.answersQuestion && !isTyped) return { ...feedback, mistakes: [] };
  // Capital letters alone aren't worth an entry; a typed answer's corrected text shows them.
  return { ...feedback, mistakes: feedback.mistakes.filter((mistake) => mistake.said.toLowerCase() !== mistake.better.toLowerCase()) };
}
