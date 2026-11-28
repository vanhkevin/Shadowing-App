// Word stress from the CMU Pronouncing Dictionary (American English), for the server and scripts only: the data is
// about 1 MB.
import data from "@/data/word-stress/word-stress";
import { annotateSentence, type StressedSentence } from "./stress";

let table: Map<string, number> | null = null;
// Where the dictionary's stress differs from how Americans usually say the word today.
const OVERRIDES: Record<string, number> = { email: 20, emails: 20, hanoi: 21 };

function getWordStress(word: string): { count: number; stressed: number } | null {
  if (!table) table = new Map(data.split(" ").map((entry) => [entry.slice(0, -2), Number(entry.slice(-2))]));
  const code = OVERRIDES[word] ?? table.get(word);
  return code === undefined ? null : { count: Math.floor(code / 10), stressed: code % 10 };
}

export function getSentenceStress(text: string): StressedSentence {
  return annotateSentence(text, getWordStress);
}
