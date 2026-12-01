// The learner's place on the vocabulary path, and what the pages of it need.
import { cache } from "react";
import { VOCAB_PATH_ID } from "@/data/vocab-path-id";
import { PATH_DAYS, getPathNarration, getPathWord, getWordsLike, type PathWord } from "@/data/vocab-path";
import { getLineNarration } from "./story-audio";
import { getDayIn, getLocalToday, getTimeZone } from "./study-day";
import { getUserContext } from "./user-data";

// At most this many words are asked in one review, the longest overdue first.
export const REVIEW_LIMIT = 40;

export interface DueWord {
  word: PathWord;
  intervalDays: number;
}

export interface VocabPathState {
  // Finished parts per day.
  done: Record<number, string[]>;
  // The first day not finished; null at the end of the path.
  nextDay: number | null;
  isDoneToday: boolean;
  due: DueWord[];
}

export const isPathDayDone = (done: Record<number, string[]>, day: number) => done[day]?.includes("practise") ?? false;

// null when signed out.
export const getVocabPathState = cache(async (): Promise<VocabPathState | null> => {
  const ctx = await getUserContext();
  if (!ctx) return null;
  const [today, timeZone, progress, words] = await Promise.all([
    getLocalToday(),
    getTimeZone(),
    ctx.supabase.from("course_progress").select("day, block_id, completed_at").eq("course_id", VOCAB_PATH_ID),
    ctx.supabase.from("saved_words").select("word, interval_days").lte("due_at", new Date().toISOString()).order("due_at", { ascending: true }).limit(1000),
  ]);
  if (progress.error) throw progress.error;
  if (words.error) throw words.error;

  const rows = (progress.data ?? []) as { day: number; block_id: string; completed_at: string }[];
  const done: Record<number, string[]> = {};
  for (const row of rows) (done[row.day] ??= []).push(row.block_id);
  return {
    done,
    nextDay: PATH_DAYS.find((d) => !isPathDayDone(done, d.day))?.day ?? null,
    isDoneToday: rows.some((row) => row.block_id === "practise" && getDayIn(timeZone, new Date(row.completed_at)) === today),
    due: ((words.data ?? []) as { word: string; interval_days: number | null }[]).flatMap((row) => {
      const word = getPathWord(row.word);
      return word ? [{ word, intervalDays: row.interval_days ?? 0 }] : [];
    }),
  };
});

// Due words with the others they could be mixed up with.
export const withSimilarWords = (due: DueWord[]) => due.slice(0, REVIEW_LIMIT).map((item) => ({ ...item, like: getWordsLike(item.word) }));

// Where a text is said in a recording.
export interface WordClip {
  url: string;
  start: number;
  end: number;
}

// The recorded phrases and examples of these words; what has no recording is left out and read by the browser.
export async function getWordClips(words: PathWord[]): Promise<Record<string, WordClip>> {
  const clips: Record<string, WordClip> = {};
  await Promise.all(
    [...new Set(words.map((word) => word.narrationId))].map(async (id) => {
      const narration = await getLineNarration(id, getPathNarration(id));
      if (!narration) return;
      const wanted = new Set(words.filter((word) => word.narrationId === id).flatMap((word) => [word.phrase, word.example]));
      narration.texts.forEach((text, i) => {
        if (wanted.has(text)) clips[text] = { url: narration.url, ...narration.lineTimes[i] };
      });
    }),
  );
  return clips;
}
