"use client";

import { useEffect, useSyncExternalStore } from "react";

// What the floating notes button writes about: the lesson on screen, and on a video what it can quote.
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

export const GENERAL_NOTE: NoteTarget = { lessonKey: "general:inbox", title: "General notes", href: "/notes" };

let current: NoteTarget | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setTarget(target: NoteTarget | null) {
  current = target;
  listeners.forEach((listener) => listener());
}

export function useNoteTarget(): NoteTarget | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}

// A lesson page calls this so the notes button knows what it is on; cleared when the page goes.
export function useRegisterNoteTarget(target: NoteTarget) {
  const { lessonKey, title, href, media } = target;
  useEffect(() => {
    const registered = { lessonKey, title, href, media };
    setTarget(registered);
    return () => {
      if (current === registered) setTarget(null);
    };
  }, [lessonKey, title, href, media]);
}
