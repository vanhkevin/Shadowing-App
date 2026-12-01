// The exercises of the vocabulary path, the same on the server and in the browser.
import type { PathWord } from "@/data/vocab-path";
import { BLANK, shuffle } from "./day-test";

export type DrillKind =
  // Meet the word: picture, meaning, example.
  | "card"
  // See it (or read what it means) and choose it.
  | "choose"
  // Hear it and choose it.
  | "listen"
  // Write it from its meaning.
  | "recall"
  // Write what you hear.
  | "dictate";

export interface DrillItem {
  kind: DrillKind;
  word: PathWord;
  options: string[];
}

const OPTION_COUNT = 4;
const GROUP_SIZE = 4;
// Longer phrases are written from hearing them; from a meaning alone there are too many ways to say it.
const MAX_RECALL_WORDS = 3;

const countWords = (text: string) => text.split(/\s+/).length;
const isRecallable = (word: PathWord) => countWords(word.phrase) <= MAX_RECALL_WORDS;

// Wrong answers of about the same length, so the length doesn't give it away.
function getOptions(word: PathWord, pool: PathWord[], seed: number): string[] {
  const others = [...new Map(pool.filter((w) => w.phrase !== word.phrase).map((w) => [w.phrase, w])).values()];
  const length = countWords(word.phrase);
  const closest = shuffle(others, seed)
    .sort((a, b) => Math.abs(countWords(a.phrase) - length) - Math.abs(countWords(b.phrase) - length))
    .slice(0, OPTION_COUNT - 1);
  return shuffle([word.phrase, ...closest.map((w) => w.phrase)], seed + 7);
}

const write = (word: PathWord): DrillItem => ({ kind: isRecallable(word) ? "recall" : "dictate", word, options: [] });

// Four words, then a check of those four, three times.
export function buildLearn(words: PathWord[], seed: number): DrillItem[] {
  const items: DrillItem[] = [];
  for (let i = 0; i < words.length; i += GROUP_SIZE) {
    const group = words.slice(i, i + GROUP_SIZE);
    items.push(...group.map((word): DrillItem => ({ kind: "card", word, options: [] })));
    items.push(...shuffle(group, seed + i).map((word, k): DrillItem => ({ kind: "listen", word, options: getOptions(word, words, seed + i + k) })));
  }
  return items;
}

// Each word chosen once, then written once.
export function buildPractise(words: PathWord[], seed: number): DrillItem[] {
  return [
    ...shuffle(words, seed).map((word, i): DrillItem => ({ kind: "choose", word, options: getOptions(word, words, seed + i) })),
    ...shuffle(words, seed + 31).map(write),
  ];
}

// The first time a word comes back it is only heard; after that it has to be written.
export function buildReview(due: { word: PathWord; intervalDays: number; like: PathWord[] }[]): DrillItem[] {
  return due.map(({ word, intervalDays, like }, i) =>
    intervalDays <= 1 ? { kind: "listen", word, options: getOptions(word, like, i * 13 + word.key.length) } : write(word),
  );
}

export function buildWeekTest(words: PathWord[], count: number, seed: number): DrillItem[] {
  return shuffle(words, seed)
    .slice(0, count)
    .map((word, i): DrillItem => (i % 2 === 0 ? { kind: "listen", word, options: getOptions(word, words, seed + i) } : write(word)));
}

export function getGap(word: PathWord): string | null {
  const core = word.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const gapped = word.example.replace(new RegExp(`(?<![\\p{L}'])${core}(?![\\p{L}'])`, "iu"), BLANK);
  return gapped === word.example || gapped.replace(/[^\p{L}]/gu, "") === "" ? null : gapped;
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/-/g, " ")
    .replace(/[^\p{L}\p{N}' ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

// Capitals, punctuation and hyphens don't count; spelling and apostrophes do.
export const isSameText = (typed: string, phrase: string) => normalize(typed) === normalize(phrase);
