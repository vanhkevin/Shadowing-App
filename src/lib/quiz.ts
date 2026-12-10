// Review questions for a saved word, beyond turning the card: fill the gap in a new sentence, or recall the word from
// a situation. Shared by the server (which keeps only usable questions) and the Review card (which checks answers).

export interface WordQuiz {
  sentences: string[];
  situations: string[];
}

export type QuizMode = "flip" | "blank" | "recall";

const ROTATION: QuizMode[] = ["blank", "recall", "flip"];

function findWord(word: string): RegExp {
  const escaped = word.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}'])${escaped}(?![\\p{L}\\p{N}'])`, "giu");
}

export function hasWord(sentence: string, word: string): boolean {
  return findWord(word).test(sentence);
}

export function blankOut(sentence: string, word: string): string {
  return sentence.replace(findWord(word), "_____");
}

export function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^\p{L}\p{N}' ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isRightAnswer(answer: string, word: string): boolean {
  return normalizeAnswer(answer) === normalizeAnswer(word);
}

// New cards are turned as before; from the second review on, the kind of question changes each time.
export function getPlannedMode(card: { reps: number; lapses: number }): QuizMode {
  if (card.reps === 0) return "flip";
  return ROTATION[(card.reps + card.lapses) % ROTATION.length];
}

// The planned kind, or another one when the quiz has no question of that kind.
export function pickQuizMode(planned: QuizMode, quiz: WordQuiz | null): QuizMode {
  if (planned === "flip" || !quiz) return "flip";
  const hasBlank = quiz.sentences.length > 0;
  const hasRecall = quiz.situations.length > 0;
  if (planned === "blank") return hasBlank ? "blank" : hasRecall ? "recall" : "flip";
  return hasRecall ? "recall" : hasBlank ? "blank" : "flip";
}

// The first letter of each word, the rest as dots: "How was your day?" gives "H·· w·· y··· d··?"
export function getHint(word: string): string {
  return word.replace(/\p{L}+/gu, (w) => w[0] + "·".repeat(w.length - 1));
}
