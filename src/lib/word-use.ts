// Whether a word or phrase was used in a text, in any of its everyday forms: "grew up" for "grow up", "ignored" for "ignore".
const IRREGULAR: Record<string, string> = {
  grew: "grow",
  grown: "grow",
  fell: "fall",
  fallen: "fall",
  got: "get",
  gotten: "get",
  going: "go",
  went: "go",
  gone: "go",
  made: "make",
  took: "take",
  taken: "take",
  saw: "see",
  seen: "see",
  gave: "give",
  given: "give",
  caught: "catch",
  heard: "hear",
  overcame: "overcome",
  worn: "wear",
  ran: "run",
  woke: "wake",
  left: "leave",
  has: "have",
  had: "have",
  lent: "lend",
  blew: "blow",
  spent: "spend",
  dug: "dig",
  better: "good",
  "i'd": "i",
  "i'll": "i",
  gonna: "go",
};
// Words that change with who is speaking, and "the", which often stands in their place: "make my bed" for "make the bed".
const PERSON = new Set("my your his her its our their someone me you him us them yourself myself the".split(" "));
// Words that may stand inside a phrase: "figure it out", "drop my son off".
const MAX_GAP = 2;

// The first ending that fits is taken off.
const ENDINGS: [RegExp, string][] = [
  [/(?<=[a-z]{2})(ies|ied)$/, "y"],
  [/(?<=[a-z]{3})(ing|ed)$/, ""],
  [/(?<=ss|sh|ch|x)es$/, ""],
  [/(?<=[a-z]{2}[^s'])s$/, ""],
];

function getStem(word: string): string {
  const base = (IRREGULAR[word] ?? word)
    .replace(/'s$/, "")
    // American and British spelling.
    .replace(/iz(e|es|ed|ing)$/, "is$1")
    .replace(/our(s|ed|ing)?$/, "or$1")
    .replace("judgement", "judgment");
  if (PERSON.has(base)) return "*";
  const ending = ENDINGS.find(([pattern]) => pattern.test(base));
  const stem = ending ? base.replace(ending[0], ending[1]) : base;
  return stem.replace(/([bdgklmnprt])\1$/, "$1").replace(/(?<=[a-z]{2})e$/, "");
}

const getStems = (text: string) =>
  text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z'\s-]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean)
    .map(getStem);

export function isWordUsed(word: string, text: string): boolean {
  // "grow (growth)" is the word "grow".
  const target = getStems(word.replace(/\(.*\)/, ""));
  const said = getStems(text);
  return said.some((stem, start) => {
    if (stem !== target[0]) return false;
    let at = start;
    for (const part of target.slice(1)) {
      const next = said.slice(at + 1, at + 2 + MAX_GAP).indexOf(part);
      if (next < 0) return false;
      at += next + 1;
    }
    return true;
  });
}
