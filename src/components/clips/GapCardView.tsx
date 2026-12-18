"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { GapCard } from "@/lib/clips";

interface GapCardViewProps {
  card: GapCard;
}

// A one-tap check on a sentence heard a few clips ago; a wrong pick just shows the answer.
export function GapCardView({ card }: GapCardViewProps) {
  const [picked, setPicked] = useState<string | null>(null);
  const isCorrect = picked === card.answer;

  return (
    <div className="sk-words">
      <p className="text-sm font-bold uppercase tracking-wide text-sk">Quick check</p>
      <p className="mt-1 text-white/70">{card.prompt ?? "Which word did you hear?"}</p>
      <p className="mt-5 text-2xl font-bold leading-snug sm:text-3xl">
        {card.before}
        <span
          className={`inline-block min-w-24 rounded-lg px-2 text-center ${picked ? (isCorrect ? "bg-sk text-black" : "bg-white text-black") : "border-b-2 border-dashed border-white/60"}`}
        >
          {picked ? card.answer : "\u00a0"}
        </span>
        {card.after}
      </p>
      <div className="mt-6 grid gap-2">
        {card.options.map((option) => {
          const state = !picked ? "idle" : option === card.answer ? "answer" : option === picked ? "wrong" : "other";
          return (
            <button
              key={option}
              type="button"
              disabled={picked !== null}
              onClick={() => setPicked(option)}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-lg font-semibold transition-colors ${
                state === "answer"
                  ? "bg-sk text-black"
                  : state === "wrong"
                    ? "bg-white/10 text-white/50 line-through"
                    : state === "other"
                      ? "bg-white/5 text-white/40"
                      : "bg-white/10 hover:bg-white/20"
              }`}
            >
              {option}
              {state === "answer" && <Icon name="check" className="size-5" />}
            </button>
          );
        })}
      </div>
      {picked && (
        <p className="mt-4 text-center text-sm text-white/70">
          {isCorrect ? "Nice ear! Swipe up to keep going." : "Almost. Swipe up to keep going."}
        </p>
      )}
    </div>
  );
}
