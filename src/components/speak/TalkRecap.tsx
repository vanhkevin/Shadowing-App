"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { FocusSummary } from "@/components/lesson/FocusScreen";
import type { AnsweredTurn, SceneCard } from "@/components/speak/AiTalk";
import { TalkCompare } from "@/components/speak/TalkCompare";
import { TalkWordsResult } from "@/components/speak/TalkWords";
import { NaturalVoice } from "@/components/speak/NaturalVoice";
import { StressedText } from "@/components/speak/StressedText";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import type { AnswerCheck } from "@/hooks/useAnswerFeedback";
import { browserVoice } from "@/hooks/useLinePlayer";
import type { TalkHabit, TalkSkill } from "@/lib/talk";
import { askTalk, readMistakes } from "@/lib/talk-client";

interface TalkRecapProps {
  scene: SceneCard;
  turns: AnsweredTurn[];
  checks: Record<number, AnswerCheck | undefined>;
  onAgain: () => void;
  onClose: () => void;
}

const MAX_SENTENCES = 5;

// The end of a conversation: the mistakes that keep coming back, and the corrected sentences to say again.
export function TalkRecap({ scene, turns, checks, onAgain, onClose }: TalkRecapProps) {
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
        {scene.plan ? (
          <>
            {/* A link: closing goes back to the read when the talk was opened from there. */}
            <Link href="/course/30-days" className="btn-3d btn-brand py-3">
              Back to the plan
            </Link>
            <button type="button" onClick={onAgain} className="btn-3d py-3">
              Talk again
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={onAgain} className="btn-3d btn-brand py-3">
              Talk again
            </button>
            <button type="button" onClick={onClose} className="btn-3d py-3">
              Back
            </button>
          </>
        )}
      </FocusSummary>
      {scene.plan?.repeat && <TalkCompare day={scene.plan.day} turns={turns} checks={checks} sharedQuestion={scene.plan.repeat.sharedQuestion} />}
      {scene.plan && <TalkWordsResult words={scene.plan.words} said={turns.map((turn) => turn.said)} />}
      {scene.isSmallTalk && <SmallTalkSkills scene={scene.slug} turns={turns} />}
      {!isChecking && mistakes > 0 && <Habits />}
      {toSay.length > 0 && (
        <section aria-labelledby="say-again" className="mt-6">
          <h2 id="say-again" className="text-lg font-extrabold text-ink">
            Say these again
          </h2>
          <p className="text-sm text-muted">Listen, then record yourself. The words you miss are marked.</p>
          <ul className="mt-3 space-y-3">
            {toSay.map((feedback) => (
              <li key={feedback.corrected} className="card p-4">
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

interface SmallTalkSkillsProps {
  scene: string;
  turns: AnsweredTurn[];
}

// How the learner kept a small talk going: reacting, saying more and asking back.
function SmallTalkSkills({ scene, turns }: SmallTalkSkillsProps) {
  const [skills, setSkills] = useState<TalkSkill[] | null>(null);
  const [isFailed, setIsFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      const request = { action: "skills", scene, turns: turns.map(({ ai, said }) => ({ ai: ai.text, said })) };
      const data = await askTalk(request, null, controller.signal);
      if (controller.signal.aborted) return;
      if (data.skills?.length) setSkills(data.skills);
      else setIsFailed(true);
    };
    void load();
    return () => controller.abort();
    // The conversation is over: its turns don't change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isFailed) return null;
  return (
    <section aria-labelledby="small-talk-skills" className="mt-6">
      <h2 id="small-talk-skills" className="text-lg font-extrabold text-ink">
        How you kept it going
      </h2>
      {!skills ? (
        <p className="animate-pulse text-sm text-muted">Looking at your small talk…</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {skills.map((item) => (
            <li key={item.skill} className="card p-4">
              <p className="flex items-center gap-2 font-extrabold text-ink">
                <Icon name={item.isGood ? "check" : "repeat"} className={`size-5 ${item.isGood ? "text-brand" : "text-accent"}`} />
                {item.skill}
                <span className="text-sm font-semibold text-muted">· {item.isGood ? "Well done" : "Try more"}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{item.note}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-brand">You could say</p>
              <p lang="en" className="text-ink">
                {item.tip}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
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
          <li key={habit.rule} className="card p-4">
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
