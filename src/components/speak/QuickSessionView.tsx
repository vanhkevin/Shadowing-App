"use client";

import { useState } from "react";
import { FocusScreen } from "@/components/lesson/FocusScreen";
import { FeedbackCard } from "@/components/speak/FeedbackCard";
import type { QuickTopic } from "@/data/quick-answers";
import { browserVoice } from "@/hooks/useLinePlayer";
import type { SavedQuickSession } from "@/lib/quick-history";

interface QuickSessionViewProps {
  topic: QuickTopic;
  session: SavedQuickSession;
  onClose: () => void;
  onContinue: () => void;
}

const describeMistakes = (count: number) => (count === 0 ? "No mistakes · see how to say it" : `${count} ${count === 1 ? "mistake" : "mistakes"} · see the correction`);

// An earlier quick-question session: each question with the answer, the feedback and the model answer.
export function QuickSessionView({ topic, session, onClose, onContinue }: QuickSessionViewProps) {
  const [open, setOpen] = useState<number | null>(null);
  const footer = (
    <div className="flex gap-3">
      <button type="button" onClick={onClose} className="btn-3d flex-1 py-3">
        Back
      </button>
      {session.canContinue && (
        <button type="button" onClick={onContinue} className="btn-3d btn-brand flex-1 py-3">
          Continue
        </button>
      )}
    </div>
  );
  return (
    <FocusScreen title={topic.topic} onClose={onClose} footer={footer}>
      <p className="text-xs font-bold uppercase tracking-wide text-accent">
        Quick questions · {session.answered} answered · {session.stuck.length} stuck
      </p>
      <ol className="mt-4 space-y-4">
        {session.entries.map((entry, i) => {
          const model = topic.questions[entry.index];
          const isOpen = open === i;
          return (
            <li key={i} className="card p-4">
              <p lang="en" className="font-extrabold text-ink">
                {entry.question}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-muted">
                {entry.isTyped ? "You wrote" : "You said"}
                {entry.isStuck && <span className="ml-2 text-accent">· Stuck</span>}
              </p>
              <p lang="en" className="mt-1 whitespace-pre-wrap text-ink">
                {entry.said || <span className="text-muted">(No words were heard.)</span>}
              </p>
              {entry.feedback && (
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="mt-2 text-sm font-semibold text-brand">
                  {describeMistakes(entry.feedback.mistakes.length)}
                </button>
              )}
              {isOpen && entry.feedback && (
                <div className="mt-3">
                  <FeedbackCard
                    feedback={entry.feedback}
                    typedText={entry.isTyped ? entry.said : null}
                    onPlay={browserVoice.stop}
                    onFallback={(text, rate) => browserVoice.say(text, undefined, rate)}
                  />
                </div>
              )}
              {model?.question === entry.question && (
                <p className="mt-3 rounded-2xl bg-brand-soft px-3 py-2 text-sm text-ink">
                  <b className="text-brand">A model answer: </b>
                  <span lang="en">{model.answer}</span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </FocusScreen>
  );
}
