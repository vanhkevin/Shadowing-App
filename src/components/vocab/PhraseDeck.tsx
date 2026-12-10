"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { FocusScreen, FocusSummary } from "@/components/lesson/FocusScreen";
import { WordNotes } from "@/components/vocab/WordNotes";
import { VOCAB_NOTES_1 } from "@/data/vocab-notes-1";
import { getPhrasePicture, type VocabTopic } from "@/data/vocabulary";
import { browserVoice, type Voice } from "@/hooks/useLinePlayer";

interface PhraseDeckProps {
  topic: VocabTopic;
  onClose: () => void;
  onDone: () => void;
  // Shown on the last screen, e.g. "Add all to Review".
  finish?: ReactNode;
  voice?: Voice;
}

const PHRASE_PARAM = "phrase";
const getLinkedPhrase = () => (typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get(PHRASE_PARAM));

// The topic's phrases one card at a time: the phrases you say first, then the ones you hear.
export function PhraseDeck({ topic, onClose, onDone, finish, voice = browserVoice }: PhraseDeckProps) {
  const cards = [...topic.phrases.filter((p) => !p.role), ...topic.phrases.filter((p) => p.role === "hear")];
  const hasHear = cards.some((p) => p.role === "hear");
  // A phrase notification opens its own card (?phrase=...).
  const [index, setIndex] = useState(() => Math.max(0, cards.findIndex((p) => p.phrase === getLinkedPhrase())));
  const isFinished = index >= cards.length;
  const card = cards[index];
  const note = card ? (VOCAB_NOTES_1[card.phrase] ?? null) : null;

  // Taken off the URL once used, so opening Learn again starts at the first card.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has(PHRASE_PARAM)) return;
    url.searchParams.delete(PHRASE_PARAM);
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }, []);

  // Each new card is read out once, the phrase then its example.
  const { say, stop } = voice;
  useEffect(() => {
    if (card) say(card.phrase, () => say(card.example));
    // Only when the card changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => () => stop(), []);

  const next = () => {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    if (nextIndex >= cards.length) onDone();
  };

  const footer = isFinished ? null : (
    <div className="flex gap-2">
      {index > 0 && (
        <button type="button" onClick={() => setIndex(index - 1)} aria-label="Previous card" className="btn-3d shrink-0 px-4 py-3">
          <Icon name="chevronLeft" className="size-5" />
        </button>
      )}
      <button type="button" onClick={next} className="btn-3d btn-brand flex-1 py-3">
        {index + 1 === cards.length ? "Done" : "Next"}
      </button>
    </div>
  );

  return (
    <FocusScreen title="Learn the phrases" progress={index / cards.length} onClose={onClose} footer={footer} isWide={note !== null}>
      {isFinished ? (
        <FocusSummary title={`${cards.length} ${topic.kind === "words" ? "words" : "phrases"}`} detail="You've met them all. Now check you know them.">
          {finish}
          <button type="button" onClick={onClose} className="btn-3d btn-brand py-3">
            Back to the lesson
          </button>
        </FocusSummary>
      ) : (
        <div lang="en" className={note ? "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-12" : ""}>
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-bold uppercase tracking-wide text-accent">
              {hasHear ? (card.role === "hear" ? "You'll hear" : "You say") : "New word"} · {index + 1} of {cards.length}
            </p>
            <Image
              key={card.phrase}
              src={getPhrasePicture(topic, card)}
              alt=""
              width={480}
              height={480}
              className={`mt-3 aspect-square w-full animate-fade-in rounded-3xl border border-line ${note ? "max-w-52 lg:max-w-sm" : "max-w-72"}`}
            />
            <p className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-ink">{card.phrase}</p>
            <p className="mt-2 text-muted">{card.meaning}</p>
            <button
              type="button"
              onClick={() => say(card.example)}
              className="mt-4 flex items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-left text-ink hover:border-brand"
            >
              <Icon name="volume" className="size-5 shrink-0 text-brand" />
              <span className="italic">“{card.example}”</span>
            </button>
            <p className="mt-3 text-sm text-muted">Say it out loud after the voice.</p>
          </div>
          {note && (
            <div className="mt-8 border-t border-line pt-6 lg:mt-0 lg:border-t-0 lg:pt-0">
              <WordNotes note={note} onSay={say} />
            </div>
          )}
        </div>
      )}
    </FocusScreen>
  );
}
