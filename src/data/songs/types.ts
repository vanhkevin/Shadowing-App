// Songs to learn from. The music always plays from YouTube; the lessons are written for this app and quote only
// short phrases. Full words are kept only for songs out of copyright.
export type SongGroup = "lawn" | "meaningful" | "sing";

export interface SongPart {
  // Seconds into the video, when the part's place is known.
  at?: number;
  meaning: string;
}

export interface SongPhrase {
  text: string;
  meaning: string;
  example: string;
}

export interface SongQuestion {
  question: string;
  // The right answer comes first; pages shuffle them.
  options: string[];
}

export interface SongTalk {
  question: string;
  answer: string;
}

export interface Song {
  // Stored with the learner's progress: never reuse or renumber.
  id: number;
  slug: string;
  group: SongGroup;
  title: string;
  artist: string;
  year: number;
  level: "A2" | "B1";
  videoId: string;
  // Where the song starts and ends when the video holds several.
  start?: number;
  end?: number;
  // The uploader's own English subtitles are on the video; otherwise YouTube's automatic ones are kept off, as they
  // get songs wrong.
  hasSubtitles?: boolean;
  // One line for lists.
  about: string;
  // Who wrote it, when and why, or what kind of joke it is.
  story: string[];
  // What the song says, in order.
  parts: SongPart[];
  phrases: SongPhrase[];
  quiz: SongQuestion[];
  talk: SongTalk[];
  // Verses, as lines. Public-domain songs only.
  lyrics?: string[][];
}

// The songs are written as short tuples, to keep the data readable.
export interface SongSource extends Omit<Song, "group" | "parts" | "phrases" | "quiz" | "talk"> {
  parts: ([at: number, meaning: string] | string)[];
  phrases: [text: string, meaning: string, example: string][];
  quiz: [question: string, answer: string, ...wrong: string[]][];
  talk: [question: string, answer: string][];
}

export function toSong(group: SongGroup, source: SongSource): Song {
  return {
    ...source,
    group,
    parts: source.parts.map((part) => (typeof part === "string" ? { meaning: part } : { at: part[0], meaning: part[1] })),
    phrases: source.phrases.map(([text, meaning, example]) => ({ text, meaning, example })),
    quiz: source.quiz.map(([question, ...options]) => ({ question, options })),
    talk: source.talk.map(([question, answer]) => ({ question, answer })),
  };
}
