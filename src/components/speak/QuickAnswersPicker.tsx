"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { QuickTopic } from "@/data/quick-answers";
import type { LineNarration } from "@/lib/story-audio";
import { getSpeakIcon } from "./topic-icons";
import { QuickAnswers } from "./LazyQuickAnswers";

interface QuickAnswersPickerProps {
  topics: { topic: QuickTopic; narration: LineNarration | null }[];
}

export function QuickAnswersPicker({ topics }: QuickAnswersPickerProps) {
  const [open, setOpen] = useState<string | null>(null);
  const current = topics.find((t) => t.topic.slug === open);
  return (
    <>
      <ul className="stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {topics.map(({ topic }) => (
          <li key={topic.slug}>
            <button type="button" onClick={() => setOpen(topic.slug)} className="card pressable flex h-full w-full flex-col items-start p-4 text-left">
              <span className="tile size-11">
                <Icon name={getSpeakIcon(topic.slug)} className="size-6" />
              </span>
              <span className="mt-3 block font-extrabold leading-snug text-ink">{topic.topic}</span>
              <span className="block text-sm text-muted">{topic.questions.length} questions · 5 min</span>
            </button>
          </li>
        ))}
      </ul>
      {current && <QuickAnswers key={current.topic.slug} topic={current.topic} narration={current.narration} onClose={() => setOpen(null)} />}
    </>
  );
}
