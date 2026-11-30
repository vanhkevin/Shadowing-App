"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { FocusScreen } from "@/components/lesson/FocusScreen";
import { RecordingPlayer } from "@/components/RecordingPlayer";
import { FeedbackCard } from "@/components/speak/FeedbackCard";
import { TalkRecap } from "@/components/speak/TalkRecap";
import type { TalkScene } from "@/data/talk-scenes";
import { checkAnswer, type AnswerCheck } from "@/hooks/useAnswerFeedback";
import { browserVoice } from "@/hooks/useLinePlayer";
import { useRecorder } from "@/hooks/useRecorder";
import { useTalkVoice } from "@/hooks/useTalkVoice";
import type { TalkHelp } from "@/lib/talk";
import { askTalk, keepMistakes, readIsTyping, writeIsTyping, type TalkLine } from "@/lib/talk-client";

export type SceneCard = Pick<TalkScene, "slug" | "title" | "intro">;

interface AiTalkProps {
  scene: SceneCard;
  onClose: () => void;
}

export interface AnsweredTurn {
  id: number;
  ai: TalkLine;
  said: string;
  isTyped: boolean;
  recording: Blob | null;
}

type Answer = { recording: Blob } | { text: string; isTyped: boolean };
type Phase = "ready" | "loading" | "turn" | "answering" | "sending" | "over" | "recap";

// As many answers as a conversation has (TALK_ANSWERS on the server); only for the progress bar.
const EXPECTED_ANSWERS = 8;
const MAX_TYPED_LENGTH = 600;

// A conversation with the AI. It reacts to each answer at once; the feedback on it arrives a little later, under it.
export function AiTalk({ scene, onClose }: AiTalkProps) {
  const [phase, setPhase] = useState<Phase>("ready");
  const [line, setLine] = useState<TalkLine | null>(null);
  const [turns, setTurns] = useState<AnsweredTurn[]>([]);
  const [checks, setChecks] = useState<Record<number, AnswerCheck | undefined>>({});
  const [openTurn, setOpenTurn] = useState<number | null>(null);
  const [isLineShown, setIsLineShown] = useState(false);
  const [isTyping, setIsTyping] = useState(readIsTyping);
  const [draft, setDraft] = useState("");
  const [help, setHelp] = useState<TalkHelp | null>(null);
  const [isGettingHelp, setIsGettingHelp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Words that were heard but got no reply, to send again.
  const [unsent, setUnsent] = useState<{ text: string; isTyped: boolean } | null>(null);
  const { say, stop: stopVoice, unlock, isSpeaking, audioProps } = useTalkVoice();
  const { isRecording, error: micError, seconds, start, stop: stopRecording } = useRecorder();
  const requestRef = useRef<AbortController | null>(null);
  const checksRef = useRef(new Set<AbortController>());
  const shouldSendRef = useRef(false);
  const nextIdRef = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const running = checksRef.current;
    return () => {
      shouldSendRef.current = false;
      requestRef.current?.abort();
      running.forEach((controller) => controller.abort());
      browserVoice.stop();
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [turns.length, phase, help]);

  const beginRequest = () => {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    return controller.signal;
  };

  const history = () => ({ scene: scene.slug, turns: turns.map(({ ai, said }) => ({ ai: { text: ai.text, sig: ai.sig }, said })) });

  const showLine = (next: TalkLine) => {
    setLine(next);
    setIsLineShown(false);
    setHelp(null);
    void say(next);
  };

  const begin = async () => {
    unlock();
    setPhase("loading");
    setError(null);
    const signal = beginRequest();
    const data = await askTalk({ action: "start", scene: scene.slug }, null, signal);
    if (signal.aborted) return;
    if (!data.line) {
      setError(data.error ?? null);
      setPhase("ready");
      return;
    }
    setTurns([]);
    setChecks({});
    setOpenTurn(null);
    setPhase("turn");
    showLine(data.line);
  };

  const check = async (turn: AnsweredTurn) => {
    const controller = new AbortController();
    checksRef.current.add(controller);
    const extra = { sig: turn.ai.sig, ...(!turn.isTyped && { isSpoken: "1" }) };
    try {
      const result = await checkAnswer({ text: turn.said }, turn.ai.text, extra, controller.signal);
      if (controller.signal.aborted) return;
      setChecks((before) => ({ ...before, [turn.id]: result }));
      if (result.feedback) keepMistakes(result.feedback.mistakes);
    } catch {
      // The conversation was closed.
    } finally {
      checksRef.current.delete(controller);
    }
  };

  const send = async (answer: Answer) => {
    if (!line) return;
    stopVoice();
    setPhase("sending");
    setError(null);
    setUnsent(null);
    const signal = beginRequest();
    const recording = "recording" in answer ? answer.recording : null;
    const text = "text" in answer ? answer.text : undefined;
    const isTyped = "text" in answer && answer.isTyped;
    const data = await askTalk({ action: "answer", ...history(), line: { text: line.text, sig: line.sig }, text }, recording, signal);
    if (signal.aborted) return;
    if (!data.said || !data.line) {
      setError(data.error ?? "I didn't hear any words. Please say it again.");
      if (data.said) setUnsent({ text: data.said, isTyped });
      setPhase("turn");
      return;
    }
    const turn: AnsweredTurn = { id: nextIdRef.current++, ai: line, said: data.said, isTyped, recording };
    setTurns([...turns, turn]);
    setDraft("");
    setPhase(data.isOver ? "over" : "turn");
    showLine(data.line);
    void check(turn);
  };

  const beginAnswer = async () => {
    stopVoice();
    setError(null);
    shouldSendRef.current = true;
    setPhase("answering");
    await start((recording) => {
      if (shouldSendRef.current) void send({ recording });
    });
  };

  const cancelAnswer = () => {
    shouldSendRef.current = false;
    stopRecording();
    setPhase("turn");
  };

  const chooseTyping = (value: boolean) => {
    setIsTyping(value);
    writeIsTyping(value);
  };

  const getHelp = async () => {
    if (!line) return;
    setIsGettingHelp(true);
    setError(null);
    const signal = beginRequest();
    const data = await askTalk({ action: "help", ...history(), line: { text: line.text, sig: line.sig } }, null, signal);
    setIsGettingHelp(false);
    if (signal.aborted) return;
    setHelp(data.help ?? null);
    if (!data.help) setError(data.error ?? null);
  };

  // Takes the last answer back, to say it again.
  const goBack = () => {
    const last = turns.at(-1);
    if (!last) return;
    stopVoice();
    requestRef.current?.abort();
    setTurns(turns.slice(0, -1));
    setLine(last.ai);
    setIsLineShown(true);
    setHelp(null);
    setError(null);
    setUnsent(null);
    setPhase("turn");
  };

  const finish = () => {
    stopVoice();
    requestRef.current?.abort();
    setPhase("recap");
  };

  const title = "Talk with Emma";
  const progress = phase === "over" || phase === "recap" ? 1 : turns.length / EXPECTED_ANSWERS;

  if (phase === "recap") {
    return (
      <FocusScreen title={title} progress={1} onClose={onClose}>
        <audio {...audioProps} />
        <TalkRecap turns={turns} checks={checks} onAgain={() => void begin()} onClose={onClose} />
      </FocusScreen>
    );
  }

  const modeButton = (value: boolean) => (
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
  );

  const footer =
    phase === "ready" || phase === "loading" ? (
      <button type="button" onClick={() => void begin()} disabled={phase === "loading"} className="btn-3d btn-brand w-full py-3">
        {phase === "loading" ? "Starting…" : "Start talking"}
      </button>
    ) : phase === "over" ? (
      <button type="button" onClick={finish} className="btn-3d btn-brand w-full py-3">
        See how I did
      </button>
    ) : phase === "answering" ? (
      <div className="flex gap-3">
        <button type="button" onClick={cancelAnswer} className="btn-3d px-5 py-3">
          Cancel
        </button>
        <button type="button" onClick={stopRecording} className="btn-3d btn-brand flex-1 py-3">
          <span className={`size-3 rounded-full bg-red-500 ${isRecording ? "animate-pulse" : ""}`} aria-hidden />
          I&apos;ve finished · {seconds}s
        </button>
      </div>
    ) : phase === "sending" ? (
      <p className="animate-pulse py-3 text-center font-semibold text-muted">Emma is thinking…</p>
    ) : (
      <div className="space-y-3">
        <div className="flex items-center gap-5 text-sm font-semibold text-brand">
          {turns.length > 0 && (
            <button type="button" onClick={goBack}>
              Back
            </button>
          )}
          <button type="button" onClick={() => void getHelp()} disabled={isGettingHelp}>
            {isGettingHelp ? "Getting help…" : "Help me"}
          </button>
          <button type="button" onClick={() => chooseTyping(!isTyping)}>
            {isTyping ? "Speak instead" : "Type instead"}
          </button>
          {turns.length > 0 && (
            <button type="button" onClick={finish} className="ml-auto">
              Finish
            </button>
          )}
        </div>
        {unsent ? (
          <button type="button" onClick={() => void send(unsent)} className="btn-3d btn-brand w-full py-3">
            Send it again
          </button>
        ) : isTyping ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (draft.trim()) void send({ text: draft.trim(), isTyped: true });
            }}
            className="flex items-end gap-2"
          >
            {/* The browser's own corrections would hide the learner's mistakes. */}
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label="Your answer"
              placeholder="Type your answer in English"
              lang="en"
              rows={2}
              maxLength={MAX_TYPED_LENGTH}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-2xl border border-line bg-surface p-3 text-lg text-ink"
            />
            <button type="submit" disabled={draft.trim() === ""} className="btn-3d btn-brand px-5 py-3">
              Send
            </button>
          </form>
        ) : (
          <button type="button" onClick={() => void beginAnswer()} className="btn-3d btn-brand w-full py-3">
            <Icon name="mic" className="size-5" />
            Answer
          </button>
        )}
      </div>
    );

  return (
    <FocusScreen title={title} progress={progress} onClose={onClose} footer={footer}>
      <audio {...audioProps} />
      <p className="text-xs font-bold uppercase tracking-wide text-accent">{scene.title}</p>
      {phase === "ready" || phase === "loading" ? (
        <>
          <p className="mt-3 text-lg text-ink">{scene.intro}</p>
          <div role="group" aria-label="How you answer" className="mt-6 grid grid-cols-2 gap-2">
            {[false, true].map(modeButton)}
          </div>
          <p className="mt-6 text-muted">
            Emma is an AI. Take your time: nothing starts recording until you tap Answer. Stuck? Tap Help me. Your mistakes appear under
            your own answers; tap them whenever you like.
          </p>
        </>
      ) : (
        <ol className="mt-3 space-y-4">
          {turns.map((turn) => {
            const result = checks[turn.id];
            const isOpen = openTurn === turn.id;
            return (
              <li key={turn.id} className="space-y-4">
                <EmmaLine text={turn.ai.text} onPlay={(rate) => void say(turn.ai, rate)} />
                <div className="ml-10 text-right">
                  <div className="inline-block rounded-3xl rounded-br-md bg-brand px-4 py-2.5 text-left text-on-brand">
                    <p lang="en" className="whitespace-pre-wrap">
                      {turn.said}
                    </p>
                  </div>
                  <div className="mt-1 text-sm">
                    {!result ? (
                      <span className="animate-pulse text-muted">Checking…</span>
                    ) : result.feedback ? (
                      <button type="button" onClick={() => setOpenTurn(isOpen ? null : turn.id)} aria-expanded={isOpen} className="font-semibold text-brand">
                        {describeResult(result.feedback.mistakes.length)}
                      </button>
                    ) : (
                      <span className="text-muted">{result.error ?? "Couldn't check this one."}</span>
                    )}
                  </div>
                </div>
                {isOpen && result?.feedback && (
                  <div className="space-y-3">
                    {turn.recording && <RecordingPlayer blob={turn.recording} label="Play your answer" />}
                    <FeedbackCard
                      feedback={result.feedback}
                      typedText={turn.isTyped ? turn.said : null}
                      onPlay={stopVoice}
                      onFallback={(text, rate) => browserVoice.say(text, undefined, rate)}
                    />
                  </div>
                )}
              </li>
            );
          })}
          {line && (
            <li>
              <EmmaLine
                text={isLineShown || phase === "over" ? line.text : null}
                isSpeaking={isSpeaking}
                onShow={() => setIsLineShown(true)}
                onPlay={(rate) => void say(line, rate)}
              />
            </li>
          )}
        </ol>
      )}
      {help && phase === "turn" && (
        <div className="mt-4 rounded-2xl border border-brand/30 bg-brand-soft p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-brand">In simpler words</p>
          <p lang="en" className="mt-1 text-lg text-ink">
            {help.simpler}{" "}
            <button type="button" onClick={() => browserVoice.say(help.simpler)} aria-label="Hear it in simpler words" className="align-middle text-brand">
              <Icon name="volume" className="size-5" />
            </button>
          </p>
          <p className="mt-3 text-xs font-bold uppercase tracking-wide text-brand">You could say</p>
          <ul lang="en" className="mt-1 list-disc pl-5 text-ink">
            {help.ideas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">Change the words so they are true for you.</p>
        </div>
      )}
      {(error || micError) && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error ?? micError}
        </p>
      )}
      <div ref={endRef} />
    </FocusScreen>
  );
}

const describeResult = (mistakes: number) => (mistakes === 0 ? "No mistakes · see how to say it" : `${mistakes} ${mistakes === 1 ? "mistake" : "mistakes"} · see the correction`);

interface EmmaLineProps {
  // null while the learner is only listening.
  text: string | null;
  isSpeaking?: boolean;
  onShow?: () => void;
  onPlay: (rate: number) => void;
}

function EmmaLine({ text, isSpeaking = false, onShow, onPlay }: EmmaLineProps) {
  return (
    <div className="mr-10 flex items-start gap-3">
      <span className={`grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft font-extrabold text-accent ${isSpeaking ? "animate-pulse" : ""}`} aria-hidden>
        E
      </span>
      <div className="min-w-0">
        <div className="inline-block rounded-3xl rounded-tl-md border border-line bg-surface px-4 py-2.5">
          {text === null ? (
            <button type="button" onClick={onShow} className="text-sm font-semibold text-brand">
              {isSpeaking ? "Listen… or show the words" : "Show the words"}
            </button>
          ) : (
            <p lang="en" className="text-ink">
              {text}
            </p>
          )}
        </div>
        <div className="mt-1 flex gap-4 text-sm font-semibold text-brand">
          <button type="button" onClick={() => onPlay(1)}>
            Hear it
          </button>
          <button type="button" onClick={() => onPlay(0.75)}>
            Slowly
          </button>
        </div>
      </div>
    </div>
  );
}
