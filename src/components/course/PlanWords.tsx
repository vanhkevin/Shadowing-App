"use client";

import { Icon } from "@/components/Icon";
import type { PlanWord } from "@/data/plan-talks";
import { useLinePlayer } from "@/hooks/useLinePlayer";
import type { LineNarration } from "@/lib/story-audio";

interface PlanWordsProps {
  words: PlanWord[];
  narration: LineNarration | null;
  titleId: string;
}

// The day's words with their meanings; a tap on one says it.
export function PlanWords({ words, narration, titleId }: PlanWordsProps) {
  const { playText, audioProps } = useLinePlayer(narration);
  return (
    <section aria-labelledby={titleId}>
      {narration && <audio {...audioProps} />}
      <h3 id={titleId} className="font-extrabold text-ink">
        Today&apos;s words
      </h3>
      <ul className="-mx-2 mt-1 grid sm:grid-cols-2">
        {words.map((item) => (
          <li key={item.word}>
            <button
              type="button"
              onClick={() => playText(item.word)}
              className="pressable flex w-full items-start gap-2.5 rounded-xl p-2 text-left hover:bg-cream active:bg-cream"
            >
              <Icon name="volume" className="mt-0.5 size-5 shrink-0 text-brand" />
              <span className="min-w-0">
                <span lang="en" className="block font-bold leading-snug text-ink">
                  {item.word}
                </span>
                <span className="block text-sm leading-snug text-muted">{item.meaning}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
