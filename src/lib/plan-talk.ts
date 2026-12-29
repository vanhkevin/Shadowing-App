// What Emma knows in a day's talk of the 30-day plan: the day's video and read, the learner's words, and what they told
// her last time.
import { READS } from "@/data/reads";
import { getPlanTalkDay, getPlanTalkTopicDay, getPlanWords, getReadBridge, getRecallQuestion } from "@/data/plan-talks";
import { isRepeatDay } from "@/data/plan-ids";
import { getStoredLesson } from "./lessons";
import { getMemoryLine, type TalkTurn } from "./talk";
import type { getUserContext } from "./user-data";
import { isWordUsed } from "./word-use";

type UserContext = NonNullable<Awaited<ReturnType<typeof getUserContext>>>;

// The chat is about the video first; after this many answers Emma moves on to the read.
const VIDEO_ANSWERS = 3;
// Before that, once, she asks about something from the learner's last talk.
const MEMORY_ANSWERS = 2;
// And after these many, she asks something with a word from an earlier day.
const RECALL_ANSWERS = [5, 7];

export interface TalkNotes {
  // For Emma: what she knows, and what to do in her next line.
  forEmma: string;
  now: string;
  // Said right after her reply: something from last time, how she moves on to the read, or a question with an earlier word.
  bridge: string | null;
  // For help with answering: what the chat is about, and words worth using.
  forHelp: string;
}

export async function getTalkNotes(scene: string, videoId: string | null, turns: TalkTurn[], ctx: UserContext | null): Promise<TalkNotes | null> {
  const day = getPlanTalkDay(scene);
  if (day === null) return null;
  const topicDay = getPlanTalkTopicDay(day);
  const read = READS[topicDay - 1];
  const answers = turns.length;
  const [lesson, memory] = await Promise.all([
    videoId ? getStoredLesson(videoId).catch(() => null) : null,
    answers === MEMORY_ANSWERS && ctx ? getMemory(ctx, scene).catch(() => null) : null,
  ]);
  const said = turns.map((turn) => turn.said).join(". ");
  const wordsLeft = getPlanWords(topicDay, videoId).filter((item) => !isWordUsed(item.word, said));

  const video = lesson
    ? `"${lesson.title}"${lesson.summary ? `: ${lesson.summary.overview} ${lesson.summary.keyPoints.join(" ")}` : ""}`
    : "a short video in easy English (you don't remember its details, so ask the learner about it)";
  const text = read.blocks.flatMap((block) => (block.type === "p" ? [block.text] : [])).join("\n");
  const recallIndex = RECALL_ANSWERS.indexOf(answers);
  const recall = recallIndex >= 0 ? getRecallQuestion(day, recallIndex) : null;
  const bridge = answers === VIDEO_ANSWERS ? getReadBridge(topicDay) : (recall ?? memory);
  const isAfterRecall = RECALL_ANSWERS.includes(answers - 1) && getRecallQuestion(day, RECALL_ANSWERS.indexOf(answers - 1)) !== null;
  const now = bridge
    ? "In this reply, only react to what they just said, in one short sentence. If they asked you something, answer it. No question at all: you go on with another subject yourself right after."
    : answers < VIDEO_ANSWERS
      ? "In this reply, stay with the video and link it to the learner's own life."
      : isAfterRecall
        ? "In this reply, stay with what they just told you and ask a little more about it. Leave the video and the article."
        : "In this reply, stay with the article and link it to the learner's own life: their opinion, or something that happened to them. Don't go back to the video.";
  const forEmma = `${isRepeatDay(day) ? 'This is the talk you two had on the first day of their 30-day course, on purpose: they are doing it again to see how far they have come. "Today" below was that first day.\n\n' : ""}The video you both watched today: ${video}

The article you both read today: "${read.title}"
${text}

How to use them:
- Ask what they think, feel or have done, never test what they remember. Everything you say about the video or the article must come from the notes above.
${
  wordsLeft.length > 0
    ? `- They learned these words today and haven't said them yet: ${wordsLeft.map((item) => item.word).join(", ")}. When one fits, use it yourself or ask something it is a natural answer to. Never tell them to use a word, and never force one in.\n`
    : ""
}`;
  const forHelp = `They are talking about a video${lesson ? ` ("${lesson.title}")` : ""} and an article ("${read.title}": ${read.summary}).${
    wordsLeft.length > 0
      ? ` The learner knows these new words: ${wordsLeft.map((item) => item.word).join(", ")}. Use one only where a real person would say it in that answer; most answers need none.`
      : ""
  }`;
  return { forEmma, now, bridge, forHelp };
}

// A question about something the learner said in their latest talk of another day.
async function getMemory(ctx: UserContext, scene: string): Promise<string | null> {
  const { data, error } = await ctx.supabase
    .from("talks")
    .select("turns")
    .like("scene", "day-%")
    .neq("scene", scene)
    .gt("answer_count", 1)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const turns = (data as { turns: { said: string }[] } | null)?.turns;
  return error || !turns ? null : getMemoryLine(turns.map((turn) => turn.said.slice(0, 200)));
}
