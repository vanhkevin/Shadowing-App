// The browser's side of kept conversations: /api/speak/talks.
import type { AnswerCheck } from "@/hooks/useAnswerFeedback";
import type { TalkLine } from "./talk-client";

export interface TalkSummary {
  id: string;
  answers: number;
  mistakes: number;
  isDone: boolean;
  createdAt: string;
}

// The learner's first talk of the 30-day plan, to compare the last one with.
export interface FirstTalk {
  day: number;
  turns: ComparedTurn[];
}

export interface ComparedTurn {
  ai: string;
  said: string;
  // null when the answer wasn't checked.
  mistakes: number | null;
}

export interface SavedTurn {
  ai: TalkLine;
  said: string;
  isTyped: boolean;
  feedback: AnswerCheck["feedback"];
}

export interface SavedTalk {
  id: string;
  line: TalkLine;
  turns: SavedTurn[];
  isDone: boolean;
  canContinue: boolean;
}

// Past conversations per scene slug, and past quick sessions per topic slug.
export interface HistoryCounts {
  talks: Record<string, number>;
  quick: Record<string, number>;
}

const URL_BASE = "/api/speak/talks";

// The ids of kept conversations and quick sessions, made by crypto.randomUUID.
export const isTalkId = (value: string): value is string => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(value);

// Saves wait for each other, so an older state never ends up on top; reading waits for them too.
let saving: Promise<unknown> = Promise.resolve();

// talks is null when conversations aren't kept: signed out, or out of reach.
export async function loadTalks(scene: string): Promise<{ talks: TalkSummary[] | null; isSignedOut: boolean }> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?${new URLSearchParams({ scene })}`, { cache: "no-store" });
    if (!res.ok) return { talks: null, isSignedOut: res.status === 401 };
    return { talks: ((await res.json()) as { talks: TalkSummary[] }).talks, isSignedOut: false };
  } catch {
    return { talks: null, isSignedOut: false };
  }
}

// null when history isn't kept: signed out, or out of reach.
export async function loadHistoryCounts(quickSaving: Promise<unknown>): Promise<HistoryCounts | null> {
  await Promise.all([saving, quickSaving]);
  try {
    const res = await fetch("/api/speak/history-counts", { cache: "no-store" });
    return res.ok ? ((await res.json()) as HistoryCounts) : null;
  } catch {
    return null;
  }
}

// null when there is none: signed out, never talked, or out of reach.
export async function loadFirstTalk(): Promise<FirstTalk | null> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?first=plan`, { cache: "no-store" });
    return res.ok ? ((await res.json()) as { talk: FirstTalk | null }).talk : null;
  } catch {
    return null;
  }
}

export async function deleteTalk(id: string): Promise<boolean> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?${new URLSearchParams({ id })}`, { method: "DELETE" });
    return res.ok;
  } catch {
    return false;
  }
}

export async function loadTalk(id: string): Promise<SavedTalk | null> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?${new URLSearchParams({ id })}`, { cache: "no-store" });
    return res.ok ? ((await res.json()) as { talk: SavedTalk }).talk : null;
  } catch {
    return null;
  }
}

// What is kept of a conversation; stress marks are worked out again when it is opened.
export function toTalkBody(talk: { id: string; scene: string; line: TalkLine; turns: SavedTurn[]; isDone: boolean }): string {
  const toLine = ({ text, sig }: TalkLine) => ({ text, sig });
  return JSON.stringify({
    id: talk.id,
    scene: talk.scene,
    line: toLine(talk.line),
    turns: talk.turns.map(({ ai, said, isTyped, feedback }) => ({
      ai: toLine(ai),
      said,
      isTyped,
      feedback: feedback && {
        meaning: feedback.meaning,
        answersQuestion: feedback.answersQuestion,
        mistakes: feedback.mistakes,
        corrected: feedback.corrected,
        fixed: feedback.fixed,
        sayUrl: feedback.sayUrl,
      },
    })),
    isDone: talk.isDone,
  });
}

async function postTalk(body: string, before: Promise<unknown>): Promise<boolean> {
  await before;
  try {
    // keepalive: the last answer is kept even if the page is closed right after it.
    const res = await fetch(URL_BASE, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
    return res.ok;
  } catch {
    return false;
  }
}

export function saveTalk(body: string): Promise<boolean> {
  const result = postTalk(body, saving);
  saving = result;
  return result;
}
