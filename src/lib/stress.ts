// Stress marks are written as the same sentence with each stressed syllable in capitals: "I'm GOOD at COOKing."
// Two or more capitals in a row (an apostrophe may sit between them, as in CAN'T) count as stressed, so the
// ordinary capitals of "I", "My" or "Vietnam" don't.
const STRESSED = /[A-Z](?:'?[A-Z])+/g;

export interface StressPart {
  text: string;
  isStressed: boolean;
}

// Splits text into stressed and unstressed parts, keeping text's own spelling. Null when the marked version
// isn't the same sentence.
export function getStressParts(text: string, marked: string): StressPart[] | null {
  if (text.toLowerCase() !== marked.toLowerCase()) return null;
  const parts: StressPart[] = [];
  let at = 0;
  for (const match of marked.matchAll(STRESSED)) {
    if (match.index > at) parts.push({ text: text.slice(at, match.index), isStressed: false });
    parts.push({ text: text.slice(match.index, match.index + match[0].length), isStressed: true });
    at = match.index + match[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at), isStressed: false });
  return parts;
}
