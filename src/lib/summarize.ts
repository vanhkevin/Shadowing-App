// Writes a short learner-friendly summary for stored lessons (public.lessons.summary), once per video. The batch
// (scripts/summarize-lessons.ts, the cron route /api/cron/summaries) uses Claude and moves to Workers AI when Claude
// can't be used; a pasted video gets its summary from Workers AI when its Summary tab is first opened, so learners
// never trigger a paid call. Kept free of Next.js imports so the script can use it.
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { LessonSummary, Sentence } from "./lesson";
import { askCoach, isSpeakingCoachConfigured } from "./speaking-coach";
import { createAdminClient } from "./supabase/admin";

const MODEL_ID = process.env.MODEL_ID ?? "claude-opus-5-5";
const MAX_TRANSCRIPT_CHARS = 30000;

const SYSTEM_PROMPT = `You summarise English-learning videos for learners at CEFR level A2 to B1.

Rules:
- Use only common A2–B1 words and short sentences (under 15 words).
- Write in English.
- Base everything on the transcript; never add facts that aren't in it.

Fields:
- overview: 2–3 sentences saying what the video is about and who is speaking.
- keyPoints: 3–5 main points, one short sentence each, in the order they come up.
- keyWords: up to 8 words or phrases exactly as they appear in the transcript that a learner can reuse in everyday conversations on other topics: phrasal verbs, collocations and fixed phrases (good: "come from", "make sure", "look forward to", "in the end", "it depends"). Mostly 2–4 word phrases; a single word only if people use it every day and it is B1 or easier. Not words that only fit this video (bad: "fine water", "four drawers", "pointing upwards"), and never technical terms, abbreviations, names or words an A2 learner already knows. Fewer is fine when the video has few. Each with a simple meaning and usage: one short sentence on when or how people use it in everyday life, not in this video.`;

const SummarySchema = z.object({
  overview: z.string(),
  keyPoints: z.array(z.string()),
  keyWords: z.array(z.object({ word: z.string(), meaning: z.string(), usage: z.string() })),
});

const SUMMARY_JSON_SCHEMA = {
  type: "object",
  properties: {
    overview: { type: "string" },
    keyPoints: { type: "array", items: { type: "string" } },
    keyWords: {
      type: "array",
      items: {
        type: "object",
        properties: { word: { type: "string" }, meaning: { type: "string" }, usage: { type: "string" } },
        required: ["word", "meaning", "usage"],
      },
    },
  },
  required: ["overview", "keyPoints", "keyWords"],
};

// Workers AI reads the start of a long video: enough for what it is about and its useful words.
const MAX_WORKERS_TRANSCRIPT_CHARS = 20000;
const MAX_KEY_WORDS = 8;

const toTranscript = (sentences: Sentence[], maxChars: number) =>
  sentences
    .map((s) => s.text)
    .join(" ")
    .slice(0, maxChars);

// Only words the video really says (the "In the video" button finds them there), at most 8.
function finishSummary(parsed: z.infer<typeof SummarySchema>, transcript: string): LessonSummary {
  const said = transcript.toLowerCase();
  const keyWords = parsed.keyWords
    .map((k) => ({ word: k.word.trim(), meaning: k.meaning.trim(), usage: k.usage.trim() }))
    .filter((k) => k.word && said.includes(k.word.toLowerCase()))
    .slice(0, MAX_KEY_WORDS);
  return { overview: parsed.overview, keyPoints: parsed.keyPoints.slice(0, 5), keyWords, source: "ai" };
}

export async function writeSummaryWithWorkersAI(title: string, sentences: Sentence[]): Promise<LessonSummary> {
  const transcript = toTranscript(sentences, MAX_WORKERS_TRANSCRIPT_CHARS);
  const user = `Title: ${title}\n\n<transcript>\n${transcript}\n</transcript>`;
  const ask = async () => {
    const text = await askCoach(SYSTEM_PROMPT, user, { name: "summary", schema: SUMMARY_JSON_SCHEMA });
    // gpt-oss writes narrow and non-breaking spaces, which some fonts show as nothing, and bold marks in plain text.
    return SummarySchema.parse(JSON.parse(text.replace(/\p{Zs}/gu, " ").replaceAll("*", "")));
  };
  // Now and then the model's JSON never closes; asking again gives a good one.
  return finishSummary(await ask().catch(ask), transcript);
}

const isClaudeUnusable = (err: unknown) => err instanceof Anthropic.APIError && (err.status === 400 || err.status === 401 || err.status === 403);

export interface SummarizeOptions {
  // Rewrite lessons that already have a summary.
  isForce?: boolean;
  // At most this many lessons in one run.
  limit?: number;
  // Never call Claude (the cron: it must not spend API credits on its own).
  isWorkersOnly?: boolean;
  onProgress?: (message: string) => void;
}

export interface SummarizeResult {
  done: number;
  failed: number;
  remaining: number;
  // Set when a call failed in a way every later call would too (no credits, bad key).
  fatalError?: string;
}

export async function summarizeLessons({
  isForce = false,
  limit,
  isWorkersOnly = false,
  onProgress = () => {},
}: SummarizeOptions = {}): Promise<SummarizeResult> {
  const admin = createAdminClient();
  if (!admin) throw new Error("Missing Supabase settings or SUPABASE_SERVICE_ROLE_KEY");
  const canUseWorkers = isSpeakingCoachConfigured();
  const hasClaude = Boolean(process.env.ANTHROPIC_API_KEY) && !isWorkersOnly;
  if (!hasClaude && !canUseWorkers)
    throw new Error(isWorkersOnly ? "Missing Workers AI settings" : "Missing ANTHROPIC_API_KEY and Workers AI settings");

  let query = admin.from("lessons").select("video_id, title, sentences", { count: "exact" });
  if (!isForce) query = query.is("summary", null);
  if (limit) query = query.limit(limit);
  const { data, count, error } = await query;
  if (error) throw new Error(`Can't read lessons: ${error.message}`);
  const lessons = (data ?? []) as { video_id: string; title: string; sentences: Sentence[] }[];
  onProgress(`${lessons.length} of ${count ?? lessons.length} lessons to summarise in this run`);

  const workspaceId = process.env.ANTHROPIC_WORKSPACE_ID;
  // The SDK throws without a key, so there is no client then.
  const client = hasClaude ? new Anthropic(workspaceId ? { defaultHeaders: { "anthropic-workspace-id": workspaceId } } : {}) : null;
  // Claude while it works; Workers AI from the first lesson it can't do because of the key, credits or request.
  let isUsingClaude = client !== null;

  const writeWithClaude = async (title: string, transcript: string): Promise<LessonSummary> => {
    if (!client) throw new Error("Missing ANTHROPIC_API_KEY");
    const response = await client.beta.messages.parse({
      model: MODEL_ID,
      max_tokens: 4000,
      output_config: { effort: "low", format: betaZodOutputFormat(SummarySchema) },
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: `Title: ${title}\n\n<transcript>\n${transcript}\n</transcript>` }],
    });
    const parsed = response.parsed_output;
    if (!parsed) throw new Error("No summary in the response");
    return finishSummary(parsed, transcript);
  };

  let done = 0;
  let failed = 0;
  for (const lesson of lessons) {
    try {
      let summary: LessonSummary;
      try {
        summary = isUsingClaude
          ? await writeWithClaude(lesson.title, toTranscript(lesson.sentences, MAX_TRANSCRIPT_CHARS))
          : await writeSummaryWithWorkersAI(lesson.title, lesson.sentences);
      } catch (err) {
        if (!isUsingClaude || !isClaudeUnusable(err)) throw err;
        const detail = err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : String(err);
        if (!canUseWorkers) return { done, failed: failed + 1, remaining: (count ?? lessons.length) - done, fatalError: detail };
        onProgress(`Claude can't be used (${detail}); moving to Workers AI`);
        isUsingClaude = false;
        summary = await writeSummaryWithWorkersAI(lesson.title, lesson.sentences);
      }
      const { error: saveError } = await admin.from("lessons").update({ summary }).eq("video_id", lesson.video_id);
      if (saveError) throw new Error(saveError.message);
      onProgress(`[${++done}/${lessons.length}] ${lesson.title}`);
    } catch (err) {
      failed++;
      const detail = err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : String(err);
      onProgress(`${lesson.video_id} ${lesson.title}: ${detail}`);
    }
  }
  return { done, failed, remaining: (count ?? lessons.length) - done };
}
