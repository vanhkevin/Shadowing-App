"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { explainSavedWord, getWordQuiz, gradeWord } from "@/app/actions";
import { StudyTimer } from "@/components/StudyTimer";
import { Icon } from "@/components/Icon";
import { StatTile } from "@/components/StatTile";
import { speak } from "@/lib/speech";
import { blankOut, getHint, getPlannedMode, isRightAnswer, pickQuizMode, type QuizMode, type WordQuiz } from "@/lib/quiz";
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

interface QuizQuestionProps {
  mode: Exclude<QuizMode, "flip">;
  prompt: string;
  meaning: string | undefined;
  word: string;
  onAnswer: (answer: string) => void;
}

function QuizQuestion({ mode, prompt, meaning, word, onAnswer }: QuizQuestionProps) {
  const [answer, setAnswer] = useState("");
  const [isHintShown, setIsHintShown] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (answer.trim()) onAnswer(answer);
      }}
    >
      <p className="text-xs font-bold uppercase tracking-wide text-muted">{mode === "blank" ? "Fill in the gap" : "What would you say?"}</p>
      <p className="mt-2 text-xl font-semibold text-ink">{mode === "blank" ? blankOut(prompt, word) : prompt}</p>
      {mode === "recall" && meaning && <p className="mt-2 text-sm text-muted">Meaning: {meaning}</p>}
      {isHintShown ? (
        <p className="mt-3 font-mono text-sm tracking-wider text-brand-dark">{getHint(word)}</p>
      ) : (
        <button type="button" onClick={() => setIsHintShown(true)} className="mt-3 text-sm font-semibold text-brand">
          Show a hint
        </button>
      )}
      <input
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        autoFocus
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        aria-label={mode === "blank" ? "The missing word" : "What you would say"}
        placeholder={mode === "blank" ? "Type the missing word" : "Type the word or phrase"}
        className="mt-3 w-full rounded-xl border-2 border-line bg-surface px-3 py-2.5 text-ink outline-none focus:border-brand"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={!answer.trim()} className="btn-3d btn-brand px-5 py-2.5">
          Check
        </button>
        <button type="button" onClick={() => onAnswer("")} className="text-sm font-semibold text-muted hover:text-ink">
          I don&apos;t know
        </button>
      </div>
    </form>
  );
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
  // Questions for cards in their second review or later (getWordQuiz), and the answer to the current one.
  const [quizzes, setQuizzes] = useState<Record<string, WordQuiz | "failed">>({});
  const quizAskedRef = useRef(new Set<string>());
  const [answer, setAnswer] = useState<{ text: string; isRight: boolean } | null>(null);
  // A card graded "Again" comes back as a plain card: its question was just answered.
  const [repeatedWords, setRepeatedWords] = useState<string[]>([]);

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

  // The current and the next card's questions, so the next one is ready when it shows.
  const nextCards = queue.slice(0, 2);
  const quizWords = nextCards
    .filter((c) => getPlannedMode(c) !== "flip" && !c.entry?.quiz && !repeatedWords.includes(c.word))
    .map((c) => c.word)
    .join("\n");
  useEffect(() => {
    for (const w of quizWords ? quizWords.split("\n") : []) {
      if (quizAskedRef.current.has(w)) continue;
      quizAskedRef.current.add(w);
      const ask = async () => {
        const result = await getWordQuiz({ word: w });
        setQuizzes((q) => ({ ...q, [w]: result.ok ? result.quiz : "failed" }));
      };
      void ask();
    }
  }, [quizWords]);

  if (!card) {
    const againCount = new Set(repeatedWords).size;
    return (
      <div className="sk-review mx-auto mt-8 max-w-xl animate-fade-up text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-sk-soft text-sk">
          <Icon name="check" className="size-8" />
        </span>
        <p className="mt-4 text-2xl font-extrabold text-ink">All done for now!</p>
        <p className="mt-2 text-muted">{reviewedCount > 0 ? "Nice work. Come back later for the next ones." : "No words are due. Come back later for the next ones."}</p>
        {reviewedCount > 0 && (
          <dl className="mt-6 grid grid-cols-3 gap-2 text-left">
            <StatTile label="Words" value={cards.length} />
            <StatTile label="Remembered" value={cards.length - againCount} />
            <StatTile label="Seen again" value={againCount} />
          </dl>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/" className="btn-3d btn-brand min-h-11 px-5">
            Back to Home
          </Link>
          <Link href="/progress" className="btn-3d min-h-11 px-5">
            See your progress
          </Link>
        </div>
      </div>
    );
  }

  const now = new Date();
  const note = hasOwnNotes ? { usage: card.entry?.usage ?? "", whenToUse: card.entry?.whenToUse ?? "" } : (notes[card.word] ?? "loading");
  const meaning = card.entry?.contextMeaning ?? card.entry?.meanings[0]?.definition;
  const planned = repeatedWords.includes(card.word) ? "flip" : getPlannedMode(card);
  const quiz = card.entry?.quiz ?? quizzes[card.word];
  const mode: QuizMode | "loading" =
    planned !== "flip" && quiz === undefined ? "loading" : pickQuizMode(planned, quiz === "failed" ? null : (quiz ?? null));
  const turn = card.reps + card.lapses;
  const prompt =
    mode === "blank" && quiz && quiz !== "failed"
      ? quiz.sentences[turn % quiz.sentences.length]
      : mode === "recall" && quiz && quiz !== "failed"
        ? quiz.situations[turn % quiz.situations.length]
        : "";
  const isQuestion = mode === "blank" || mode === "recall";
  const suggested: Grade | null = answer ? (answer.isRight ? "good" : "again") : null;

  const handleAnswer = (text: string) => {
    setAnswer({ text, isRight: text !== "" && isRightAnswer(text, card.word) });
    setIsRevealed(true);
  };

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
      setAnswer(null);
      if (grade === "again") setRepeatedWords((w) => [...w, card.word]);
      setQueue((q) => (grade === "again" ? [...q.slice(1), card] : q.slice(1)));
    });
  };

  return (
    <div className="mt-8 max-w-xl">
      <StudyTimer />
      <p className="text-sm font-semibold text-muted">{queue.length} left in this session</p>
      <div key={`${card.word}-${reviewedCount}`} lang="en" className="mt-2 animate-fade-up card p-6">
        {isQuestion && !isRevealed && <QuizQuestion mode={mode} prompt={prompt} meaning={meaning} word={card.word} onAnswer={handleAnswer} />}
        {mode === "loading" && !isRevealed && <p className="animate-pulse text-sm text-muted">Getting your question ready...</p>}

        {answer && (
          <div className={`mb-4 rounded-2xl p-3 text-sm ${answer.isRight ? "bg-brand-soft text-brand-dark" : "bg-red-50 text-red-700"}`}>
            <p className="font-bold">{answer.isRight ? "Right!" : answer.text ? "Not quite." : "Here is the answer."}</p>
            {!answer.isRight && answer.text && <p className="mt-1">You wrote: {answer.text}</p>}
            {isQuestion && <p className="mt-1 text-ink">{prompt}</p>}
          </div>
        )}

        {(isRevealed || mode === "flip") && (
          <>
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
          </>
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
          mode === "flip" && <p className="mt-4 text-muted">Do you remember what it means?</p>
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
              className={`btn-3d flex-col gap-0 py-2.5 text-sm ${className} ${grade === suggested ? "ring-2 ring-ink ring-offset-2 ring-offset-cream" : ""}`}
            >
              {label}
              <span className="text-[11px] font-medium opacity-80">{formatDelay(now, schedule(card, grade, now).dueAt)}</span>
            </button>
          ))}
        </div>
      ) : (
        !isQuestion && (
          <button type="button" onClick={() => setIsRevealed(true)} className="btn-3d btn-brand mt-4 w-full py-3">
            Show answer
          </button>
        )
      )}
    </div>
  );
}
