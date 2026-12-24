"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { FocusScreen } from "@/components/lesson/FocusScreen";
import type { SceneCard } from "@/components/speak/AiTalk";
import { DeletePastButton } from "@/components/speak/DeletePastButton";
import { QuickSessionView } from "@/components/speak/QuickSessionView";
import { QuickAnswers } from "@/components/speak/LazyQuickAnswers";
import type { QuickTopic } from "@/data/quick-answers";
import { useUrlParam } from "@/hooks/useUrlParam";
import { deleteQuickSession, loadQuickSession, loadQuickSessions, type QuickSessionSummary, type SavedQuickSession } from "@/lib/quick-history";
import { tickSpeakTask } from "@/lib/plan-speak";
import type { LineNarration } from "@/lib/story-audio";

const AiTalk = dynamic(() => import("@/components/speak/AiTalk").then((mod) => mod.AiTalk));

interface TopicPracticeProps {
  topic: QuickTopic;
  narration: LineNarration | null;
  chat: SceneCard;
  onClose: () => void;
}

// What is open, in the URL (?step=...): new quick questions, the chat, or a kept session to go on with
// (quick-<id>) or to look back at (past-<id>).
const STEP_PATTERN = /^(quick|chat|(quick|past)-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/;
const isTopicStep = (value: string): value is string => STEP_PATTERN.test(value);
const getSessionId = (step: string | null) => (step && step.length > 6 && step !== "quick" ? step.slice(step.indexOf("-") + 1) : null);

const formatDate = (date: string) => new Date(date).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// A topic of Talk about it: quick questions or a chat with Emma, and the quick sessions done before.
export function TopicPractice({ topic, narration, chat, onClose }: TopicPracticeProps) {
  const step = useUrlParam("step", isTopicStep);
  const sessionId = getSessionId(step.value);
  // null when sessions aren't kept: signed out, or out of reach.
  const [sessions, setSessions] = useState<QuickSessionSummary[] | null>(null);
  // The kept session the URL names, once loaded.
  const [loaded, setLoaded] = useState<SavedQuickSession | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const isMenu = step.value === null;
  const isOpening = sessionId !== null && loaded?.id !== sessionId && failedId !== sessionId;

  // Again each time the menu comes back, so the session just done is in it.
  useEffect(() => {
    if (!isMenu) return;
    let isGone = false;
    const load = async () => {
      const result = await loadQuickSessions(topic.slug);
      if (!isGone) setSessions(result);
    };
    void load();
    return () => {
      isGone = true;
    };
  }, [isMenu, topic.slug]);

  useEffect(() => {
    if (!isOpening || !sessionId) return;
    let isGone = false;
    const load = async () => {
      const session = await loadQuickSession(sessionId);
      if (isGone) return;
      if (session) setLoaded(session);
      else setFailedId(sessionId);
    };
    void load();
    return () => {
      isGone = true;
    };
  }, [isOpening, sessionId]);

  const removeSession = async (id: string) => {
    const isDeleted = await deleteQuickSession(id);
    if (isDeleted) setSessions((list) => list && list.filter((session) => session.id !== id));
    return isDeleted;
  };

  const openSession = (id: string, isContinuing: boolean) => {
    setFailedId(null);
    // Loaded again: it may have gone on since.
    setLoaded(null);
    step.open(`${isContinuing ? "quick" : "past"}-${id}`);
  };

  const tickPlan = () => void tickSpeakTask(`/speak/topics/${topic.slug}`);

  if (step.value === "quick") {
    return <QuickAnswers key="new" topic={topic} narration={narration} onClose={step.close} isKept={sessions !== null} onDone={tickPlan} resume={null} />;
  }
  if (step.value === "chat") return <AiTalk scene={chat} onClose={step.close} />;
  if (sessionId && loaded?.id === sessionId) {
    // A session that can't go on any more is shown instead.
    if (step.value?.startsWith("quick-") && loaded.canContinue) {
      return <QuickAnswers key={loaded.id} topic={topic} narration={narration} onClose={step.close} isKept={sessions !== null} onDone={tickPlan} resume={loaded} />;
    }
    return <QuickSessionView topic={topic} session={loaded} onClose={step.close} onContinue={() => step.open(`quick-${loaded.id}`)} />;
  }

  const unfinished = sessions?.[0] && !sessions[0].isDone ? sessions[0] : null;
  const footer = unfinished ? (
    <button type="button" onClick={() => openSession(unfinished.id, true)} disabled={isOpening} className="btn-3d btn-brand w-full py-3">
      {isOpening ? "Opening…" : "Continue the quick questions"}
    </button>
  ) : undefined;

  const options = [
    { id: "quick", icon: "mic", title: "Quick questions", detail: "Hear a question and answer at once. 8 questions, about 5 minutes." },
    { id: "chat", icon: "chat", title: "Chat with Emma", detail: "A free conversation about it with Emma, an AI. Continue it later or look back." },
  ] as const;

  return (
    <FocusScreen title={topic.topic} onClose={onClose} footer={footer}>
      <p className="text-xs font-bold uppercase tracking-wide text-accent">Talk about it</p>
      <ul className="mt-3 space-y-3">
        {options.map((option) => (
          <li key={option.id}>
            <button type="button" onClick={() => step.open(option.id)} className="card pressable flex w-full items-center gap-4 p-4 text-left">
              <span className="tile size-12 shrink-0">
                <Icon name={option.icon} className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-extrabold text-ink">{option.title}</span>
                <span className="block text-sm text-muted">{option.detail}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {isOpening && <p className="mt-4 animate-pulse text-sm text-muted">Opening the session…</p>}
      {sessionId !== null && failedId === sessionId && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          Couldn&apos;t open that session. Please try again.
        </p>
      )}
      {sessions && sessions.length > 0 && (
        <section aria-labelledby="past-sessions" className="mt-8">
          <h2 id="past-sessions" className="text-lg font-extrabold text-ink">
            Past quick questions
          </h2>
          <ul className="card mt-2 divide-y divide-line/60 px-4">
            {sessions.map((session) => (
              <li key={session.id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => openSession(session.id, false)}
                  disabled={isOpening}
                  className="flex min-w-0 flex-1 items-center justify-between gap-3 py-3 text-left"
                >
                  <span>
                    <span className="block font-bold text-ink">{formatDate(session.createdAt)}</span>
                    <span className="block text-sm text-muted">
                      {session.answered} answered · {session.stuck} stuck
                    </span>
                  </span>
                  {!session.isDone && <span className="shrink-0 text-sm font-semibold text-accent">Not finished</span>}
                </button>
                <DeletePastButton what="session" when={formatDate(session.createdAt)} isDisabled={isOpening} onDelete={() => removeSession(session.id)} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </FocusScreen>
  );
}
