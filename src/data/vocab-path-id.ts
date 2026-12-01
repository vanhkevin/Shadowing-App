// What the browser needs to know about the vocabulary path without its words (src/data/vocab-path.ts).
export const VOCAB_PATH_ID = "vocab-path";

// "Use it": a sentence of the learner's own. key: the phrase as it is saved for Review.
export const getUseQuestion = (key: string) => `Make a sentence about your life with "${key}".`;
