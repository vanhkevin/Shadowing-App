"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { markReadsDone } from "@/app/actions";

// Which daily reads the learner has finished: on this device, and on the account when signed in.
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

function writeLocal(ids: Iterable<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Private mode: nothing is remembered on this device.
  }
}

// accountDone: the reads saved to the account (null when signed out). Both lists are merged both ways once, so
// reads finished on this device before signing in reach the account and the account's reads show here.
export function useReadsDone(accountDone: string[] | null): ReadonlySet<string> {
  const local = useSyncExternalStore(subscribe, readSnapshot, () => EMPTY);

  useEffect(() => {
    if (!accountDone) return;
    const onDevice = readSnapshot();
    const missingHere = accountDone.filter((id) => !onDevice.has(id));
    if (missingHere.length > 0) writeLocal([...onDevice, ...missingHere]);
    const account = new Set(accountDone);
    const missingThere = [...onDevice].filter((id) => !account.has(id));
    if (missingThere.length > 0) void markReadsDone({ ids: missingThere });
  }, [accountDone]);

  return useMemo(() => (accountDone && accountDone.some((id) => !local.has(id)) ? new Set([...local, ...accountDone]) : local), [local, accountDone]);
}

export function markReadDone(id: string, isSignedIn: boolean): void {
  const done = readSnapshot();
  if (!done.has(id)) writeLocal([...done, id]);
  if (isSignedIn) void markReadsDone({ ids: [id] });
}

// Today's read: the first one not finished yet, so a missed day never skips one.
export function pickTodayRead<T extends { id: string }>(reads: T[], done: ReadonlySet<string>): T | undefined {
  return reads.find((read) => !done.has(read.id));
}
