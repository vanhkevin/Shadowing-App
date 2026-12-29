"use client";

import { useEffect, useState } from "react";
import type { AnsweredTurn } from "@/components/speak/AiTalk";
import type { AnswerCheck } from "@/hooks/useAnswerFeedback";
import { loadFirstTalk, type ComparedTurn, type FirstTalk } from "@/lib/talk-history";

interface TalkCompareProps {
  day: number;
  turns: AnsweredTurn[];
  checks: Record<number, AnswerCheck | undefined>;
  // Emma asks this in both talks, besides her first question.
  sharedQuestion: string;
}

const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

function getFigures(turns: ComparedTurn[]) {
  const checked = turns.filter((turn) => turn.mistakes !== null);
  return {
    words: Math.round(turns.reduce((sum, turn) => sum + countWords(turn.said), 0) / turns.length),
    questions: turns.filter((turn) => turn.said.includes("?")).length,
    correct: checked.length > 0 ? `${checked.filter((turn) => turn.mistakes === 0).length} of ${checked.length}` : "-",
  };
}

// The learner's first talk of the plan next to this one: a few figures, then both answers to the same questions.
export function TalkCompare({ day, turns, checks, sharedQuestion }: TalkCompareProps) {
  const [first, setFirst] = useState<FirstTalk | null>(null);

  useEffect(() => {
    let isGone = false;
    const load = async () => {
      const talk = await loadFirstTalk();
      if (!isGone) setFirst(talk);
    };
    void load();
    return () => {
      isGone = true;
    };
  }, []);

  if (!first || turns.length === 0) return null;
  const now = turns.map((turn): ComparedTurn => ({
    ai: turn.ai.text,
    said: turn.said,
    mistakes: checks[turn.id]?.feedback?.mistakes.length ?? null,
  }));
  const before = getFigures(first.turns);
  const after = getFigures(now);
  const figures = [
    { label: "Words in an answer", before: before.words, after: after.words },
    { label: "Questions you asked", before: before.questions, after: after.questions },
    { label: "Answers without a mistake", before: before.correct, after: after.correct },
  ];
  const findShared = (list: ComparedTurn[]) => list.find((turn) => turn.ai.includes(sharedQuestion));
  const opening = first.turns[0].ai;
  const pairs = [
    { question: opening, before: first.turns[0].said, after: now[0].ai.includes(opening) ? now[0].said : undefined },
    { question: sharedQuestion, before: findShared(first.turns)?.said, after: findShared(now)?.said },
  ].filter((pair) => pair.before && pair.after);

  return (
    <section aria-labelledby="talk-compare" className="mt-6">
      <h2 id="talk-compare" className="text-lg font-extrabold text-ink">
        Day {first.day} and Day {day}
      </h2>
      <div className="card mt-3 overflow-hidden">
        <table className="w-full text-left">
          <thead className="text-sm text-muted">
            <tr>
              <th scope="col" className="px-4 py-2.5">
                <span className="sr-only">What is counted</span>
              </th>
              <th scope="col" className="px-2 py-2.5 font-semibold">
                Day {first.day}
              </th>
              <th scope="col" className="py-2.5 pl-2 pr-4 font-semibold">
                Day {day}
              </th>
            </tr>
          </thead>
          <tbody>
            {figures.map((figure) => (
              <tr key={figure.label} className="border-t border-line">
                <th scope="row" className="px-4 py-2.5 text-sm font-normal text-ink">
                  {figure.label}
                </th>
                <td className="whitespace-nowrap px-2 py-2.5 text-lg font-extrabold text-muted">{figure.before}</td>
                <td className="whitespace-nowrap py-2.5 pl-2 pr-4 text-lg font-extrabold text-ink">{figure.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pairs.map((pair) => (
        <div key={pair.question} className="card mt-3 p-4">
          <p lang="en" className="text-sm text-muted">
            {pair.question}
          </p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { label: `Day ${first.day}`, said: pair.before },
              { label: `Day ${day}`, said: pair.after },
            ].map(({ label, said }) => (
              <div key={label} className="rounded-2xl bg-cream p-3">
                <dt className="text-sm font-bold text-muted">{label}</dt>
                <dd lang="en" className="mt-1 text-ink">
                  {said}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
