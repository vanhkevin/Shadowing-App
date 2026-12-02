// The browser's side of kept quick-question sessions: /api/speak/quick-sessions.
import type { AnswerCheck } from "@/hooks/useAnswerFeedback";

export interface QuickSessionSummary {
  id: string;
  answered: number;
  stuck: number;
  isDone: boolean;
  createdAt: string;
}

export interface QuickEntry {
  // The question's place in its topic.
  index: number;
  question: string;
  said: string;
  isTyped: boolean;
  isStuck: boolean;
  feedback: AnswerCheck["feedback"];
}

export interface QuickState {
  queue: number[];
  position: number;
  answered: number;
  stuck: number[];
}

export interface SavedQuickSession extends QuickState {
  id: string;
  entries: QuickEntry[];
  isDone: boolean;
  canContinue: boolean;
}

const URL_BASE = "/api/speak/quick-sessions";

// Saves wait for each other, so an older state never ends up on top; reading waits for them too.
let saving: Promise<unknown> = Promise.resolve();

// Settles once the saves sent so far are done.
export const quickSaves = (): Promise<unknown> => saving;

export async function deleteQuickSession(id: string): Promise<boolean> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?${new URLSearchParams({ id })}`, { method: "DELETE" });
    return res.ok;
  } catch {
    return false;
  }
}

// sessions is null when they aren't kept: signed out, or out of reach.
export async function loadQuickSessions(topic: string): Promise<QuickSessionSummary[] | null> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?${new URLSearchParams({ topic })}`, { cache: "no-store" });
    return res.ok ? ((await res.json()) as { sessions: QuickSessionSummary[] }).sessions : null;
  } catch {
    return null;
  }
}

export async function loadQuickSession(id: string): Promise<SavedQuickSession | null> {
  await saving;
  try {
    const res = await fetch(`${URL_BASE}?${new URLSearchParams({ id })}`, { cache: "no-store" });
    return res.ok ? ((await res.json()) as { session: SavedQuickSession }).session : null;
  } catch {
    return null;
  }
}

// What is kept of a session; stress marks are worked out again when it is opened.
export function toQuickBody(session: { id: string; topic: string; state: QuickState; entries: QuickEntry[]; isDone: boolean }): string {
  const { queue, position, answered, stuck } = session.state;
  return JSON.stringify({
    id: session.id,
    topic: session.topic,
    state: { queue, position, answered, stuck },
    entries: session.entries.map(({ feedback, ...entry }) => ({
      ...entry,
      feedback: feedback && {
        meaning: feedback.meaning,
        answersQuestion: feedback.answersQuestion,
        mistakes: feedback.mistakes,
        corrected: feedback.corrected,
        fixed: feedback.fixed,
        sayUrl: feedback.sayUrl,
      },
    })),
    isDone: session.isDone,
  });
}

async function postSession(body: string, before: Promise<unknown>): Promise<boolean> {
  await before;
  try {
    // keepalive: the last answer is kept even if the page is closed right after it.
    const res = await fetch(URL_BASE, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
    return res.ok;
  } catch {
    return false;
  }
}

export function saveQuickSession(body: string): Promise<boolean> {
  const result = postSession(body, saving);
  saving = result;
  return result;
}
