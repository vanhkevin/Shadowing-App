"use client";

import { Icon } from "@/components/Icon";

export const TASKS_PER_DAY = 3;
const DAYS_PER_WEEK = 7;

export interface PathDay {
  day: number;
  tickCount: number;
  // "Today", "Done", ...; null for a day that is still to come.
  status: string | null;
  isCurrent: boolean;
  isSelected: boolean;
}

interface PlanPathProps {
  days: PathDay[];
  onPick: (day: number) => void;
}

const isDone = (day: PathDay) => day.tickCount === TASKS_PER_DAY;

// Where each day of a week stands: four along the first row, then three back along the second.
const SPOTS = [
  "col-start-1 row-start-1",
  "col-start-2 row-start-1",
  "col-start-3 row-start-1",
  "col-start-4 row-start-1",
  "col-start-4 row-start-2",
  "col-start-3 row-start-2",
  "col-start-2 row-start-2",
];
// The road from each day of a week to the next, over a box as wide as four days and as high as two.
const ROADS = ["M12.5 28H37.5", "M37.5 28H62.5", "M62.5 28H87.5", "M87.5 28C101 28 101 84 87.5 84", "M87.5 84H62.5", "M62.5 84H37.5"];

// The plan as a winding road, week by week; the road behind the learner is coloured in.
export function PlanPath({ days, onPick }: PlanPathProps) {
  const weeks = Array.from({ length: Math.ceil(days.length / DAYS_PER_WEEK) }, (_, i) => days.slice(i * DAYS_PER_WEEK, (i + 1) * DAYS_PER_WEEK));
  return (
    <div className="mt-5 space-y-4">
      {weeks.map((week, i) => {
        const isLastStretch = week.length < DAYS_PER_WEEK;
        const doneCount = week.filter(isDone).length;
        const titleId = `plan-week-${i + 1}`;
        return (
          <section key={titleId} aria-labelledby={titleId}>
            <div className="flex items-baseline justify-between gap-3">
              <h3 id={titleId} className={`font-extrabold ${week.some((day) => day.isCurrent) || doneCount > 0 ? "text-ink" : "text-muted"}`}>
                {isLastStretch ? "The last two days" : `Week ${i + 1}`}
              </h3>
              <p className={`text-sm font-semibold ${doneCount === week.length ? "text-sk" : "text-muted"}`}>
                {doneCount === week.length ? "Done" : `${doneCount} of ${week.length}`}
              </p>
            </div>
            <div className="relative mt-1">
              <svg viewBox="0 0 100 112" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-28 w-full" aria-hidden="true">
                {week.slice(0, -1).map((day, d) => (
                  <path
                    key={day.day}
                    d={ROADS[d]}
                    fill="none"
                    strokeWidth="6"
                    vectorEffect="non-scaling-stroke"
                    className={isDone(day) ? "stroke-[var(--sk)]" : "stroke-line"}
                  />
                ))}
              </svg>
              <ol className={`relative grid grid-cols-4 ${isLastStretch ? "auto-rows-[3.5rem]" : "grid-rows-[3.5rem_3.5rem]"}`}>
                {week.map((day, d) => (
                  <li key={day.day} className={`grid place-items-center ${SPOTS[d]}`}>
                    <DayStop {...day} onPick={() => onPick(day.day)} />
                  </li>
                ))}
                {isLastStretch && (
                  <li className="col-span-2 col-start-3 row-start-1 self-center pl-1 text-sm leading-snug text-muted">
                    You end with your first talk again.
                  </li>
                )}
              </ol>
            </div>
          </section>
        );
      })}
    </div>
  );
}

const RING_RADIUS = 20;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

// A day on the road: a tick when done, else its number in a ring that fills with each finished task.
function DayStop({ day, tickCount, status, isCurrent, isSelected, onPick }: PathDay & { onPick: () => void }) {
  const isFinished = tickCount === TASKS_PER_DAY;
  const progress = isFinished ? null : tickCount > 0 ? `${tickCount} of ${TASKS_PER_DAY} done` : "not started";
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={[`Day ${day}`, status?.toLowerCase(), progress].filter(Boolean).join(", ")}
      aria-pressed={isSelected}
      className={`pressable relative grid size-11 place-items-center rounded-full text-sm font-bold outline-offset-2 ${isSelected ? "outline-2 outline-ink" : ""} ${
        isFinished ? "bg-sk text-white dark:text-black" : isCurrent ? "bg-surface text-on-brand" : "bg-surface text-muted hover:text-ink"
      }`}
    >
      {isFinished ? (
        <Icon name="check" className="size-5" />
      ) : (
        <>
          {isCurrent && <span className="absolute inset-1.5 rounded-full bg-brand" aria-hidden />}
          <svg viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="22" cy="22" r={RING_RADIUS} fill="none" strokeWidth="3" className="stroke-line" />
            {tickCount > 0 && (
              <circle
                cx="22"
                cy="22"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                className="stroke-[var(--sk)]"
                strokeDasharray={RING_LENGTH}
                strokeDashoffset={RING_LENGTH * (1 - tickCount / TASKS_PER_DAY)}
              />
            )}
          </svg>
          <span className="relative tabular-nums">{day}</span>
        </>
      )}
    </button>
  );
}
