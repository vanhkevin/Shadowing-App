"use client";

import { useEffect, useState } from "react";
import { FocusSummary } from "@/components/lesson/FocusScreen";
import type { AnsweredTurn } from "@/components/speak/AiTalk";
import { NaturalVoice } from "@/components/speak/NaturalVoice";
import { StressedText } from "@/components/speak/StressedText";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import type { AnswerCheck } from "@/hooks/useAnswerFeedback";
import { browserVoice } from "@/hooks/useLinePlayer";
import type { TalkHabit } from "@/lib/talk";
import { askTalk, readMistakes } from "@/lib/talk-client";

interface TalkRecapProps {
  turns: AnsweredTurn[];
  checks: Record<number, AnswerCheck | undefined>;
  onAgain: () => void;
  onClose: () => void;
}

const MAX_SENTENCES = 5;

// The end of a conversation: the mistakes that keep coming back, and the corrected sentences to say again.
export function TalkRecap({ turns, checks, onAgain, onClose }: TalkRecapProps) {
  const results = turns.map((turn) => checks[turn.id]);
  const isChecking = results.some((result) => !result);
  const feedbacks = results.flatMap((result) => (result?.feedback ? [result.feedback] : []));
  const toSay = feedbacks.filter((feedback) => feedback.mistakes.length > 0).slice(0, MAX_SENTENCES);
  const mistakes = feedbacks.reduce((sum, feedback) => sum + feedback.mistakes.length, 0);
  return (
    <>
      <FocusSummary
        title={`${turns.length} ${turns.length === 1 ? "answer" : "answers"}`}
        detail={
          isChecking
            ? "Checking your last answers…"
            : feedbacks.length === 0
              ? "You kept the conversation going. Your answers couldn't be checked this time."
              : mistakes === 0
                ? "You kept the conversation going, without a mistake!"
                : `You kept the conversation going, with ${mistakes} ${mistakes === 1 ? "mistake" : "mistakes"} to learn from.`
        }
      >
        <button type="button" onClick={onAgain} className="btn-3d btn-brand py-3">
          Talk again
        </button>
        <button type="button" onClick={onClose} className="btn-3d py-3">
          Back
        </button>
      </FocusSummary>
      {!isChecking && mistakes > 0 && <Habits />}
      {toSay.length > 0 && (
        <section aria-labelledby="say-again" className="mt-6">
          <h2 id="say-again" className="text-lg font-extrabold text-ink">
            Say these again
          </h2>
          <p className="text-sm text-muted">Listen, then record yourself. The words you miss are marked.</p>
          <ul className="mt-3 space-y-3">
            {toSay.map((feedback) => (
              <li key={feedback.corrected} className="rounded-2xl border border-line bg-surface p-4">
                <p lang="en" className="text-lg text-ink">
                  <StressedText sentence={feedback.stress} />
                </p>
                <NaturalVoice url={feedback.sayUrl} onPlay={browserVoice.stop} onFallback={(rate) => browserVoice.say(feedback.corrected, undefined, rate)} />
                <div className="mt-3">
                  <VoiceRecorder target={feedback.corrected} onBeforeRecord={browserVoice.stop} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

// Mounted once every answer has been checked, so the latest mistakes count too.
function Habits() {
  const [habits, setHabits] = useState<TalkHabit[] | null>(null);

  useEffect(() => {
    const mistakes = readMistakes();
    if (mistakes.length < 2) return;
    const controller = new AbortController();
    const load = async () => {
      const data = await askTalk({ action: "recap", mistakes }, null, controller.signal);
      if (!controller.signal.aborted) setHabits(data.habits ?? []);
    };
    void load();
    return () => controller.abort();
  }, []);

  if (!habits || habits.length === 0) return null;
  return (
    <section aria-labelledby="habits" className="mt-6">
      <h2 id="habits" className="text-lg font-extrabold text-ink">
        Keeps coming back
      </h2>
      <p className="text-sm text-muted">From your latest conversations on this device.</p>
      <ul className="mt-3 space-y-3">
        {habits.map((habit) => (
          <li key={habit.rule} className="rounded-2xl border border-line bg-surface p-4">
            <p className="font-extrabold text-ink">
              {habit.rule} <span className="text-sm font-semibold text-muted">· {habit.count} times</span>
            </p>
            <p className="mt-1 text-sm text-muted">{habit.tip}</p>
            <p lang="en" className="mt-1 text-ink">
              {habit.example}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
