"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { FocusScreen, FocusSummary } from "@/components/lesson/FocusScreen";
import { WordNotes } from "@/components/vocab/WordNotes";
import type { PathWord } from "@/data/vocab-path";
import type { Voice } from "@/hooks/useLinePlayer";
import { getGap, isSameText, type DrillItem } from "@/lib/vocab-drill";

interface WordDrillProps {
  title: string;
  items: DrillItem[];
  voice: Voice;
  onClose: () => void;
  // Every item has been answered, the missed ones again until they were right.
  onDone: (right: number, total: number) => void;
  // The first answer to an item.
  onAnswer?: (word: PathWord, isRight: boolean) => void;
  doneDetail?: string;
  finish?: ReactNode;
}

interface QueuedItem extends DrillItem {
  isRetry: boolean;
}

const LABEL = { card: "New word", choose: "Choose the phrase", listen: "What do you hear?", recall: "Write it", dictate: "Write what you hear" };

const isHeard = (item: DrillItem) => item.kind === "listen" || item.kind === "dictate";

// Word cards and exercises one after another on a focus screen. A missed one comes back at the end until it is right.
export function WordDrill({ title, items, voice, onClose, onDone, onAnswer, doneDetail, finish }: WordDrillProps) {
  const [queue, setQueue] = useState<QueuedItem[]>(() => items.map((item) => ({ ...item, isRetry: false })));
  const [position, setPosition] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [isHinted, setIsHinted] = useState(false);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const [right, setRight] = useState(0);
  const item = queue[position];
  const isFinished = position >= queue.length;
  const total = items.filter((i) => i.kind !== "card").length;
  const isWriting = item?.kind === "recall" || item?.kind === "dictate";

  const { say, stop } = voice;
  useEffect(() => {
    if (!item) return;
    if (item.kind === "card") say(item.word.phrase, () => say(item.word.example));
    else if (isHeard(item)) say(item.word.phrase);
    // Only when the item changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => () => stop(), []);

  const answer = (isRight: boolean) => {
    setResult(isRight ? "right" : "wrong");
    say(item.word.phrase);
    if (!item.isRetry) {
      if (isRight) setRight(right + 1);
      onAnswer?.(item.word, isRight);
    }
    if (!isRight) setQueue([...queue, { ...item, isRetry: true }]);
  };

  const next = () => {
    const nextPosition = position + 1;
    setPosition(nextPosition);
    setPicked(null);
    setTyped("");
    setIsHinted(false);
    setResult(null);
    if (nextPosition >= queue.length) {
      stop();
      onDone(right, total);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (result) next();
    else if (isWriting && typed.trim()) answer(isSameText(typed, item.word.phrase));
  };

  const footer = isFinished ? null : item.kind === "card" ? (
    <button type="button" onClick={next} className="btn-3d btn-brand w-full py-3">
      Next
    </button>
  ) : result ? (
    <div className="flex items-center gap-3" role="status">
      <p className={`min-w-0 flex-1 font-extrabold ${result === "right" ? "text-brand" : "text-red-600"}`}>
        {result === "right" ? "Correct!" : "Not quite. You'll see it again."}
      </p>
      <button type="button" onClick={next} autoFocus className={`btn-3d shrink-0 px-6 py-3 ${result === "right" ? "btn-brand" : ""}`}>
        Continue
      </button>
    </div>
  ) : isWriting ? (
    <div className="flex gap-3">
      <button type="button" onClick={() => answer(false)} className="btn-3d px-4 py-3">
        I don&apos;t know
      </button>
      <button type="submit" form="word-drill" disabled={typed.trim() === ""} className="btn-3d btn-brand flex-1 py-3">
        Check
      </button>
    </div>
  ) : (
    <button type="button" onClick={() => answer(picked === item.word.phrase)} disabled={!picked} className="btn-3d btn-brand w-full py-3">
      Check
    </button>
  );

  return (
    <FocusScreen title={title} progress={position / queue.length} onClose={onClose} footer={footer} isWide={item?.kind === "card" && item.word.note !== null}>
      {isFinished ? (
        <FocusSummary title={total > 0 ? `${right}/${total} right first time` : "Done"} detail={doneDetail}>
          {finish}
          <button type="button" onClick={onClose} className="btn-3d btn-brand py-3">
            Continue
          </button>
        </FocusSummary>
      ) : (
        <form id="word-drill" onSubmit={submit}>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            {item.kind === "card" && item.word.isHeard ? "You'll hear" : LABEL[item.kind]}
            {item.isRetry && " · again"}
          </p>
          {item.kind === "card" ? (
            <WordCard word={item.word} onSay={say} />
          ) : (
            <>
              <Prompt item={item} isHinted={isHinted} onSay={say} />
              {isWriting ? (
                <>
                  {/* The browser's own corrections would hide the learner's mistakes. */}
                  <input
                    key={position}
                    value={typed}
                    onChange={(event) => setTyped(event.target.value)}
                    readOnly={result !== null}
                    aria-label="Your answer"
                    placeholder="Type it in English"
                    lang="en"
                    maxLength={80}
                    autoFocus
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    autoComplete="off"
                    className={`mt-5 w-full rounded-2xl border-2 bg-surface px-4 py-3.5 text-lg text-ink outline-none ${
                      result === "right" ? "border-brand" : result === "wrong" ? "border-red-400" : "border-line focus:border-brand"
                    }`}
                  />
                  {!result && !isHinted && (
                    <button type="button" onClick={() => setIsHinted(true)} className="mt-2 min-h-11 text-sm font-semibold text-brand">
                      Show a hint
                    </button>
                  )}
                </>
              ) : (
                <ul lang="en" className="mt-5 space-y-2.5">
                  {item.options.map((option) => {
                    const state = !result
                      ? option === picked
                        ? "border-brand bg-brand-soft"
                        : "border-line bg-surface"
                      : option === item.word.phrase
                        ? "border-brand bg-brand-soft"
                        : option === picked
                          ? "border-red-400 bg-red-50 dark:bg-red-950/40"
                          : "border-line bg-surface opacity-50";
                    return (
                      <li key={option}>
                        <button
                          type="button"
                          onClick={() => setPicked(option)}
                          disabled={result !== null}
                          aria-pressed={option === picked}
                          className={`min-h-14 w-full rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold text-ink transition-colors ${state}`}
                        >
                          {option}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
              {result && (
                <div lang="en" className="card mt-4 animate-fade-in p-4">
                  <p className="text-xl font-extrabold text-ink">{item.word.phrase}</p>
                  <p className="text-sm text-muted">{item.word.meaning}</p>
                  <ExampleButton word={item.word} onSay={say} />
                </div>
              )}
            </>
          )}
        </form>
      )}
    </FocusScreen>
  );
}

interface WordPartProps {
  word: PathWord;
  onSay: (text: string, done?: () => void, rate?: number) => void;
}

function WordCard({ word, onSay }: WordPartProps) {
  const head = (
    <div className="flex flex-col items-center text-center">
      {word.picture && (
        <Image
          key={word.key}
          src={word.picture}
          alt=""
          width={480}
          height={480}
          className={`mt-3 aspect-square w-full animate-fade-in rounded-3xl ${word.note ? "max-w-52 lg:max-w-sm" : "max-w-72"}`}
        />
      )}
      <button type="button" onClick={() => onSay(word.phrase)} className={`font-extrabold leading-tight tracking-tight text-ink ${word.picture ? "mt-5 text-3xl" : "mt-16 text-4xl"}`}>
        {word.phrase}
      </button>
      <p className="mt-2 text-muted">{word.meaning}</p>
      <ExampleButton word={word} onSay={onSay} />
      <div className="mt-3 flex gap-5 text-sm font-semibold text-brand">
        <button type="button" onClick={() => onSay(word.phrase)} className="min-h-11">
          Hear it
        </button>
        <button type="button" onClick={() => onSay(word.phrase, undefined, 0.75)} className="min-h-11">
          Slowly
        </button>
      </div>
      <p className="text-sm text-muted">Say it out loud after the voice.</p>
    </div>
  );
  if (!word.note) return <div lang="en">{head}</div>;
  // Phone: the card, then the notes below it. Wide screen: the card on the left, the notes beside it.
  return (
    <div lang="en" className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-12">
      {head}
      <div className="mt-8 border-t border-line pt-6 lg:mt-0 lg:border-t-0 lg:pt-0">
        <WordNotes note={word.note} onSay={onSay} />
      </div>
    </div>
  );
}

function ExampleButton({ word, onSay }: WordPartProps) {
  return (
    <button type="button" onClick={() => onSay(word.example)} className="mt-3 flex items-center gap-2 rounded-2xl bg-cream px-4 py-3 text-left text-ink">
      <Icon name="volume" className="size-5 shrink-0 text-brand" />
      <span className="italic">“{word.example}”</span>
    </button>
  );
}

// What the exercise asks from, without giving the phrase away.
function Prompt({ item, isHinted, onSay }: { item: DrillItem; isHinted: boolean; onSay: WordPartProps["onSay"] }) {
  const { word, kind } = item;
  const gap = kind === "recall" ? getGap(word) : null;
  const hint = word.phrase
    .split(" ")
    .map((part) => part[0] + "_".repeat(Math.max(0, part.replace(/[^\p{L}\p{N}]/gu, "").length - 1)))
    .join(" ");
  return (
    <div lang="en">
      {isHeard(item) ? (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => onSay(word.phrase)} aria-label="Hear it again" className="grid size-20 place-items-center rounded-full bg-brand text-on-brand active:scale-95">
            <Icon name="volume" className="size-9" />
          </button>
          <button type="button" onClick={() => onSay(word.phrase, undefined, 0.75)} className="btn-3d px-4 py-3">
            Slowly
          </button>
        </div>
      ) : (
        <>
          {word.picture && <Image key={word.key} src={word.picture} alt="" width={320} height={320} className="mx-auto mt-3 aspect-square w-full max-w-52 rounded-3xl" />}
          <p className="mt-4 text-xl font-extrabold leading-snug text-ink">{kind === "choose" && word.situation ? word.situation : word.meaning}</p>
          {gap && <p className="mt-2 text-lg text-ink">{gap}</p>}
        </>
      )}
      {isHinted && <p className="mt-3 font-mono text-lg tracking-widest text-muted">{hint}</p>}
    </div>
  );
}
