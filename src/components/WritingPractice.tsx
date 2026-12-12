"use client";

import { Fragment, useState, useTransition } from "react";
import { checkWriting, savePhrasesToReview, type WritingResult } from "@/app/actions";
import { Icon } from "@/components/Icon";
import { WRITING_PROMPTS } from "@/data/writing-prompts";
import { useAuth } from "@/hooks/useAuth";
import { hasWord } from "@/lib/quiz";
import { speak } from "@/lib/speech";
import type { WritingWord } from "@/lib/user-data";
import { diffWords } from "@/lib/word-diff";
import type { WritingFeedback } from "@/lib/writing-coach";

interface WritingPracticeProps {
  startTopic: number;
  // The learner's saved words due soonest; null when signed out.
  savedWords: WritingWord[] | null;
}

const WORD_COUNT = 3;
const MIN_LENGTH = 20;
const MAX_LENGTH = 1200;

const ERRORS: Record<Exclude<WritingResult, { ok: true }>["error"], string> = {
  invalid: "Write at least a few words, then try again.",
  failed: "Couldn't check your writing this time. Please try again.",
  "rate-limited": "Too many texts checked. Please wait a minute.",
  "not-set-up": "Writing feedback isn't set up yet.",
};

const STATUS: Record<WritingFeedback["words"][number]["status"], { label: string; className: string }> = {
  right: { label: "Used well", className: "bg-brand-soft text-brand-dark" },
  wrong: { label: "Not quite", className: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200" },
  missing: { label: "Not used", className: "bg-line/60 text-muted" },
};

// The sentence of the corrected text a fixed phrase is in, as the example on its Review card.
function findSentence(text: string, phrase: string): string {
  const sentences = text.match(/[^.!?]+[.!?]*/g) ?? [text];
  return (sentences.find((s) => s.toLowerCase().includes(phrase.toLowerCase())) ?? phrase).trim().slice(0, 300);
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function WritingPractice({ startTopic, savedWords }: WritingPracticeProps) {
  const [topic, setTopic] = useState(startTopic);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<{ text: string; result: WritingFeedback } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const prompt = WRITING_PROMPTS[topic];
  const ownWords = savedWords ?? [];
  // The learner's saved words first; the topic's words fill the rest.
  const words: WritingWord[] = [
    ...ownWords,
    ...prompt.words.filter((w) => !ownWords.some((o) => o.word === w)).map((word) => ({ word, meaning: null })),
  ].slice(0, WORD_COUNT);

  const handleCheck = () => {
    setError(null);
    const written = text.trim();
    startTransition(async () => {
      const result = await checkWriting({ topic, text: written, words: words.map((w) => w.word) });
      if (!result.ok) {
        setError(ERRORS[result.error]);
        return;
      }
      setFeedback({ text: written, result: result.feedback });
    });
  };

  const handleNewTopic = () => {
    setTopic((t) => (t + 1) % WRITING_PROMPTS.length);
    setText("");
    setFeedback(null);
    setError(null);
  };

  return (
    // Desktop: the text on the left, the topic and words beside it while writing. Phones: topic first.
    <div className="mt-6 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6">
      <section className="card sk-write border-t-4 border-t-sk p-5 lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-sk">{topic === startTopic ? "Today's topic" : "Topic"}</p>
            <h2 className="mt-1 text-2xl font-extrabold text-ink">{prompt.title}</h2>
          </div>
          <button type="button" onClick={handleNewTopic} className="btn-3d btn-soft px-3 py-2 text-sm">
            <Icon name="repeat" className="size-4" />
            Another topic
          </button>
        </div>
        <ul className="mt-3 space-y-1 text-muted">
          {prompt.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>

        <p className="mt-4 text-xs font-bold uppercase tracking-wide text-muted">
          {ownWords.length > 0 ? "Use these words you saved" : "Try to use these words"}
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {words.map(({ word, meaning }) => {
            const isUsed = hasWord(text, word);
            return (
              <li
                key={word}
                title={meaning ?? undefined}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm ${
                  isUsed ? "border-sk bg-sk-soft text-ink" : "border-line text-ink"
                }`}
              >
                {isUsed && <Icon name="check" className="size-4 text-sk" />}
                {isUsed && <span className="sr-only">Used: </span>}
                <span lang="en" className="font-semibold">
                  {word}
                </span>
                {meaning && <span className="hidden text-muted sm:inline">· {meaning}</span>}
              </li>
            );
          })}
        </ul>
      </section>

      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        {feedback ? (
          <WritingFeedbackView
            text={feedback.text}
            feedback={feedback.result}
            isSignedIn={savedWords !== null}
            onEdit={() => setFeedback(null)}
            onNewTopic={handleNewTopic}
          />
        ) : (
          <section className="card p-5">
            <label htmlFor="writing" className="text-xs font-bold uppercase tracking-wide text-muted">
              Your text
            </label>
            <textarea
              id="writing"
              lang="en"
              value={text}
              onChange={(event) => setText(event.target.value.slice(0, MAX_LENGTH))}
              rows={8}
              spellCheck={false}
              autoCapitalize="sentences"
              placeholder="Write 3 to 6 sentences. Don't worry about mistakes: that's what the feedback is for."
              className="mt-2 w-full resize-y rounded-xl border-2 border-line bg-surface px-3 py-2.5 text-ink outline-none focus:border-brand lg:min-h-80"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">{countWords(text)} words</p>
              <button
                type="button"
                onClick={handleCheck}
                disabled={isPending || text.trim().length < MIN_LENGTH}
                className="btn-3d btn-brand px-5 py-2.5"
              >
                {isPending ? "Checking..." : "Check my writing"}
              </button>
            </div>
            {isPending && <p className="mt-2 text-sm text-muted">Reading your text. This takes about 15 seconds.</p>}
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </section>
        )}
      </div>
    </div>
  );
}

interface WritingFeedbackViewProps {
  text: string;
  feedback: WritingFeedback;
  isSignedIn: boolean;
  onEdit: () => void;
  onNewTopic: () => void;
}

function WritingFeedbackView({ text, feedback, isSignedIn, onEdit, onNewTopic }: WritingFeedbackViewProps) {
  const { signInWithGoogle } = useAuth();
  const [saved, setSaved] = useState<string[]>([]);
  const [saveError, setSaveError] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const hasChanges = text !== feedback.fixed;

  const handleSave = (mistake: WritingFeedback["mistakes"][number]) => {
    if (!isSignedIn) {
      signInWithGoogle();
      return;
    }
    setSaveError(false);
    startSaving(async () => {
      const result = await savePhrasesToReview({
        phrases: [
          {
            text: mistake.better,
            meaning: mistake.why.slice(0, 200),
            example: findSentence(feedback.fixed, mistake.better),
            usage: `Write "${mistake.better}", not "${mistake.said}".`.slice(0, 400),
          },
        ],
      });
      if (result.ok) setSaved((s) => [...s, mistake.better]);
      else setSaveError(true);
    });
  };

  return (
    <section className="card animate-fade-up p-5">
      <p className="rounded-2xl bg-brand-soft p-3 font-semibold text-brand-dark">{feedback.praise}</p>

      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted">Your text, corrected</p>
      {hasChanges ? (
        <p lang="en" aria-label="Your text, corrected" className="mt-2 text-lg leading-relaxed text-ink">
          {diffWords(text, feedback.fixed).map((part, i) => (
            <Fragment key={i}>
              {part.kind === "removed" ? (
                <s className="text-red-600">{part.text}</s>
              ) : part.kind === "added" ? (
                <b className="text-green-700 dark:text-green-400">{part.text}</b>
              ) : (
                part.text
              )}{" "}
            </Fragment>
          ))}
        </p>
      ) : (
        <p className="mt-2 font-semibold text-ink">No mistakes found. Well done!</p>
      )}

      {feedback.mistakes.length > 0 && (
        <ul className="mt-4 space-y-3">
          {feedback.mistakes.map((mistake, i) => {
            const isSaved = saved.includes(mistake.better);
            return (
              <li key={i} className="flex items-start justify-between gap-3 border-t border-line pt-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-muted">{mistake.kind}</p>
                  <p lang="en" className="text-ink">
                    <s className="text-red-600">{mistake.said}</s> {"→"} <b className="text-green-700 dark:text-green-400">{mistake.better}</b>
                  </p>
                  <p className="text-sm text-muted">{mistake.why}</p>
                </div>
                {mistake.better.length <= 60 && (
                  <button
                    type="button"
                    onClick={() => handleSave(mistake)}
                    disabled={isSaving || isSaved}
                    className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-brand hover:bg-brand-soft disabled:opacity-70"
                  >
                    <Icon name={isSaved ? "check" : "bookmark"} className="size-4" />
                    {isSaved ? "Saved" : "Save to Review"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {saveError && <p className="mt-2 text-sm text-red-600">Couldn&apos;t save it. Please try again.</p>}

      {feedback.words.length > 0 && (
        <>
          <p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted">Your words</p>
          <ul className="mt-2 space-y-2">
            {feedback.words.map((w) => (
              <li key={w.word} className="text-sm">
                <span lang="en" className="font-semibold text-ink">
                  {w.word}
                </span>{" "}
                <span className={`ml-1 rounded-md px-1.5 py-0.5 text-xs font-bold ${STATUS[w.status].className}`}>{STATUS[w.status].label}</span>
                {w.note && (
                  <span lang="en" className="mt-0.5 block text-muted">
                    {w.note}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-5 border-t border-line pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Said more naturally</p>
          <button
            type="button"
            onClick={() => speak(feedback.natural)}
            aria-label="Listen to the natural version"
            className="flex min-h-9 items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 text-xs font-semibold text-brand-dark hover:bg-brand/20"
          >
            <Icon name="volume" className="size-4" />
            Listen
          </button>
        </div>
        <p lang="en" className="mt-2 text-lg leading-relaxed text-ink">
          {feedback.natural}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={onEdit} className="btn-3d btn-soft px-4 py-2.5">
          Edit and check again
        </button>
        <button type="button" onClick={onNewTopic} className="btn-3d btn-brand px-4 py-2.5">
          Write about another topic
        </button>
      </div>
      {!isSignedIn && feedback.mistakes.length > 0 && <p className="mt-3 text-sm text-muted">Sign in to save your fixed mistakes to Review.</p>}
    </section>
  );
}
