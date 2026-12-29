"use client";

import { useState } from "react";
import { BottomSheet } from "@/components/BottomSheet";
import { Icon } from "@/components/Icon";
import type { PlanWord } from "@/data/plan-talks";
import { useLinePlayer } from "@/hooks/useLinePlayer";
import type { LineNarration } from "@/lib/story-audio";

const SLOW_RATE = 0.7;

interface PlanWordsProps {
  words: PlanWord[];
  narration: LineNarration | null;
  titleId: string;
  title?: string;
  // Only the words, close together; the meanings are one tap away.
  isCompact?: boolean;
}

// The day's words; a tap on one says it and opens its details.
export function PlanWords({ words, narration, titleId, title = "Today's words", isCompact = false }: PlanWordsProps) {
  const { playText, stop, audioProps } = useLinePlayer(narration);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = (index: number) => {
    setOpenIndex(index);
    playText(words[index].word);
  };
  const close = () => {
    stop();
    setOpenIndex(null);
  };

  return (
    <section aria-labelledby={titleId}>
      {narration && <audio {...audioProps} />}
      <h3 id={titleId} className="font-extrabold text-ink">
        {title}
      </h3>
      <ul className={isCompact ? "mt-3 flex flex-wrap gap-2" : "mt-2 grid grid-cols-2 gap-2"}>
        {words.map((item, index) => (
          <li key={item.word}>
            <button
              type="button"
              onClick={() => open(index)}
              aria-haspopup="dialog"
              className={`pressable min-h-11 border border-line text-left ${
                isCompact ? "rounded-full px-4 py-2 hover:bg-surface active:bg-surface" : "h-full w-full rounded-xl px-3 py-2 hover:bg-cream active:bg-cream"
              }`}
            >
              <span lang="en" className="block font-bold leading-snug text-ink">
                {item.word}
              </span>
              {!isCompact && <span className="hidden text-sm leading-snug text-muted sm:block">{item.meaning}</span>}
            </button>
          </li>
        ))}
      </ul>
      {openIndex !== null && (
        <PlanWordSheet
          item={words[openIndex]}
          position={openIndex + 1}
          total={words.length}
          onSay={(rate) => playText(words[openIndex].word, undefined, rate)}
          onPrevious={openIndex > 0 ? () => open(openIndex - 1) : undefined}
          onNext={openIndex < words.length - 1 ? () => open(openIndex + 1) : undefined}
          onClose={close}
        />
      )}
    </section>
  );
}

interface PlanWordSheetProps {
  item: PlanWord;
  position: number;
  total: number;
  onSay: (rate?: number) => void;
  // Missing on the first and the last word.
  onPrevious?: () => void;
  onNext?: () => void;
  onClose: () => void;
}

const TONE_CLASSES: Record<PlanWord["tone"], string> = {
  "Any time": "sk-review bg-sk-soft text-sk",
  Casual: "sk-speak bg-sk-soft text-sk",
  Polite: "sk-listen bg-sk-soft text-sk",
  Formal: "sk-words bg-sk-soft text-sk",
};
const LABEL = "text-sm font-bold text-muted";

function PlanWordSheet({ item, position, total, onSay, onPrevious, onNext, onClose }: PlanWordSheetProps) {
  return (
    <BottomSheet title={item.word} onClose={onClose}>
      <p className="-mt-3 text-muted">/{item.ipa}/</p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => onSay()} className="btn-3d btn-soft gap-2 px-3 py-2 text-sm">
          <Icon name="volume" className="size-4" />
          Listen
        </button>
        <button type="button" onClick={() => onSay(SLOW_RATE)} className="btn-3d px-3 py-2 text-sm">
          Slowly
        </button>
      </div>
      <p className="mt-4 text-lg font-semibold text-ink">{item.meaning}</p>
      <h3 className={`mt-4 ${LABEL}`}>When to use it</h3>
      <p className="mt-1 text-ink">
        <span className={`mr-2 inline-block rounded-md px-2 py-0.5 text-sm font-bold ${TONE_CLASSES[item.tone]}`}>{item.tone}</span>
        {item.when}
      </p>
      <h3 className={`mt-4 ${LABEL}`}>Example</h3>
      <p lang="en" className="mt-1 text-ink">
        {item.example}
      </p>
      <h3 className={`mt-4 ${LABEL}`}>How people use it</h3>
      <ul lang="en" className="mt-1.5 flex flex-wrap gap-2">
        {item.uses.map((use) => (
          <li key={use} className="rounded-xl bg-cream px-3 py-1.5 text-sm font-semibold text-ink">
            {use}
          </li>
        ))}
      </ul>
      {item.quote ? (
        <>
          <h3 className={`mt-4 ${LABEL}`}>In the article</h3>
          <p lang="en" className="mt-1 text-sm text-muted">
            {item.quote}
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm text-muted">From the {item.from}</p>
      )}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
        <button type="button" onClick={onPrevious} disabled={!onPrevious} className="btn-3d px-4 py-2 text-sm disabled:opacity-40">
          Previous
        </button>
        <p className="text-sm text-muted">
          {position} of {total}
        </p>
        <button type="button" onClick={onNext} disabled={!onNext} className="btn-3d btn-brand px-4 py-2 text-sm disabled:opacity-40">
          Next
        </button>
      </div>
    </BottomSheet>
  );
}
