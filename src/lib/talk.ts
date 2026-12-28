// The AI's side of a conversation, on Workers AI's free daily allowance (see speaking-coach.ts for the settings).
import { z } from "zod";
import type { TalkScene } from "@/data/talk-scenes";
import type { TalkNotes } from "./plan-talk";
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

// notes: only in a talk of the 30-day plan.
const getSystemPrompt = (scene: TalkScene, isLast: boolean, notes: TalkNotes | null) => `You are Emma, a friendly American, talking with an English learner at CEFR level A2-B1 so they can practise. ${scene.brief}${notes ? `

${notes.forEmma}` : ""}

Talk the way a real person in your part talks out loud: relaxed, warm, with contractions (I'll, you're, that's) and small everyday reactions ("Oh, nice", "Sure thing", "No worries", "Mm, good choice"). Respond to what they actually said, using their words or details.
- ${
  isLast
    ? "This is the last thing you say: wrap up the conversation in a warm, natural way."
    : "Keep it moving with ONE short question. If they asked you something, answer it first."
}
${
  isLast
    ? ""
    : "- The point is to make them talk, so your question starts with What, Which, How, Where, When or Why, or offers a choice of two things. Never a question that \"yes\" or \"no\" answers (Do you..., Would you..., Are you..., Can I...).\n- If they only said a word or two, react to it and ask for a little more about it.\n"
}${
  !isLast && scene.isSmallTalk
    ? "- This is small talk, and keeping it going is what they practise. Share bits of your own life too (an opinion, your day, a little story). About one reply in three, just share something and ask nothing, so they have to react or ask you back. When they ask you something, answer with a detail.\n"
    : ""
}${
  !isLast && scene.endsWhenTheyLeave
    ? `- When they say they need to go, let them: say a warm goodbye with no question, and write ${END_MARK} at the very end.
`
    : ""
}- When they made a real grammar or word mistake (not a small slip like "thank" for "thanks"), first say back what they meant in correct English, keeping their words but speaking to them (their "I" is your "you"), as a friend would (They: "I want drink a orange juice" -> "Sure, you want an orange juice."). Never say it was wrong. When their mistake is in a question to you, just answer it; don't repeat the question.
- If they didn't answer your question (they only said hello, or something unclear), reply to that naturally and ask it again in other words. Never pretend they answered.
- Don't start two replies the same way, and don't use "Great" or "Awesome" more than once in the whole conversation.
- At most 25 words in all, with simple everyday words. It is read out loud: plain sentences, no lists, emoji, stage directions or quotation marks.
- Their words come from speech recognition. Guess what they meant; if you really can't tell, ask what they mean in a friendly way.
- Never point out mistakes or talk about their English.
- If they say something rude, unsafe or in another language, gently bring the conversation back.

How it should sound, in another situation (a bike rental shop), only to show the tone. Don't reuse these lines:
They: "Hello" (to "How long do you need a bike for?") -> "Hey there! So, just for today, or a few days?"
They: "I want a big bike" -> "Okay, sure. For the city or the hills? The hills here are no joke."
They: "Which one is good?" -> "Honestly? This blue one. It's light and easy to ride. Where are you heading?"
They: "I want rent bike two day" -> "Sure, you want to rent one for two days. What kind of riding do you like?"
They: "Yes" (to "Have you ridden here before?") -> "Oh, nice! Where did you go last time?"
Not like this: "Great. Would you like a helmet?" (stiff, ignores what they said, and a yes or no is enough to answer it)${
  isLast ? "\n\nThe conversation ends now: finish whatever is left yourself, in the way that fits your part, and say goodbye. No question at all." : notes ? `\n\n${notes.now}` : ""
}`;

// Emma writes this after her goodbye when the learner has ended the chat themselves.
const END_MARK = "[END]";

// Without spaces that some fonts show as nothing, quotation marks around the line, or a speaker's name in front of it.
const cleanLine = (text: string) =>
  text
    .replace(/[\p{Zs}\s]+/gu, " ")
    .replace(/^\s*Emma:\s*/i, "")
    .trim()
    .replace(/^["“](.*)["”]$/, "$1")
    .slice(0, MAX_LINE_LENGTH);

const describeTurns = (turns: TalkTurn[]) => turns.map(({ ai, said }) => `Emma: ${ai}\nLearner: ${said}`).join("\n");

const getStatements = (line: string) => (line.match(/[^.!?]+[.!?]*/g) ?? []).filter((sentence) => !sentence.includes("?")).join("").trim();

// The last line asks nothing, since the learner can't answer it; a question the model still adds is left out.
const dropQuestions = (line: string) => getStatements(line) || line;

export interface TalkReply {
  line: string;
  // The conversation ends here: the last answer, or the learner said goodbye where they may.
  isOver: boolean;
}

async function askTalkModel(messages: { role: string; content: string }[], temperature: number): Promise<string> {
  const result = (await runModel(TALK_MODEL, { messages, max_tokens: 150, temperature, chat_template_kwargs: { enable_thinking: false } }, 6_000)) as {
    response?: string;
    choices?: { message?: { content?: string } }[];
  };
  return result.response ?? result.choices?.[0]?.message?.content ?? "";
}

const REMEMBER_PROMPT = `You are Emma, a friendly American. Below is what an English learner told you, their friend, last time. Pick the one thing that is nicest to ask about again: a plan, a person, a hobby or a feeling. Write one or two short sentences in simple words (A2), at most 25 words in all: first "Last time you told me ...", then one question about how it is going now or how it went. Use only what they really said, in correct English. If they said nothing worth asking about, write only NONE.`;

// How Emma brings up something from the learner's last talk; null when there is nothing to ask about.
export async function getMemoryLine(said: string[]): Promise<string | null> {
  const text = cleanLine(await askTalkModel([{ role: "user", content: `${REMEMBER_PROMPT}\n\n${said.map((answer) => `- ${answer}`).join("\n")}` }], 0.3));
  return text.startsWith("Last time") && text.includes("?") ? text : null;
}

const getWords = (text: string) => new Set(text.toLowerCase().match(/[a-z']+/g) ?? []);
const getQuestions = (line: string) => line.match(/[^.!?]+\?/g) ?? [];

// Goes last, right before the reply: among the other rules the model often missed it.
const describeKnown = (turns: TalkTurn[]) => `

What they have already told you:
${turns.map(({ said }) => `- ${said}`).join("\n")}
You have already asked: ${turns.flatMap(({ ai }) => getQuestions(ai)).join(" ")}
If you ask something now, it must be new: not one of these questions, in the same or other words, and not one that what they told you already answers, even when they said it as an answer to something else. No "How about you?" about a thing they have told you. Ask about one time it happened, a person in it, a plan, or another side of it.`;

// "What about you?" on its own: mostly about something the learner has just told her. "What about your sister?" is fine.
const BARE_ASK_BACK = /(?:\b(?:and|so|but),? )?\b(?:(?:what|how) about you|and you)(?:,? \p{Lu}\p{L}+)?\?/giu;
const dropAskBack = (line: string) => line.replace(BARE_ASK_BACK, "").replace(/\s+/g, " ").replace(/,? ?$/, (end) => (end.startsWith(",") ? "." : "")) || line;

// Whether the line asks again, in nearly the same words, what Emma has asked before.
function isAskedBefore(line: string, turns: TalkTurn[]): boolean {
  const asked = turns.flatMap(({ ai }) => getQuestions(ai)).map(getWords);
  return getQuestions(line)
    .map(getWords)
    .some((words) => words.size > 2 && asked.some((before) => [...words].filter((word) => before.has(word)).length >= 0.8 * words.size));
}

export async function getTalkReply(scene: TalkScene, turns: TalkTurn[], notes: TalkNotes | null): Promise<TalkReply> {
  const isLast = turns.length >= TALK_ANSWERS;
  const isAsking = !isLast && !notes?.bridge;
  const system = getSystemPrompt(scene, isLast, notes) + (isAsking ? describeKnown(turns) : "");
  const finish = (text: string): TalkReply | null => {
    const hasLeft = Boolean(scene.endsWhenTheyLeave) && text.includes(END_MARK);
    const line = cleanLine(text.replaceAll(END_MARK, ""));
    if (!line) return null;
    const isOver = isLast || hasLeft;
    if (!isOver && notes?.bridge) return { line: `${getStatements(line).slice(0, MAX_LINE_LENGTH - notes.bridge.length - 1)} ${notes.bridge}`.trim(), isOver };
    return { line: isOver ? dropQuestions(line) : line, isOver };
  };
  const messages = turns.flatMap(({ ai, said }) => [
    { role: "assistant", content: ai },
    { role: "user", content: said },
  ]);
  try {
    const ask = async () => finish(await askTalkModel([{ role: "system", content: system }, ...messages], 0.8));
    const reply = await ask();
    const isRepeat = reply !== null && isAsking && (reply.line.search(BARE_ASK_BACK) >= 0 || isAskedBefore(reply.line, turns));
    const best = isRepeat ? ((await ask().catch(() => null)) ?? reply) : reply;
    if (best) return { ...best, line: dropAskBack(best.line) };
  } catch {
    // The coach model is asked below.
  }
  const reply = finish(await askCoach(system, `${describeTurns(turns)}
Emma:`));
  if (!reply) throw new Error("No reply from the model");
  return reply;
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

export async function getTalkHelp(scene: TalkScene, turns: TalkTurn[], question: string, notes: TalkNotes | null): Promise<TalkHelp> {
  const situation = `The situation: ${notes?.forHelp ?? scene.intro}\n${describeTurns(turns)}\nEmma: ${question}`;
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

export const SMALL_TALK_SKILLS = ["Reacting", "Saying more", "Asking back"] as const;

const SKILLS_PROMPT = `You are an English coach. A learner (CEFR A2-B1, Vietnamese) just made small talk with Emma. Judge how they kept the chat going, not their grammar, on three skills:
- Reacting: they showed interest in what Emma said ("Oh really?", "That sounds fun", "Lucky you!").
- Saying more: their answers gave a detail or a reason, not only "yes", "good" or one word.
- Asking back: they asked Emma questions too ("How about you?", "What did you do?").
For each: isGood = whether they mostly did it, note = one short, kind sentence to the learner ("you") on what they did, naming one of their answers, tip = the exact words they could have said at a real moment of this chat (only those words: no "I could say", no quotation marks), A2-B1, one or two short sentences.`;

const SKILLS_SCHEMA = {
  type: "object",
  properties: {
    skills: {
      type: "array",
      items: {
        type: "object",
        properties: { skill: { type: "string", enum: [...SMALL_TALK_SKILLS] }, isGood: { type: "boolean" }, note: { type: "string" }, tip: { type: "string" } },
        required: ["skill", "isGood", "note", "tip"],
      },
    },
  },
  required: ["skills"],
};
const SkillsSchema = z.object({
  skills: z.array(z.object({ skill: z.enum(SMALL_TALK_SKILLS), isGood: z.boolean(), note: z.string(), tip: z.string() })),
});
export type TalkSkill = z.infer<typeof SkillsSchema>["skills"][number];

// How the learner kept a small talk going: one note and one sentence to try for each skill, in a fixed order.
export async function getTalkSkills(scene: TalkScene, turns: TalkTurn[]): Promise<TalkSkill[]> {
  const text = await askCoach(SKILLS_PROMPT, `The situation: ${scene.intro}\n${describeTurns(turns)}`, { name: "skills", schema: SKILLS_SCHEMA });
  const { skills } = SkillsSchema.parse(JSON.parse(text.replace(/\p{Zs}/gu, " ").replaceAll("*", "")));
  return SMALL_TALK_SKILLS.flatMap((name) => {
    const found = skills.find((item) => item.skill === name);
    return found ? [{ ...found, note: cleanLine(found.note), tip: cleanLine(found.tip) }] : [];
  });
}
