"use client";

import { useEffect, useState } from "react";
import { savePhrasesToReview } from "@/app/actions";
import { Icon } from "@/components/Icon";
import type { PlanWord } from "@/data/plan-talks";
import { isWordUsed } from "@/lib/word-use";

interface TalkWordsProps {
  words: PlanWord[];
  // The learner's answers.
  said: string[];
}

const isUsed = (item: PlanWord, said: string[]) => said.some((text) => isWordUsed(item.word, text));

// The day's words during the talk: each is ticked once the learner has said it, and a tap shows its meaning.
export function TalkWords({ words, said }: TalkWordsProps) {
  const [open, setOpen] = useState<string | null>(null);
  const shown = words.find((item) => item.word === open);
  return (
    <div>
      <ul aria-label="Today's words" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
        {words.map((item) => {
          const isDone = isUsed(item, said);
          return (
            <li key={item.word} className="shrink-0">
              <button
                type="button"
                onClick={() => setOpen(open === item.word ? null : item.word)}
                aria-expanded={open === item.word}
                className={`sk-review flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm font-semibold ${
                  isDone ? "border-transparent bg-sk-soft text-sk" : "border-line text-ink"
                }`}
              >
                {isDone && <Icon name="check" className="size-4" />}
                <span lang="en">{item.word}</span>
                {isDone && <span className="sr-only">, used</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {shown && (
        <p className="mt-2 text-sm text-muted">
          <span className="font-bold text-ink">{shown.word}</span>: {shown.meaning}
        </p>
      )}
    </div>
  );
}

// After the talk: the words the learner used, and the others, which go to Review.
export function TalkWordsResult({ words, said }: TalkWordsProps) {
  const [isSaved, setIsSaved] = useState(false);
  const left = words.filter((item) => !isUsed(item, said));

  useEffect(() => {
    if (left.length === 0) return;
    const save = async () => {
      const phrases = left.map(({ word, meaning, example, uses, tone, when }) => ({
        text: word,
        meaning,
        example,
        usage: uses.join(" · "),
        when: `${tone}. ${when}`,
      }));
      const result = await savePhrasesToReview({ phrases }).catch(() => null);
      if (result?.ok) setIsSaved(true);
    };
    void save();
    // The talk is over: its words don't change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section aria-labelledby="talk-words-result" className="mt-6">
      <h2 id="talk-words-result" className="text-lg font-extrabold text-ink">
        You used {words.length - left.length} of {words.length} words
      </h2>
      {isSaved && <p className="text-sm text-muted">The others are in your Review now.</p>}
      <ul className="card mt-3 divide-y divide-line px-4">
        {words.map((item) => {
          const isDone = !left.includes(item);
          return (
            <li key={item.word} className="flex items-start gap-3 py-3">
              <span
                className={`sk-review mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${isDone ? "bg-sk text-white dark:text-black" : "border-2 border-line"}`}
              >
                {isDone && <Icon name="check" className="size-3.5" />}
              </span>
              <span className="min-w-0">
                <span lang="en" className="font-bold text-ink">
                  {item.word}
                </span>
                {isDone && <span className="sr-only">, used</span>}
                {!isDone && item.example && (
                  <span lang="en" className="block text-sm text-muted">
                    {item.example}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
