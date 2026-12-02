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
import { deleteQuickSession, loadQuickSession, loadQuickSessions, type QuickSessionSummary, type SavedQuickSession } from "@/lib/quick-history";
import type { LineNarration } from "@/lib/story-audio";

const AiTalk = dynamic(() => import("@/components/speak/AiTalk").then((mod) => mod.AiTalk));

interface TopicPracticeProps {
  topic: QuickTopic;
  narration: LineNarration | null;
  chat: SceneCard;
  onClose: () => void;
}

type View = { kind: "menu" } | { kind: "quick"; resume: SavedQuickSession | null } | { kind: "chat" } | { kind: "past"; session: SavedQuickSession };

const formatDate = (date: string) => new Date(date).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// A topic of Talk about it: quick questions or a chat with Emma, and the quick sessions done before.
export function TopicPractice({ topic, narration, chat, onClose }: TopicPracticeProps) {
  const [view, setView] = useState<View>({ kind: "menu" });
  // null when sessions aren't kept: signed out, or out of reach.
  const [sessions, setSessions] = useState<QuickSessionSummary[] | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isMenu = view.kind === "menu";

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

  const backToMenu = () => setView({ kind: "menu" });

  const removeSession = async (id: string) => {
    const isDeleted = await deleteQuickSession(id);
    if (isDeleted) setSessions((list) => list && list.filter((session) => session.id !== id));
    return isDeleted;
  };

  const openSession = async (id: string, isContinuing: boolean) => {
    setIsOpening(true);
    setError(null);
    const session = await loadQuickSession(id);
    setIsOpening(false);
    if (!session) {
      setError("Couldn't open that session. Please try again.");
      return;
    }
    setView(isContinuing && session.canContinue ? { kind: "quick", resume: session } : { kind: "past", session });
  };

  if (view.kind === "quick") {
    return <QuickAnswers topic={topic} narration={narration} onClose={backToMenu} isKept={sessions !== null} resume={view.resume} />;
  }
  if (view.kind === "chat") return <AiTalk scene={chat} onClose={backToMenu} />;
  if (view.kind === "past") {
    return (
      <QuickSessionView
        topic={topic}
        session={view.session}
        onClose={backToMenu}
        onContinue={() => setView({ kind: "quick", resume: view.session })}
      />
    );
  }

  const unfinished = sessions?.[0] && !sessions[0].isDone ? sessions[0] : null;
  const footer = unfinished ? (
    <button type="button" onClick={() => void openSession(unfinished.id, true)} disabled={isOpening} className="btn-3d btn-brand w-full py-3">
      {isOpening ? "Opening…" : "Continue the quick questions"}
    </button>
  ) : undefined;

  const options = [
    { id: "quick", icon: "mic", title: "Quick questions", detail: "Hear a question and answer at once. 8 questions, about 5 minutes.", open: () => setView({ kind: "quick", resume: null }) },
    { id: "chat", icon: "chat", title: "Chat with Emma", detail: "A free conversation about it with Emma, an AI. Continue it later or look back.", open: () => setView({ kind: "chat" }) },
  ] as const;

  return (
    <FocusScreen title={topic.topic} onClose={onClose} footer={footer}>
      <p className="text-xs font-bold uppercase tracking-wide text-accent">Talk about it</p>
      <ul className="mt-3 space-y-3">
        {options.map((option) => (
          <li key={option.id}>
            <button type="button" onClick={option.open} className="card pressable flex w-full items-center gap-4 p-4 text-left">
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
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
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
                  onClick={() => void openSession(session.id, false)}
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
                <DeletePastButton
                  what="session"
                  when={formatDate(session.createdAt)}
                  isDisabled={isOpening}
                  onDelete={() => removeSession(session.id)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </FocusScreen>
  );
}
