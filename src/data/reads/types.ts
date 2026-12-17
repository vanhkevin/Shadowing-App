export const READ_TOPICS = ["Philosophy", "AI", "Programming", "IT", "Politics", "Cooking", "Music", "Sports"] as const;
export type ReadTopic = (typeof READ_TOPICS)[number];

export interface ReadBlock {
  type: "p" | "h";
  text: string;
}

export interface ReadWord {
  word: string;
  meaning: string;
}

export interface ReadQuestion {
  question: string;
  options: [string, string, string];
  // Index of the right option.
  answer: 0 | 1 | 2;
}

export interface DailyRead {
  // 11 characters like YouTube ids, so saved words, notes and favorites use the same storage.
  id: string;
  title: string;
  topic: ReadTopic;
  summary: string;
  blocks: ReadBlock[];
  words: ReadWord[];
  grammar: { point: string; explanation: string; examples: string[] };
  questions: ReadQuestion[];
  // Goes into the learner's note, to answer in their own words.
  think: string;
}
