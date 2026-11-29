"use client";

import { Fragment, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { FocusScreen, FocusSummary } from "@/components/lesson/FocusScreen";
import { RecordingPlayer } from "@/components/RecordingPlayer";
import { NaturalVoice } from "@/components/speak/NaturalVoice";
import { StressedText, WordStressList } from "@/components/speak/StressedText";
import { QUICK_SESSION_SIZE, SPEAKING_TIPS, type QuickTopic } from "@/data/quick-answers";
import ANSWER_STRESS from "@/data/quick-answers-stress.json";
import { useAnswerFeedback, type Answer } from "@/hooks/useAnswerFeedback";
import { useLinePlayer } from "@/hooks/useLinePlayer";
import { useRecorder } from "@/hooks/useRecorder";
import type { StressedSentence } from "@/lib/stress";
import { diffWords } from "@/lib/word-diff";
import type { LineNarration } from "@/lib/story-audio";

interface QuickAnswersProps {
  topic: QuickTopic;
  narration: LineNarration | null;
  onClose: () => void;
  onDone?: () => void;
}

const ANSWER_SECONDS = 60;
const MAX_TYPED_LENGTH = 600;
const TYPING_KEY = "quick-typing";

type Phase = "ready" | "asking" | "answering" | "typing" | "review";

function readIsTyping(): boolean {
  try {
    return localStorage.getItem(TYPING_KEY) === "1";
  } catch {
    return false;
  }
}

// Model answers' stress, from scripts/stress/annotate-quick-answers.ts.
const MODEL_STRESS: Record<string, StressedSentence | undefined> = ANSWER_STRESS;

interface Progress {
  queue: number[];
  position: number;
  answered: number;
  stuck: number[];
}

const stuckKey = (topic: QuickTopic) => `quick-stuck:${topic.slug}`;

// Questions the learner got stuck on last time, kept on this device to come back first.
function readStuck(topic: QuickTopic): number[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(stuckKey(topic)) ?? "[]");
    return Array.isArray(value) ? value.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < topic.questions.length) : [];
  } catch {
    return [];
  }
}

function writeStuck(topic: QuickTopic, stuck: number[]) {
  try {
    localStorage.setItem(stuckKey(topic), JSON.stringify(stuck));
  } catch {
    // Only a convenience: the next session just starts in the usual order.
  }
}

// The stuck ones first, then the rest, starting at a different place each day so every question comes up.
function pickSession(topic: QuickTopic): number[] {
  const stuck = readStuck(topic);
  const start = Math.floor(Date.now() / 86_400_000) % topic.questions.length;
  const rest = topic.questions.map((_, i) => (start + i) % topic.questions.length).filter((i) => !stuck.includes(i));
  return [...stuck, ...rest].slice(0, QUICK_SESSION_SIZE);
}

// Speaking reflex: a question is asked out loud, the learner answers at once while it records, then hears a model
// answer and says it. Questions they got stuck on come back at the end and first next time.
export function QuickAnswers({ topic, narration, onClose, onDone }: QuickAnswersProps) {
  const [queue, setQueue] = useState(() => pickSession(topic));
  const [position, setPosition] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [isQuestionShown, setIsQuestionShown] = useState(false);
  const [answered, setAnswered] = useState(0);
  const [stuck, setStuck] = useState<number[]>([]);
  // Where things stood before the last "I answered" / "I got stuck", to go back to while that answer is still here.
  // Whether answers are typed instead of said, remembered on this device.
  const [isTyping, setIsTyping] = useState(readIsTyping);
  const [draft, setDraft] = useState("");
  const [typed, setTyped] = useState<{ text: string } | null>(null);
  const [previous, setPrevious] = useState<Progress | null>(null);
  const { playLine, playText, stop: stopPlaying, isPlaying, audioProps } = useLinePlayer(narration);
  const { isRecording, audioBlob, error, seconds, transcript, start, stop } = useRecorder({ transcribe: true });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFinished = position >= queue.length;
  const index = queue[position];
  const item = topic.questions[index];
  // While the learner types, a recording they gave up on is not their answer.
  const answer: Answer | null = phase === "typing" ? null : (typed ?? audioBlob);
  const { isChecking, check } = useAnswerFeedback(answer, item?.question ?? "");
  // What was typed, the written-down answer from the server, else what the browser heard while recording.
  const said = typed ? typed.text : check?.transcript || transcript;
  const modelStress = item ? MODEL_STRESS[item.answer] : undefined;

  const finishAnswer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    stop();
    setPhase("review");
  };

  const chooseTyping = (value: boolean) => {
    setIsTyping(value);
    try {
      localStorage.setItem(TYPING_KEY, value ? "1" : "0");
    } catch {
      // Only a convenience.
    }
  };

  const beginTyping = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    stop();
    setDraft("");
    setPhase("typing");
  };

  const submitTyped = () => {
    stopPlaying();
    setTyped({ text: draft.trim() });
    setPhase("review");
  };

  const beginAnswer = async () => {
    setTyped(null);
    setPhase("answering");
    await start();
    timerRef.current = setTimeout(finishAnswer, ANSWER_SECONDS * 1000);
  };

  const ask = () => {
    setPrevious(null);
    setPhase("asking");
    playLine(index * 2, item.question, () => (isTyping ? beginTyping() : void beginAnswer()));
  };

  const next = (wasAnswered: boolean) => {
    stopPlaying();
    setPrevious({ queue, position, answered, stuck });
    const nextStuck = wasAnswered ? stuck : [...new Set([...stuck, index])];
    if (wasAnswered) setAnswered(answered + 1);
    else setStuck(nextStuck);
    // A stuck question comes back once at the end of this session.
    const nextQueue = !wasAnswered && queue.indexOf(index) === position ? [...queue, index] : queue;
    setQueue(nextQueue);
    setPosition(position + 1);
    setPhase("ready");
    setIsQuestionShown(false);
    if (position + 1 >= nextQueue.length) {
      writeStuck(topic, nextStuck);
      onDone?.();
    }
  };

  const back = () => {
    if (!previous) return;
    setQueue(previous.queue);
    setPosition(previous.position);
    setAnswered(previous.answered);
    setStuck(previous.stuck);
    setPrevious(null);
    setPhase("review");
  };

  const restart = () => {
    setPrevious(null);
    setQueue(pickSession(topic));
    setPosition(0);
    setAnswered(0);
    setStuck([]);
    setPhase("ready");
  };

  const footer = isFinished ? null : phase === "review" ? (
    <div className="flex gap-3">
      <button type="button" onClick={() => next(false)} className="btn-3d flex-1 py-3">
        I got stuck
      </button>
      <button type="button" onClick={() => next(true)} className="btn-3d btn-brand flex-1 py-3">
        I answered
      </button>
    </div>
  ) : phase === "typing" ? (
    <button type="button" onClick={submitTyped} disabled={draft.trim() === ""} className="btn-3d btn-brand w-full py-3">
      Check my answer
    </button>
  ) : phase === "answering" ? (
    <div className="flex gap-3">
      <button type="button" onClick={beginTyping} className="btn-3d px-5 py-3">
        Type instead
      </button>
      <button type="button" onClick={finishAnswer} className="btn-3d btn-brand flex-1 py-3">
        I&apos;ve finished
      </button>
    </div>
  ) : phase === "asking" ? (
    // For when the learner has the question before it ends, or the browser's voice never says it has finished.
    <button
      type="button"
      onClick={() => {
        stopPlaying();
        if (isTyping) beginTyping();
        else void beginAnswer();
      }}
      className="btn-3d w-full py-3"
    >
      {isTyping ? "Type my answer now" : "Answer now"}
    </button>
  ) : (
    <div className="flex gap-3">
      {previous && (
        <button type="button" onClick={back} className="btn-3d px-5 py-3">
          Back
        </button>
      )}
      <button type="button" onClick={ask} className="btn-3d btn-brand flex-1 py-3">
        <Icon name="volume" className="size-5" />
        {position === 0 ? "Ask me" : "Next question"}
      </button>
    </div>
  );

  return (
    <FocusScreen title="Quick answers" progress={position / queue.length} onClose={onClose} footer={footer}>
      <audio {...audioProps} />
      {isFinished ? (
        <FocusSummary
          title={`${answered} answered`}
          detail={
            stuck.length > 0
              ? `${stuck.length} ${stuck.length === 1 ? "question" : "questions"} will come back first next time. Speed comes from doing this every day.`
              : "No pauses! Speed comes from doing this every day."
          }
        >
          <button type="button" onClick={restart} className="btn-3d btn-brand py-3">
            Go again
          </button>
          <button type="button" onClick={onClose} className="btn-3d py-3">
            Back
          </button>
        </FocusSummary>
      ) : (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            {topic.topic} · {position + 1} of {queue.length}
          </p>
          {phase === "ready" && (
            <>
              <div role="group" aria-label="How you answer" className="mt-4 grid grid-cols-2 gap-2">
                {[false, true].map((value) => (
                  <button
                    key={String(value)}
                    type="button"
                    onClick={() => chooseTyping(value)}
                    aria-pressed={isTyping === value}
                    className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2.5 font-semibold text-ink ${
                      isTyping === value ? "border-brand bg-brand-soft" : "border-line bg-surface"
                    }`}
                  >
                    <Icon name={value ? "note" : "mic"} className="size-5" />
                    {value ? "Type" : "Speak"}
                  </button>
                ))}
              </div>
              <p className="mt-6 text-lg text-ink">
                {isTyping
                  ? "You'll hear a question. Type your answer in full sentences. Your spelling and grammar are checked, then you hear the right answer."
                  : "You'll hear a question. Answer straight away, out loud, in full sentences. You have a minute. Don't worry about mistakes: speed matters more here."}
              </p>
            </>
          )}
          {phase === "typing" && (
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={() => playLine(index * 2, item.question)} className="flex items-center gap-2 text-sm font-semibold text-brand">
                  <Icon name="volume" className="size-5" />
                  Hear it again
                </button>
                {!isQuestionShown && (
                  <button type="button" onClick={() => setIsQuestionShown(true)} className="text-sm font-semibold text-brand">
                    Show the question
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    stopPlaying();
                    void beginAnswer();
                  }}
                  className="text-sm font-semibold text-brand"
                >
                  Speak instead
                </button>
              </div>
              {isQuestionShown && (
                <p lang="en" className="mt-3 text-xl font-semibold text-ink">
                  {item.question}
                </p>
              )}
              {/* The browser's own corrections would hide the learner's mistakes. */}
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                aria-label="Your answer"
                placeholder="Type your answer in English"
                lang="en"
                rows={5}
                maxLength={MAX_TYPED_LENGTH}
                autoFocus
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                autoComplete="off"
                className="mt-4 w-full rounded-2xl border border-line bg-surface p-4 text-lg text-ink"
              />
            </div>
          )}
          {(phase === "asking" || phase === "answering") && (
            <div className="mt-6 text-center">
              {phase === "answering" ? (
                <>
                  <span className="mx-auto grid size-20 animate-pulse place-items-center rounded-full bg-red-600 text-white">
                    <Icon name="mic" className="size-9" />
                  </span>
                  <p className="mt-3 text-3xl font-extrabold text-ink">{Math.max(0, ANSWER_SECONDS - seconds)}</p>
                  <p className="text-sm text-muted">{isRecording ? "Answer now" : "Starting the microphone…"}</p>
                  {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                </>
              ) : (
                <>
                  <span className="mx-auto grid size-20 place-items-center rounded-full bg-brand-soft text-brand">
                    <Icon name="volume" className="size-9" />
                  </span>
                  <p className="mt-3 text-sm text-muted">{isPlaying ? "Listen to the question" : "…"}</p>
                </>
              )}
              {isQuestionShown ? (
                <p lang="en" className="mt-4 text-xl font-semibold text-ink">
                  {item.question}
                </p>
              ) : (
                <button type="button" onClick={() => setIsQuestionShown(true)} className="mt-4 text-sm font-semibold text-brand">
                  Show the question
                </button>
              )}
            </div>
          )}
          {phase === "review" && (
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted">The question</p>
                <p lang="en" className="mt-1 text-xl font-semibold text-ink">
                  {item.question}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">{typed ? "You wrote" : "You said"}</p>
                <p lang="en" className="mt-1 whitespace-pre-wrap text-ink">
                  {said || (
                    <span className="text-muted">
                      {isChecking ? "Listening to your answer…" : audioBlob ? "(No words were heard. Play your answer below.)" : "(Nothing was recorded.)"}
                    </span>
                  )}
                </p>
                {audioBlob && !typed && (
                  <div className="mt-3">
                    <RecordingPlayer blob={audioBlob} label="Play your answer" />
                  </div>
                )}
              </div>
              {isChecking && <p className="animate-pulse text-sm text-muted">Checking your answer…</p>}
              {check?.error && <p className="text-sm text-muted">{check.error}</p>}
              {check?.feedback && (
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-muted">Feedback</p>
                  <p className="mt-1 text-sm text-muted">{check.feedback.meaning}</p>
                  {!check.feedback.answersQuestion && (
                    <p className="mt-1 font-semibold text-ink">That doesn&apos;t seem to answer the question. Listen again, then try the answer below.</p>
                  )}
                  {typed && check.feedback.fixed && (
                    <p lang="en" aria-label="Your answer, corrected" className="mt-3 text-lg text-ink">
                      {diffWords(typed.text, check.feedback.fixed).map((part, i) => (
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
                  )}
                  {check.feedback.mistakes.length === 0 && (!typed || typed.text === check.feedback.fixed) ? (
                    check.feedback.answersQuestion && <p className="mt-1 font-semibold text-ink">No mistakes. Well done!</p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {check.feedback.mistakes.map((mistake, i) => (
                        <li key={i}>
                          <p className="text-xs font-bold uppercase tracking-wide text-muted">{mistake.kind}</p>
                          <p lang="en" className="text-ink">
                            <s className="text-red-600">{mistake.said}</s> {"→"} <b className="text-green-700 dark:text-green-400">{mistake.better}</b>
                          </p>
                          {mistake.kind !== "spelling" && <p className="text-sm text-muted">{mistake.why}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex items-start gap-3 border-t border-line pt-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wide text-muted">Say it like this</p>
                      <p lang="en" className="mt-1 text-lg text-ink">
                        <StressedText sentence={check.feedback.stress} />
                      </p>
                      <WordStressList sentence={check.feedback.stress} />
                      <NaturalVoice
                        key={check.feedback.corrected}
                        url={check.feedback.sayUrl}
                        onPlay={stopPlaying}
                        onFallback={(rate) => playText(check.feedback?.corrected ?? "", undefined, rate)}
                      />
                      <p className="mt-2 text-sm text-muted">Listen to how it flows, then say it with the same rhythm.</p>
                    </div>
                  </div>
                </div>
              )}
              <div className="rounded-2xl border border-brand/30 bg-brand-soft p-4">
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand">A model answer</p>
                    <p lang="en" className="mt-1 text-lg text-ink">
                      {modelStress ? <StressedText sentence={modelStress} /> : item.answer}
                    </p>
                    {modelStress && <WordStressList sentence={modelStress} />}
                  </div>
                  <button
                    type="button"
                    onClick={() => playLine(index * 2 + 1, item.answer)}
                    aria-label="Hear the model answer"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-brand"
                  >
                    <Icon name="volume" className="size-5" />
                  </button>
                </div>
                <p className="mt-2 text-sm text-muted">
                  <b className="text-ink">Bold</b> words carry the sentence&apos;s stress: say them louder and longer, and the small words
                  quickly. In a longer word, say the <span className="underline decoration-accent decoration-2 underline-offset-4">underlined</span>{" "}
                  syllable strongest. Hear it, then say it once out loud. Then say your own answer again, a little faster.
                </p>
                <p className="mt-2 text-sm text-ink">
                  <b>Tip:</b> {SPEAKING_TIPS[index % SPEAKING_TIPS.length]}
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </FocusScreen>
  );
}
