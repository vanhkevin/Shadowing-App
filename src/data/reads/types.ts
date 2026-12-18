export const READ_TOPICS = ["Philosophy", "AI", "Programming", "IT", "Politics", "Cooking", "Music", "Sports"] as const;
export type ReadTopic = (typeof READ_TOPICS)[number];

// "img": the read's second photo (READ_IMAGES["<id>-2"]), with text as its caption.
export type ReadBlock = { type: "p" | "h"; text: string } | { type: "img"; text: string };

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

export interface ReadSource {
  // e.g. "Stanford Encyclopedia of Philosophy: Socrates".
  title: string;
  href: string;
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
  // One small thing to do with the idea today.
  apply: string;
  // Where to read more: the sources the read is built on.
  sources: ReadSource[];
}
