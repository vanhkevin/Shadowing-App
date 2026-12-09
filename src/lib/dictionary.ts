export interface WordInfo {
  word: string;
  ipaUk?: string;
  ipaUs?: string;
  contextMeaning?: string;
  meanings: { partOfSpeech: string; definition: string; example?: string }[];
  phrases: { text: string; meaning?: string; example?: string }[];
  source: "ai" | "free";
  // A picture of the word, for words saved from a grammar unit.
  image?: string;
  // The sentence of the video it was heard in, for phrases missed in a dictation.
  sentenceIndex?: number;
  // How to use it and in which situations, for the back of the Review card: written with the phrase, or by AI the
  // first time the card is turned.
  usage?: string;
  whenToUse?: string;
}

export function normalizeWord(token: string): string {
  return token.replace(/[^A-Za-z'-]/g, "").replace(/^['-]+|['-]+$/g, "").toLowerCase();
}
