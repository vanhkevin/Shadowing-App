"use client";

import { setCourseBlockDone, tickPlanSpeaking } from "@/app/actions";
import { PLAN_COURSE_ID, PLAN_SPEAK_BLOCK } from "@/data/plan-ids";

// The plan's speaking ticks: set when a speaking task is finished, or by hand. On the account when signed in, otherwise on
// this device. Ticks made while signed out move to the account at the next signed-in visit.
const SPEAK_KEY = "plan-30-speak-done";
const SPEAK_EVENT = "plan-30-speak-change";
export const NONE: readonly number[] = [];
let cachedRaw: string | null = null;
let cachedDays: readonly number[] = NONE;

export function readSpeakDone(): readonly number[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(SPEAK_KEY);
  } catch {
    return NONE;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const days: unknown = JSON.parse(raw ?? "[]");
      cachedDays = Array.isArray(days) ? days.filter((day): day is number => typeof day === "number") : NONE;
    } catch {
      cachedDays = NONE;
    }
  }
  return cachedDays;
}

export function subscribeSpeakDone(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(SPEAK_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(SPEAK_EVENT, onChange);
  };
}

export function writeSpeakDone(days: readonly number[]): void {
  try {
    localStorage.setItem(SPEAK_KEY, JSON.stringify(days));
    window.dispatchEvent(new Event(SPEAK_EVENT));
  } catch {
    // Private mode: nothing is remembered on this device.
  }
}

// Account ticks made in this tab. Going back to a page can show it with the server data it had before, so every
// plan view applies these on top of what the server sent.
export const NO_OVERRIDES: ReadonlyMap<number, boolean> = new Map();
let accountOverrides = NO_OVERRIDES;
export const getAccountOverrides = () => accountOverrides;

export function setAccountOverride(days: readonly number[], isDone: boolean): void {
  const next = new Map(accountOverrides);
  for (const day of days) next.set(day, isDone);
  accountOverrides = next;
  window.dispatchEvent(new Event(SPEAK_EVENT));
}

export function applyOverrides(days: readonly number[], overrides: ReadonlyMap<number, boolean>): readonly number[] {
  if (overrides.size === 0) return days;
  const done = new Set(days);
  for (const [day, isDone] of overrides) {
    if (isDone) done.add(day);
    else done.delete(day);
  }
  return [...done];
}

export const saveSpeakDone = async (day: number, isDone: boolean) =>
  (await setCourseBlockDone({ courseId: PLAN_COURSE_ID, day, blockId: PLAN_SPEAK_BLOCK, isDone })).ok;

// A speaking task was finished: ticks the plan day it belongs to, if there is one. href is the task's page.
export async function tickSpeakTask(href: string): Promise<void> {
  const result = await tickPlanSpeaking({ href }).catch(() => null);
  if (!result?.day) return;
  if (result.isSaved) setAccountOverride([result.day], true);
  else if (!readSpeakDone().includes(result.day)) writeSpeakDone([...readSpeakDone(), result.day]);
}
