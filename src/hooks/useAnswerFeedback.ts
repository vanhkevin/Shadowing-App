"use client";

import { useEffect, useState } from "react";
import type { AnswerFeedback } from "@/lib/speaking-coach";
import type { StressedSentence } from "@/lib/stress";

// A recording, or what was typed.
export type Answer = Blob | { text: string };

export interface AnswerCheck {
  transcript: string | null;
  // With the stress of the corrected answer, and where to hear it in a natural voice.
  feedback: (AnswerFeedback & { stress: StressedSentence; sayUrl: string | null }) | null;
  error: string | null;
}

interface CheckedAnswer extends AnswerCheck {
  answer: Answer;
}

const FAILED = "Couldn't check your answer this time.";

// extra: what else the route needs, such as a conversation line's signature. Rejects only when the signal aborts.
export async function checkAnswer(answer: Answer, question: string, extra: Record<string, string>, signal: AbortSignal): Promise<AnswerCheck> {
  const form = new FormData();
  if (answer instanceof Blob) form.append("audio", answer);
  else form.append("text", answer.text);
  form.append("question", question);
  for (const [name, value] of Object.entries(extra)) form.append(name, value);
  try {
    const res = await fetch("/api/speak/feedback", { method: "POST", body: form, signal });
    const data = (await res.json()) as Partial<AnswerCheck>;
    return { transcript: data.transcript ?? null, feedback: data.feedback ?? null, error: data.error ?? (res.ok ? null : FAILED) };
  } catch (error) {
    if (signal.aborted) throw error;
    return { transcript: null, feedback: null, error: FAILED };
  }
}

// Sends each new answer to /api/speak/feedback once; the result belongs to that answer only.
export function useAnswerFeedback(answer: Answer | null, question: string) {
  const [checked, setChecked] = useState<CheckedAnswer | null>(null);

  useEffect(() => {
    if (!answer) return;
    const controller = new AbortController();
    const check = async () => {
      try {
        setChecked({ answer, ...(await checkAnswer(answer, question, {}, controller.signal)) });
      } catch {
        // Another answer took its place.
      }
    };
    void check();
    return () => controller.abort();
    // A question only changes together with a new answer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answer]);

  const isCurrent = checked !== null && checked.answer === answer;
  return { isChecking: answer !== null && !isCurrent, check: isCurrent ? checked : null };
}
