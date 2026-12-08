// The browser's side of a conversation with the AI: calling /api/speak/talk, and what is remembered on this device.
import type { TalkHabit, TalkHelp, TalkMistake, TalkSkill } from "./talk";

// The signature shows the server that it wrote this line itself.
export interface TalkLine {
  text: string;
  sig: string;
  sayUrl: string | null;
}

interface TalkAnswer {
  line?: TalkLine;
  said?: string;
  isOver?: boolean;
  help?: TalkHelp;
  habits?: TalkHabit[];
  skills?: TalkSkill[];
  error?: string;
}

const FAILED = "Couldn't reach Emma. Check your connection and try again.";

// Never rejects: a problem comes back as an error to show.
export async function askTalk(request: object, recording: Blob | null, signal: AbortSignal): Promise<TalkAnswer> {
  const form = new FormData();
  form.append("request", JSON.stringify(request));
  if (recording) form.append("audio", recording);
  try {
    const res = await fetch("/api/speak/talk", { method: "POST", body: form, signal });
    const data = (await res.json()) as TalkAnswer;
    return res.ok ? data : { ...data, error: data.error ?? FAILED };
  } catch {
    return { error: FAILED };
  }
}

const MISTAKES_KEY = "talk-mistakes";
const MAX_KEPT = 40;
const MAX_LENGTH = 300;

const isMistake = (value: unknown): value is TalkMistake =>
  typeof value === "object" &&
  value !== null &&
  (["said", "better", "why"] as const).every((key) => typeof (value as Record<string, unknown>)[key] === "string");

// The learner's last mistakes in conversations, the newest first.
export function readMistakes(): TalkMistake[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(MISTAKES_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter(isMistake).slice(0, MAX_KEPT) : [];
  } catch {
    return [];
  }
}

export function keepMistakes(mistakes: TalkMistake[]) {
  const kept = mistakes.map(({ said, better, why }) => ({ said: said.slice(0, MAX_LENGTH), better: better.slice(0, MAX_LENGTH), why: why.slice(0, MAX_LENGTH) }));
  try {
    localStorage.setItem(MISTAKES_KEY, JSON.stringify([...kept, ...readMistakes()].slice(0, MAX_KEPT)));
  } catch {
    // Only a convenience: the recap covers fewer conversations.
  }
}

// Speak or type, the same choice as in quick answers.
const TYPING_KEY = "quick-typing";

export function readIsTyping(): boolean {
  try {
    return localStorage.getItem(TYPING_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeIsTyping(value: boolean) {
  try {
    localStorage.setItem(TYPING_KEY, value ? "1" : "0");
  } catch {
    // Only a convenience.
  }
}
