// Stress in a spoken sentence, at two levels: sentence stress (which words are said strongly) and word stress
// (which syllable of a longer word is said strongly). Kept free of the dictionary so pages can import the types;
// src/lib/word-stress.ts fills them in on the server and in scripts.

export interface StressWord {
  text: string;
  // Said strongly in the sentence: content words (nouns, main verbs, adjectives, adverbs, negatives).
  isStrong: boolean;
  // The word split into spoken syllables, when it has more than one and the split is known.
  syllables?: string[];
  stressed?: number;
}

// Words, and the spaces and punctuation between them as plain strings.
export type StressedSentence = (StressWord | string)[];

// Grammar words, said weakly in a statement. Everything else carries the sentence's stress.
const WEAK_WORDS = new Set(
  (
    "a an the and but or so if as than then that this these those of to in on at for with from by about into onto " +
    "over after before until during up out off i me my mine you your he him his she her it its we us our they them their " +
    "i'm you're he's she's it's we're they're i've you've we've they've i'd you'd he'd she'd we'd they'd i'll you'll he'll " +
    "she'll we'll they'll that's there's there what's am is are was were be been being do does did have has had can could " +
    "will would shall should may might must some any when while where who which because just"
  ).split(" "),
);

const VOWELS = "aeiouy";
// Vowel pairs often said as two syllables (u-su-al-ly, Vi-et-nam, qui-et).
const SPLIT_PAIRS = ["ia", "io", "ua", "ue", "uo", "eo", "ie", "ui", "iu", "ya"];
// Letter pairs that start the next syllable (bro-ther), or end the last one (chick-en).
const DIGRAPHS = ["ch", "sh", "th", "ph", "wh"];
const END_DIGRAPHS = ["ck", "ng", "gh"];
// Pairs that start a syllable together (pro-bab-ly, chil-dren); an s pair only after another consonant (sis-ter, but
// an-swered).
const BLENDS = ["bl", "br", "cl", "cr", "dr", "fl", "fr", "gl", "gr", "pl", "pr", "tr"];
const S_BLENDS = ["sc", "sk", "sl", "sm", "sn", "sp", "st", "sw", "tw"];

// Each vowel sound in the spelling as [start, end). "qu" is a consonant, and so is "y" at the start or after a
// vowel (yes, play-ing).
function getVowelGroups(word: string): [number, number][] {
  const groups: [number, number][] = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const isVowel = VOWELS.includes(ch) && !(ch === "y" && (i === 0 || "aeiou".includes(word[i - 1]))) && !(ch === "u" && word[i - 1] === "q");
    if (!isVowel) continue;
    const last = groups.at(-1);
    if (last && last[1] === i) last[1] = i + 1;
    else groups.push([i, i + 1]);
  }
  return groups;
}

// Words the rules below would split in the wrong place; null leaves the word whole.
const SPLITS: Record<string, string | null> = {
  anyone: "an-y-one",
  anywhere: "an-y-where",
  bedroom: "bed-room",
  bedrooms: "bed-rooms",
  every: "ev-er-y",
  exam: "ex-am",
  mosquito: "mos-qui-to",
  vegetables: null,
  everyone: "ev-ery-one",
  someone: "some-one",
  weekend: "week-end",
  weekends: "week-ends",
  without: "with-out",
  northern: "north-ern",
  shower: "show-er",
  tired: null,
};

// Splits a lower-case word into `count` spelled syllables, or null when the spelling doesn't show them clearly.
export function splitSyllables(word: string, count: number): string[] | null {
  if (Object.hasOwn(SPLITS, word)) {
    const parts = SPLITS[word]?.split("-") ?? [];
    return parts.length === count ? parts : null;
  }
  let groups = getVowelGroups(word);
  const isSilentE = (g: [number, number]) => g[1] - g[0] === 1 && word[g[0]] === "e" && /^[ds]?$/.test(word.slice(g[1]));
  // A final silent e (make, liked, shoes) isn't a syllable, unless it's consonant + le (peo-ple).
  while (groups.length > count) {
    const last = groups.at(-1);
    if (!last || !isSilentE(last) || /[^aeiou]le$/.test(word)) break;
    groups = groups.slice(0, -1);
  }
  for (let i = 0; groups.length < count && i < groups.length; i++) {
    const [start, end] = groups[i];
    const pair = word.slice(start, end);
    const at = SPLIT_PAIRS.map((p) => pair.indexOf(p)).find((n) => n >= 0);
    if (at === undefined || end - start < 2) continue;
    groups = [...groups.slice(0, i), [start, start + at + 1], [start + at + 1, end], ...groups.slice(i + 1)];
  }
  if (groups.length !== count) return null;
  // A word still ending in a lone e is probably spelled with a silent one somewhere (Vietnamese): don't guess.
  const last = groups.at(-1);
  if (last && last[0] === word.length - 1 && word.endsWith("e") && !/[^aeiou]le$/.test(word)) return null;

  const cuts: number[] = [];
  for (let i = 0; i < groups.length - 1; i++) {
    const from = groups[i][1];
    const cluster = word.slice(from, groups[i + 1][0]);
    let cut = from;
    if (/[^aeiou]le$/.test(word) && i === groups.length - 2) cut = word.length - 3;
    // start-ed, want-ed.
    else if (/[^td][td]ed$/.test(word) && i === groups.length - 2) cut = word.length - 2;
    else if (/ings?$/.test(word) && i === groups.length - 2) {
      // shop-ping, but cook-ing.
      cut = word.lastIndexOf("ing");
      if (cut >= 2 && word[cut - 1] === word[cut - 2] && !VOWELS.includes(word[cut - 1])) cut -= 1;
    } else if (cluster.length === 2) cut = from + (DIGRAPHS.includes(cluster) || BLENDS.includes(cluster) ? 0 : END_DIGRAPHS.includes(cluster) ? 2 : 1);
    else if (cluster.length >= 3) {
      // The next syllable takes the last consonant, or a blend or digraph that starts one (chil-dren, part-ment).
      const tail = cluster.slice(-2);
      cut = from + cluster.length - (DIGRAPHS.includes(tail) || BLENDS.includes(tail) || S_BLENDS.includes(tail) ? 2 : 1);
    }
    cuts.push(cut);
  }
  const syllables = [0, ...cuts].map((start, i) => word.slice(start, cuts[i] ?? word.length));
  return syllables.every((s) => s.length > 0) ? syllables : null;
}

// Splits text into words and the text between them, marking stress with getStress(lower-case word), which
// gives the syllable count and the stressed syllable for words of two or more syllables.
export function annotateSentence(text: string, getStress: (word: string) => { count: number; stressed: number } | null): StressedSentence {
  const parts: StressedSentence = [];
  let at = 0;
  for (const match of text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*/g)) {
    if (match.index > at) parts.push(text.slice(at, match.index));
    const word = match[0];
    const lower = word.toLowerCase().replace("’", "'");
    const stress = getStress(lower);
    const syllables = stress ? splitSyllables(lower, stress.count) : null;
    const entry: StressWord = { text: word, isStrong: !WEAK_WORDS.has(lower) };
    if (stress && syllables) {
      let from = 0;
      entry.syllables = syllables.map((s) => word.slice(from, (from += s.length)));
      entry.stressed = stress.stressed;
    }
    parts.push(entry);
    at = match.index + word.length;
  }
  if (at < text.length) parts.push(text.slice(at));
  return parts;
}
