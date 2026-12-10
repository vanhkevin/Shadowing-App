// "Your coach" on Home: reads the mistakes the learner made in AI talks and quick answers, and the saved words they
// forget most, then AI names the one thing to work on and picks a grammar unit and a conversation to practise it.
// It only picks from the app's own units and scenes, so every link works.
import { cacheLife } from "next/cache";
import { z } from "zod";
import { GRAMMAR_UNITS } from "@/data/grammar";
import { TALK_SCENES } from "@/data/talk-scenes";
import { askCoach } from "./speaking-coach";
import { getUserContext } from "./user-data";

// Fewer than this and there is no pattern to find yet.
export const MIN_MISTAKES = 5;
const MAX_MISTAKES = 40;
const SESSIONS_READ = 15;
const HARD_WORDS = 6;

export interface CoachMistake {
  kind: string;
  said: string;
  better: string;
  why: string;
}

export interface CoachAdvice {
  focus: string;
  summary: string;
  examples: { said: string; better: string }[];
  grammar: { slug: string; title: string } | null;
  scene: { slug: string; title: string; reason: string } | null;
}

export type CoachState =
  { kind: "ready"; advice: CoachAdvice; hardWords: string[]; mistakeCount: number } | { kind: "too-few"; mistakeCount: number; hardWords: string[] };

interface FeedbackJson {
  mistakes?: CoachMistake[];
}

const PROMPT = `You are an English coach for a Vietnamese learner at CEFR level A2-B1. You get the grammar and word-choice mistakes they made recently when speaking or typing answers (newest first), each as: kind | what they said -> the fix | the rule.

Find the ONE pattern that comes back most often and matters most for being understood (for example past tense verbs, articles, questions, prepositions, plurals). Then write, in simple A2-B1 English, to the learner ("you"):
- focus: a short name for it, 2 to 5 words (e.g. "Past tense verbs").
- summary: 2 short sentences: what you keep doing, and one simple rule or tip to fix it.
- examples: up to 3 of their own mistakes that show it, copied exactly from the list (said and better).
- grammar: the slug of the grammar unit that helps most with it, from the list, or "none" if none fits.
- scene: the slug of one conversation from the list where this comes up a lot, so they can practise it.
- sceneReason: one short sentence on why that conversation is good practice for it.`;

const GRAMMAR_SLUGS = GRAMMAR_UNITS.map((u) => u.slug);
const SCENE_SLUGS = TALK_SCENES.map((s) => s.slug);

const SCHEMA = {
  type: "object",
  properties: {
    focus: { type: "string" },
    summary: { type: "string" },
    examples: {
      type: "array",
      items: { type: "object", properties: { said: { type: "string" }, better: { type: "string" } }, required: ["said", "better"] },
    },
    grammar: { type: "string", enum: [...GRAMMAR_SLUGS, "none"] },
    scene: { type: "string", enum: SCENE_SLUGS },
    sceneReason: { type: "string" },
  },
  required: ["focus", "summary", "examples", "grammar", "scene", "sceneReason"],
};

const AdviceSchema = z.object({
  focus: z.string(),
  summary: z.string(),
  examples: z.array(z.object({ said: z.string(), better: z.string() })),
  grammar: z.string(),
  scene: z.string(),
  sceneReason: z.string(),
});

// Cached by the mistakes themselves: the model is asked again only after new mistakes.
async function writeAdvice(mistakes: CoachMistake[]): Promise<CoachAdvice> {
  "use cache";
  cacheLife("weeks");

  const grammarList = GRAMMAR_UNITS.map((u) => `${u.slug}: ${u.title}`).join("\n");
  const sceneList = TALK_SCENES.map((s) => `${s.slug}: ${s.title}`).join("\n");
  const mistakeList = mistakes.map((m) => `${m.kind} | ${m.said} -> ${m.better} | ${m.why}`).join("\n");
  const user = `Mistakes:\n${mistakeList}\n\nGrammar units:\n${grammarList}\n\nConversations:\n${sceneList}`;
  const text = await askCoach(PROMPT, user, { name: "coach", schema: SCHEMA });
  // gpt-oss writes narrow and non-breaking spaces, which some fonts show as nothing, and bold marks in plain text.
  const raw = AdviceSchema.parse(JSON.parse(text.replace(/\p{Zs}/gu, " ").replaceAll("*", "")));

  const unit = GRAMMAR_UNITS.find((u) => u.slug === raw.grammar);
  const scene = TALK_SCENES.find((s) => s.slug === raw.scene);
  // Only examples that really are the learner's: the model sometimes writes its own.
  const examples = raw.examples
    .filter((e) => mistakes.some((m) => m.said.toLowerCase() === e.said.toLowerCase() && m.better.toLowerCase() === e.better.toLowerCase()))
    .slice(0, 3);
  return {
    focus: raw.focus,
    summary: raw.summary,
    examples,
    grammar: unit ? { slug: unit.slug, title: unit.title } : null,
    scene: scene ? { slug: scene.slug, title: scene.title, reason: raw.sceneReason } : null,
  };
}

function collectMistakes(feedbacks: (FeedbackJson | null | undefined)[]): CoachMistake[] {
  const seen = new Set<string>();
  const mistakes: CoachMistake[] = [];
  for (const feedback of feedbacks) {
    for (const m of feedback?.mistakes ?? []) {
      // Spelling only shows in typed answers and says little about how they speak.
      if (!m.said || !m.better || m.kind === "spelling") continue;
      const key = `${m.said.toLowerCase()}|${m.better.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      mistakes.push({ kind: m.kind, said: m.said.slice(0, 120), better: m.better.slice(0, 120), why: m.why.slice(0, 200) });
    }
  }
  return mistakes.slice(0, MAX_MISTAKES);
}

// Null when signed out, or when the learner's data can't be read.
export async function getCoachState(): Promise<CoachState | null> {
  const ctx = await getUserContext();
  if (!ctx) return null;
  const [talks, quick, words] = await Promise.all([
    ctx.supabase.from("talks").select("turns, created_at").order("created_at", { ascending: false }).limit(SESSIONS_READ),
    ctx.supabase.from("quick_sessions").select("entries, created_at").order("created_at", { ascending: false }).limit(SESSIONS_READ),
    ctx.supabase.from("saved_words").select("word").gte("lapses", 2).order("lapses", { ascending: false }).limit(HARD_WORDS),
  ]);
  if (words.error) return null;

  // Newest first across both kinds of practice; a table missing (migration not run) counts as no practice.
  const sessions = [
    ...((talks.data ?? []) as { turns: { feedback: FeedbackJson | null }[]; created_at: string }[]).map((t) => ({
      at: t.created_at,
      feedbacks: [...t.turns].reverse().map((turn) => turn.feedback),
    })),
    ...((quick.data ?? []) as { entries: { feedback: FeedbackJson | null }[]; created_at: string }[]).map((q) => ({
      at: q.created_at,
      feedbacks: [...q.entries].reverse().map((entry) => entry.feedback),
    })),
  ].sort((a, b) => b.at.localeCompare(a.at));
  const mistakes = collectMistakes(sessions.flatMap((s) => s.feedbacks));
  const hardWords = ((words.data ?? []) as { word: string }[]).map((w) => w.word);

  if (mistakes.length < MIN_MISTAKES) return { kind: "too-few", mistakeCount: mistakes.length, hardWords };
  try {
    return { kind: "ready", advice: await writeAdvice(mistakes), hardWords, mistakeCount: mistakes.length };
  } catch (error) {
    console.warn(`[coach] advice failed: ${String(error)}`);
    return null;
  }
}
