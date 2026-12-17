"use client";

import { useSyncExternalStore } from "react";

// Which daily reads the learner has finished, remembered on this device.
const STORAGE_KEY = "reads-done";
const CHANGE_EVENT = "reads-done-change";
const EMPTY: ReadonlySet<string> = new Set();

let cachedRaw: string | null = null;
let cachedSet: ReadonlySet<string> = EMPTY;

function readSnapshot(): ReadonlySet<string> {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const ids: unknown = JSON.parse(raw ?? "[]");
      cachedSet = new Set(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : []);
    } catch {
      cachedSet = EMPTY;
    }
  }
  return cachedSet;
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useReadsDone(): ReadonlySet<string> {
  return useSyncExternalStore(subscribe, readSnapshot, () => EMPTY);
}

export function markReadDone(id: string): void {
  const done = readSnapshot();
  if (done.has(id)) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done, id]));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Private mode: nothing is remembered.
  }
}

// Today's read: the first one not finished yet, so a missed day never skips one.
export function pickTodayRead<T extends { id: string }>(reads: T[], done: ReadonlySet<string>): T | undefined {
  return reads.find((read) => !done.has(read.id));
}
