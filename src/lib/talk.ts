// The AI's side of a conversation, on Workers AI's free daily allowance (see speaking-coach.ts for the settings).
import { z } from "zod";
import type { TalkScene } from "@/data/talk-scenes";
import { askCoach, runModel } from "./speaking-coach";

// Answers in about a second for 2 neurons. The coach model stands in when it fails.
const TALK_MODEL = "@cf/google/gemma-4-26b-a4b-it";

// A conversation ends after this many answers from the learner.
export const TALK_ANSWERS = 8;
export const MAX_LINE_LENGTH = 300;
export const MAX_SAID_LENGTH = 1500;

export interface TalkTurn {
  ai: string;
  // What the learner answered.
  said: string;
}

const getSystemPrompt = (scene: TalkScene, isLast: boolean) => `You are Emma, a friendly American, talking with an English learner at CEFR level A2-B1 so they can practise. ${scene.brief}

- Stay in your part. React to what they said like a real person, then ${
  isLast
    ? "end the conversation in a warm, natural way. This is the last thing you say, so ask nothing."
    : "ask ONE short question that follows from it, or answer theirs and then ask one."
}
- At most 20 words in all, with simple everyday words. It is read out loud: plain sentences, no lists, emoji, stage directions or quotation marks.
- Their words come from speech recognition. Guess what they meant; if you really can't tell, ask what they mean in a friendly way.
- Don't correct their English or talk about it. Never ask about something they already told you.
- If they say something rude, unsafe or in another language, gently bring the conversation back.`;

// Without spaces that some fonts show as nothing, quotation marks around the line, or a speaker's name in front of it.
const cleanLine = (text: string) =>
  text
    .replace(/[\p{Zs}\s]+/gu, " ")
    .replace(/^\s*Emma:\s*/i, "")
    .trim()
    .replace(/^["“](.*)["”]$/, "$1")
    .slice(0, MAX_LINE_LENGTH);

const describeTurns = (turns: TalkTurn[]) => turns.map(({ ai, said }) => `Emma: ${ai}\nLearner: ${said}`).join("\n");

export async function getTalkReply(scene: TalkScene, turns: TalkTurn[]): Promise<string> {
  const system = getSystemPrompt(scene, turns.length >= TALK_ANSWERS);
  const messages = turns.flatMap(({ ai, said }) => [
    { role: "assistant", content: ai },
    { role: "user", content: said },
  ]);
  try {
    const result = (await runModel(
      TALK_MODEL,
      { messages: [{ role: "system", content: system }, ...messages], max_tokens: 150, chat_template_kwargs: { enable_thinking: false } },
      6_000,
    )) as { response?: string; choices?: { message?: { content?: string } }[] };
    const line = cleanLine(result.response ?? result.choices?.[0]?.message?.content ?? "");
    if (line) return line;
  } catch {
    // The coach model is asked below.
  }
  const line = cleanLine(await askCoach(system, `${describeTurns(turns)}\nEmma:`));
  if (!line) throw new Error("No reply from the model");
  return line;
}

const HELP_PROMPT = `An English learner (CEFR A2) is in a conversation and doesn't know how to answer Emma's last line.
- simpler: Emma's last line said again in the easiest words, at most 12 words.
- ideas: two different short answers the learner could say, A2 words, one sentence each, in the first person. They must fit what the learner said before.`;

const HELP_SCHEMA = {
  type: "object",
  properties: { simpler: { type: "string" }, ideas: { type: "array", items: { type: "string" } } },
  required: ["simpler", "ideas"],
};
const HelpSchema = z.object({ simpler: z.string(), ideas: z.array(z.string()).min(1) });
export type TalkHelp = z.infer<typeof HelpSchema>;

export async function getTalkHelp(scene: TalkScene, turns: TalkTurn[], question: string): Promise<TalkHelp> {
  const situation = `The situation: ${scene.intro}\n${describeTurns(turns)}\nEmma: ${question}`;
  const help = HelpSchema.parse(JSON.parse(await askCoach(HELP_PROMPT, situation, { name: "help", schema: HELP_SCHEMA })));
  return { simpler: cleanLine(help.simpler), ideas: help.ideas.slice(0, 2).map(cleanLine) };
}

export interface TalkMistake {
  said: string;
  better: string;
  why: string;
}

const HABITS_PROMPT = `You are an English coach. You get the mistakes a learner (CEFR A2-B1, Vietnamese) made in conversations, the newest first. Find the kinds of mistake that come up at least twice, such as missing articles or the past tense. Group them by rule, the most frequent first, at most 3. An empty list is right when nothing repeats.
For each: rule = a short name ("Past tense"), tip = one simple sentence on how to get it right, example = one correct sentence that shows it, count = how many of the mistakes it covers.`;

const HABITS_SCHEMA = {
  type: "object",
  properties: {
    habits: {
      type: "array",
      items: {
        type: "object",
        properties: { rule: { type: "string" }, tip: { type: "string" }, example: { type: "string" }, count: { type: "integer" } },
        required: ["rule", "tip", "example", "count"],
      },
    },
  },
  required: ["habits"],
};
const HabitsSchema = z.object({
  habits: z.array(z.object({ rule: z.string(), tip: z.string(), example: z.string(), count: z.number() })),
});
export type TalkHabit = z.infer<typeof HabitsSchema>["habits"][number];

export async function getTalkHabits(mistakes: TalkMistake[]): Promise<TalkHabit[]> {
  const list = mistakes.map(({ said, better, why }) => `"${said}" -> "${better}" (${why})`).join("\n");
  const text = await askCoach(HABITS_PROMPT, list, { name: "habits", schema: HABITS_SCHEMA });
  const { habits } = HabitsSchema.parse(JSON.parse(text.replace(/\p{Zs}/gu, " ").replaceAll("*", "")));
  return habits.filter((habit) => habit.count >= 2).slice(0, 3);
}
