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

// Sends each new answer to /api/speak/feedback once; the result belongs to that answer only.
export function useAnswerFeedback(answer: Answer | null, question: string) {
  const [checked, setChecked] = useState<CheckedAnswer | null>(null);

  useEffect(() => {
    if (!answer) return;
    const controller = new AbortController();
    const check = async () => {
      const form = new FormData();
      if (answer instanceof Blob) form.append("audio", answer);
      else form.append("text", answer.text);
      form.append("question", question);
      try {
        const res = await fetch("/api/speak/feedback", { method: "POST", body: form, signal: controller.signal });
        const data = (await res.json()) as Partial<AnswerCheck>;
        setChecked({
          answer,
          transcript: data.transcript ?? null,
          feedback: data.feedback ?? null,
          error: data.error ?? (res.ok ? null : FAILED),
        });
      } catch {
        if (!controller.signal.aborted) setChecked({ answer, transcript: null, feedback: null, error: FAILED });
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
