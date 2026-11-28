"use client";

import { useEffect, useState } from "react";
import type { AnswerFeedback } from "@/lib/speaking-coach";
import type { StressedSentence } from "@/lib/stress";

export interface AnswerCheck {
  transcript: string | null;
  // With the stress of the corrected answer.
  feedback: (AnswerFeedback & { stress: StressedSentence }) | null;
  error: string | null;
}

interface CheckedAnswer extends AnswerCheck {
  blob: Blob;
}

// Sends each new recording to /api/speak/feedback once; the result belongs to that recording only.
export function useAnswerFeedback(audioBlob: Blob | null, question: string) {
  const [checked, setChecked] = useState<CheckedAnswer | null>(null);

  useEffect(() => {
    if (!audioBlob) return;
    const controller = new AbortController();
    const check = async () => {
      const form = new FormData();
      form.append("audio", audioBlob);
      form.append("question", question);
      try {
        const res = await fetch("/api/speak/feedback", { method: "POST", body: form, signal: controller.signal });
        const data = (await res.json()) as Partial<AnswerCheck>;
        setChecked({
          blob: audioBlob,
          transcript: data.transcript ?? null,
          feedback: data.feedback ?? null,
          error: data.error ?? (res.ok ? null : "Couldn't check your answer this time."),
        });
      } catch {
        if (!controller.signal.aborted) {
          setChecked({ blob: audioBlob, transcript: null, feedback: null, error: "Couldn't check your answer this time." });
        }
      }
    };
    void check();
    return () => controller.abort();
    // A question only changes together with a new recording.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioBlob]);

  const isCurrent = checked !== null && checked.blob === audioBlob;
  return { isChecking: audioBlob !== null && !isCurrent, check: isCurrent ? checked : null };
}
