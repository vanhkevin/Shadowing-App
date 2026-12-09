"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { explainSavedWord, gradeWord } from "@/app/actions";
import { StudyTimer } from "@/components/StudyTimer";
import { Icon } from "@/components/Icon";
import { speak } from "@/lib/speech";
import { formatDelay, schedule, type Grade } from "@/lib/srs";
import type { ReviewCard } from "@/lib/user-data";

interface ReviewSessionProps {
  cards: ReviewCard[];
}

const GRADES: { grade: Grade; label: string; className: string }[] = [
  { grade: "again", label: "Again", className: "border-red-700 bg-red-600 text-white shadow-[0_3px_0_0_#b91c1c]" },
  { grade: "hard", label: "Hard", className: "" },
  { grade: "good", label: "Good", className: "btn-brand" },
  { grade: "easy", label: "Easy", className: "border-sky-700 bg-sky-600 text-white shadow-[0_3px_0_0_#0369a1]" },
];

interface UsageNote {
  usage: string;
  whenToUse: string;
}

interface UsageNotesProps {
  note: UsageNote | "loading" | "failed" | undefined;
}

function UsageNotes({ note }: UsageNotesProps) {
  if (note === "loading") {
    return <p className="mt-4 animate-pulse text-sm text-muted">Writing how to use it...</p>;
  }
  if (!note || note === "failed") return null;
  return (
    <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
      <div>
        <dt className="text-xs font-bold uppercase tracking-wide text-muted">How to use it</dt>
        <dd className="mt-1 text-ink">{note.usage}</dd>
      </div>
      <div>
        <dt className="text-xs font-bold uppercase tracking-wide text-muted">When to use it</dt>
        <dd className="mt-1 text-ink">{note.whenToUse}</dd>
      </div>
    </dl>
  );
}

function blankOut(sentence: string, word: string): string {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return sentence.replace(new RegExp(`\\b${escaped}\\b`, "gi"), "_____");
}

export function ReviewSession({ cards }: ReviewSessionProps) {
  // "Again" cards go back to the end of today's queue, like Anki's learning step.
  const [queue, setQueue] = useState(cards);
  const [isRevealed, setIsRevealed] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();
  // How and when to use each card's word, for cards saved without them: AI writes them once (explainSavedWord).
  const [notes, setNotes] = useState<Record<string, UsageNote | "failed">>({});
  const askedRef = useRef(new Set<string>());

  const card = queue[0];
  const word = card?.word;
  const hasOwnNotes = Boolean(card?.entry?.usage && card.entry.whenToUse);
  // Asked for as soon as the card shows, so the notes are usually there when it is turned.
  useEffect(() => {
    if (!word || hasOwnNotes || askedRef.current.has(word)) return;
    askedRef.current.add(word);
    const explain = async () => {
      const result = await explainSavedWord({ word });
      setNotes((n) => ({ ...n, [word]: result.ok ? { usage: result.usage, whenToUse: result.whenToUse } : "failed" }));
    };
    void explain();
  }, [word, hasOwnNotes]);

  if (!card) {
    return (
      <div className="mt-8 max-w-xl animate-fade-up card p-8 text-center">
        <p className="text-2xl font-extrabold text-ink">All done for now!</p>
        <p className="mt-2 text-muted">
          {reviewedCount > 0 ? `You reviewed ${reviewedCount} cards.` : "No words are due."} Come back later for the next ones.
        </p>
        <Link href="/" className="btn-3d btn-brand mt-6 px-5 py-2.5">
          Watch a video
        </Link>
      </div>
    );
  }

  const now = new Date();
  const note = hasOwnNotes ? { usage: card.entry?.usage ?? "", whenToUse: card.entry?.whenToUse ?? "" } : (notes[card.word] ?? "loading");
  const meaning = card.entry?.contextMeaning ?? card.entry?.meanings[0]?.definition;

  const handleGrade = (grade: Grade) => {
    setHasError(false);
    startTransition(async () => {
      const result = await gradeWord({ word: card.word, grade });
      if (!result.ok) {
        setHasError(true);
        return;
      }
      setReviewedCount((n) => n + 1);
      setIsRevealed(false);
      setQueue((q) => (grade === "again" ? [...q.slice(1), card] : q.slice(1)));
    });
  };

  return (
    <div className="mt-8 max-w-xl">
      <StudyTimer />
      <p className="text-sm font-semibold text-muted">{queue.length} left in this session</p>
      <div key={`${card.word}-${reviewedCount}`} lang="en" className="mt-2 animate-fade-up card p-6">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-3xl font-extrabold text-ink">{card.word}</p>
          <button
            type="button"
            onClick={() => speak(card.word)}
            aria-label={`Listen to "${card.word}"`}
            className="flex min-h-9 items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 text-xs font-semibold text-brand-dark hover:bg-brand/20"
          >
            <Icon name="volume" className="size-4" />
            {(card.entry?.ipaUs ?? card.entry?.ipaUk) && <span className="font-normal">/{card.entry?.ipaUs ?? card.entry?.ipaUk}/</span>}
          </button>
        </div>

        {card.entry?.image && (
          <Image src={card.entry.image} alt="" width={240} height={240} className="mt-4 size-40 rounded-2xl border border-line" />
        )}

        {card.sentence && (
          <p className="mt-4 rounded-2xl bg-cream p-3 italic text-muted">“{isRevealed ? card.sentence : blankOut(card.sentence, card.word)}”</p>
        )}

        {isRevealed ? (
          <div className="mt-4 animate-fade-in">
            {meaning && <p className="text-lg font-semibold text-brand">{meaning}</p>}
            {card.entry?.meanings.slice(0, 2).map((m, i) => (
              <p key={i} className="mt-2 text-sm text-ink">
                <span className="font-semibold text-muted">{m.partOfSpeech}.</span> {m.definition}
              </p>
            ))}
            <UsageNotes note={note} />
            {card.videoId && (
              <Link
                href={
                  card.entry?.sentenceIndex === undefined
                    ? `/watch/${card.videoId}`
                    : `/watch/${card.videoId}?mode=shadow&s=${card.entry.sentenceIndex}`
                }
                className="mt-3 inline-block text-sm font-semibold text-brand"
              >
                {card.entry?.sentenceIndex === undefined ? "Open the video →" : "Hear it in the video →"}
              </Link>
            )}
          </div>
        ) : (
          <p className="mt-4 text-muted">Do you remember what it means?</p>
        )}
      </div>

      {hasError && <p className="mt-3 text-sm text-red-600">Couldn&apos;t save your answer. Please try again.</p>}

      {isRevealed ? (
        <div className="mt-4 grid grid-cols-4 gap-2">
          {GRADES.map(({ grade, label, className }) => (
            <button
              key={grade}
              type="button"
              disabled={isPending}
              onClick={() => handleGrade(grade)}
              className={`btn-3d flex-col gap-0 py-2.5 text-sm ${className}`}
            >
              {label}
              <span className="text-[11px] font-medium opacity-80">{formatDelay(now, schedule(card, grade, now).dueAt)}</span>
            </button>
          ))}
        </div>
      ) : (
        <button type="button" onClick={() => setIsRevealed(true)} className="btn-3d btn-brand mt-4 w-full py-3">
          Show answer
        </button>
      )}
    </div>
  );
}
