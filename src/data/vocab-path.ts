// The vocabulary path: 12 words a day, six days a week and a test at the end of the week. The first days teach the
// picture topics' phrases in a useful order, the later ones the word sets. Days are stored with the learner's
// progress: never reorder them, only add more at the end.
import { VOCAB_NOTES_1, type VocabNote } from "./vocab-notes-1";
import { VOCAB_NOTES_2 } from "./vocab-notes-2";
import { VOCAB_NOTES_3 } from "./vocab-notes-3";
import { getUseQuestion } from "./vocab-path-id";
import { VOCAB_SETS_1 } from "./vocab-sets-1";
import { VOCAB_SETS_2 } from "./vocab-sets-2";
import { getPhraseCore, getPhrasePicture, getVocabNarration, getVocabNarrationId, getVocabTopic } from "./vocabulary";

export const WORDS_PER_DAY = 12;
export const PATH_DAYS_PER_WEEK = 6;

export interface PathWord {
  // As it is saved for Review.
  key: string;
  phrase: string;
  meaning: string;
  example: string;
  // When you would say or hear it.
  situation: string | null;
  // Said by the other person.
  isHeard: boolean;
  picture: string | null;
  // The recording that has it.
  narrationId: string;
  // What it means exactly and a few situations it is used in (vocab-notes-1, -2 and -3).
  note: VocabNote | null;
}

export interface PathDay {
  day: number;
  title: string;
  words: PathWord[];
}

const TOPIC_ORDER = [
  "daily-routine",
  "talking-about-your-day",
  "at-home",
  "at-a-cafe",
  "food-and-shopping",
  "shopping",
  "asking-the-way",
  "getting-around",
  "taxis-and-buses",
  "places-in-town",
  "making-plans",
  "on-the-phone",
  "small-talk",
  "meeting-people",
  "feelings-and-weather",
  "travel-and-weekends",
  "staying-at-a-hotel",
  "at-a-hotel",
  "travel-and-experiences",
  "at-the-doctors",
  "health",
  "at-work",
];

export const VOCAB_SETS = [...VOCAB_SETS_1, ...VOCAB_SETS_2];

export const getSetNarrationId = (index: number) => `vocab-set-${index + 1}`;
export const getSetNarration = (index: number): string[] => VOCAB_SETS[index].words.flatMap(([word, , example]) => [word, example]);

const TOPIC_WORDS = TOPIC_ORDER.flatMap((slug) => {
  const topic = getVocabTopic(slug);
  if (!topic) throw new Error(`No vocabulary topic ${slug}`);
  return topic.phrases.map((p) => ({
    title: topic.title,
    word: {
      key: getPhraseCore(p.phrase),
      phrase: p.phrase,
      meaning: p.meaning,
      example: p.example,
      situation: p.situation ?? null,
      isHeard: p.role === "hear",
      picture: getPhrasePicture(topic, p),
      narrationId: getVocabNarrationId(topic),
      note: VOCAB_NOTES_1[p.phrase] ?? null,
    } satisfies PathWord,
  }));
});

const SET_NOTES = { ...VOCAB_NOTES_2, ...VOCAB_NOTES_3 };

const SET_WORDS = VOCAB_SETS.flatMap((set, i) =>
  set.words.map(([word, meaning, example]) => ({
    title: set.title,
    word: { key: word, phrase: word, meaning, example, situation: null, isHeard: false, picture: null, narrationId: getSetNarrationId(i), note: SET_NOTES[word] ?? null } satisfies PathWord,
  })),
);

const ALL_WORDS = [...TOPIC_WORDS, ...SET_WORDS];

export const PATH_DAYS: PathDay[] = Array.from({ length: Math.ceil(ALL_WORDS.length / WORDS_PER_DAY) }, (_, i) => {
  const chunk = ALL_WORDS.slice(i * WORDS_PER_DAY, (i + 1) * WORDS_PER_DAY);
  // Named after the two topics it teaches most of.
  const counts = new Map<string, number>();
  for (const { title } of chunk) counts.set(title, (counts.get(title) ?? 0) + 1);
  const titles = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2);
  return { day: i + 1, title: titles.map(([title]) => title).join(" & "), words: chunk.map((item) => item.word) };
});

const WORDS_BY_KEY = new Map(ALL_WORDS.map(({ word }) => [word.key, word]));
export const getPathWord = (key: string) => WORDS_BY_KEY.get(key);
export const getPathDay = (day: number) => PATH_DAYS.find((d) => d.day === day);

export const weekOfPathDay = (day: number) => Math.ceil(day / PATH_DAYS_PER_WEEK);
export const PATH_WEEK_COUNT = weekOfPathDay(PATH_DAYS.length);
export const getPathWeek = (week: number) => PATH_DAYS.filter((d) => weekOfPathDay(d.day) === week);

// The other words a learner would meet with this one, for wrong answers.
export const getWordsLike = (word: PathWord) => ALL_WORDS.flatMap((item) => (item.word.narrationId === word.narrationId ? [item.word] : []));

// What a recording says, to find its words in it.
export function getPathNarration(narrationId: string): string[] {
  const set = VOCAB_SETS.findIndex((_, i) => getSetNarrationId(i) === narrationId);
  if (set >= 0) return getSetNarration(set);
  const topic = TOPIC_ORDER.map((slug) => getVocabTopic(slug)).find((t) => t && getVocabNarrationId(t) === narrationId);
  return topic ? getVocabNarration(topic).map((line) => line.text) : [];
}

export const PATH_USE_QUESTIONS = ALL_WORDS.filter(({ word }) => !word.isHeard).map(({ word }) => getUseQuestion(word.key));
