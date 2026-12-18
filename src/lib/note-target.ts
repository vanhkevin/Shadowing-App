// The lesson a note belongs to, and on a video what the note can quote.
export interface NoteTarget {
  // e.g. "watch:0SeZFnmLvW4"; one note per learner per key (lesson_notes).
  lessonKey: string;
  title: string;
  href: string;
  media?: {
    getTime: () => number;
    getSentence: () => string | null;
    seekTo: (seconds: number) => void;
  };
}
