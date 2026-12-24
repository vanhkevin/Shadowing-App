"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { ProgressBar } from "@/components/Progress";
import { StatTile } from "@/components/StatTile";
import { formatHours } from "@/components/StudyStats";
import type { SpeakTask } from "@/data/course-30-days";
import { PLAN_GROUP_SIZE } from "@/data/plan-ids";
import {
  NONE,
  NO_OVERRIDES,
  applyOverrides,
  getAccountOverrides,
  readSpeakDone,
  saveSpeakDone,
  setAccountOverride,
  subscribeSpeakDone,
  writeSpeakDone,
} from "@/lib/plan-speak";
import { useReadsDone } from "@/lib/read-progress";

export interface PlanDay {
  day: number;
  watch: { title: string; href: string; isDone: boolean } | null;
  speak: SpeakTask;
  read: { id: string; title: string; href: string };
  // One of its tasks was finished today, as saved on the account.
  hasTaskDoneToday: boolean;
}

export interface PlanStats {
  totalMinutes: number;
  activeDays: number;
  wordsSaved: number;
}

interface ThirtyDayPlanProps {
  days: PlanDay[];
  // The reads saved to the account; null when signed out.
  accountReadsDone: string[] | null;
  // The days whose speaking task is ticked on the account; null when signed out.
  accountSpeakDone: number[] | null;
  // For the summary at the end of the plan.
  stats: PlanStats | null;
}

function usePlanTicks({ days, accountReadsDone, accountSpeakDone }: Omit<ThirtyDayPlanProps, "stats">) {
  const isSignedIn = accountSpeakDone !== null;
  const readsDone = useReadsDone(accountReadsDone);
  const localSpeakDone = useSyncExternalStore(subscribeSpeakDone, readSpeakDone, () => NONE);
  const overrides = useSyncExternalStore(subscribeSpeakDone, getAccountOverrides, () => NO_OVERRIDES);
  const accountDays = applyOverrides(accountSpeakDone ?? NONE, overrides);
  // Signed in, ticks still on this device show too until they reach the account.
  const speakDone = isSignedIn ? [...new Set([...accountDays, ...localSpeakDone])] : localSpeakDone;

  useEffect(() => {
    if (!accountSpeakDone) return;
    const missing = readSpeakDone().filter((day) => !accountSpeakDone.includes(day));
    if (missing.length === 0) return;
    void (async () => {
      const results = await Promise.all(missing.map((day) => saveSpeakDone(day, true)));
      const saved = missing.filter((_, i) => results[i]);
      setAccountOverride(saved, true);
      writeSpeakDone(readSpeakDone().filter((day) => !saved.includes(day)));
    })();
  }, [accountSpeakDone]);

  const toggleSpeakDone = async (day: number) => {
    const isDone = !speakDone.includes(day);
    const next = isDone ? [...speakDone, day] : speakDone.filter((d) => d !== day);
    if (!isSignedIn) {
      writeSpeakDone(next);
      return;
    }
    setAccountOverride([day], isDone);
    if (!isDone && localSpeakDone.includes(day)) writeSpeakDone(localSpeakDone.filter((d) => d !== day));
    if (!(await saveSpeakDone(day, isDone))) setAccountOverride([day], !isDone);
  };

  const getTicks = (day: PlanDay) => ({
    watch: day.watch?.isDone ?? false,
    speak: speakDone.includes(day.day),
    read: readsDone.has(day.read.id),
  });
  const isDayDone = (day: PlanDay) => Object.values(getTicks(day)).every(Boolean);
  const doneCount = days.filter(isDayDone).length;
  const next = days.find((day) => !isDayDone(day));
  // One day a day: once a day is finished, the next one waits until tomorrow. A tick the server hasn't sent yet was
  // made just now.
  const isFinishedToday = (day: PlanDay) =>
    isDayDone(day) &&
    (day.hasTaskDoneToday ||
      (accountSpeakDone !== null && !accountSpeakDone.includes(day.day)) ||
      (accountReadsDone !== null && !accountReadsDone.includes(day.read.id)));
  const finishedToday = next ? days.findLast(isFinishedToday) : undefined;
  return { isSignedIn, getTicks, isDayDone, doneCount, current: next ?? days[days.length - 1], finishedToday, toggleSpeakDone };
}

export function ThirtyDayPlan(props: ThirtyDayPlanProps) {
  const { days, stats } = props;
  const { isSignedIn, getTicks, isDayDone, doneCount, current, finishedToday, toggleSpeakDone } = usePlanTicks(props);
  const groups = Array.from({ length: Math.ceil(days.length / PLAN_GROUP_SIZE) }, (_, i) =>
    days.slice(i * PLAN_GROUP_SIZE, (i + 1) * PLAN_GROUP_SIZE),
  );

  return (
    <>
      <section className="card sk-listen mt-6 p-4 sm:p-5">
        <ProgressBar value={doneCount} max={days.length} label={`${doneCount} of ${days.length} days done`} />
        {finishedToday && (
          <p role="status" className="mt-3 font-semibold text-ink">
            Day {finishedToday.day} done. Nice work! Day {current.day} is up tomorrow.
          </p>
        )}
        {isDayDone(current) && <PlanFinished stats={stats} />}
        {!isSignedIn && <p className="mt-2 text-sm text-muted">Sign in to tick off the videos you watch and keep your ticks on every device.</p>}
      </section>
      <div className="mt-4 space-y-3">
        {groups.map((group) => {
          const first = group[0].day;
          const last = group[group.length - 1].day;
          return (
            <details key={first} open={current.day >= first && current.day <= last} className="group card">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 font-extrabold text-ink">
                  Days {first}–{last}
                </span>
                <span className="sk-review shrink-0 text-xs font-semibold text-sk">
                  {group.filter(isDayDone).length}/{group.length}
                </span>
                <Icon name="chevronDown" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ol className="space-y-2 px-2 pb-3">
                {group.map((day) => (
                  <DayCard
                    key={day.day}
                    day={day}
                    ticks={getTicks(day)}
                    isDone={isDayDone(day)}
                    isCurrent={day.day === current.day}
                    isForTomorrow={finishedToday !== undefined}
                    onToggleSpeak={() => void toggleSpeakDone(day.day)}
                  />
                ))}
              </ol>
            </details>
          );
        })}
      </div>
    </>
  );
}

// The plan's day on Home: today's three tasks, still there once they are done, and the whole plan one tap away.
export function PlanToday(props: ThirtyDayPlanProps) {
  const { days, stats } = props;
  const { getTicks, isDayDone, doneCount, current, finishedToday, toggleSpeakDone } = usePlanTicks(props);
  const shown = finishedToday ?? current;
  const isPlanDone = isDayDone(current);
  const title = finishedToday ? `Day ${shown.day} done` : isPlanDone ? "All 30 days done" : `Day ${shown.day}`;
  return (
    <section aria-labelledby="plan-today-title" className="card animate-fade-up p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">30-day plan</p>
          <h2 id="plan-today-title" className="mt-0.5 text-xl font-extrabold text-ink">
            {title}
          </h2>
        </div>
        <Link href="/course/30-days" className="shrink-0 rounded-full bg-cream px-3 py-1.5 text-sm font-bold text-ink hover:bg-line">
          All days
        </Link>
      </div>
      <div className="mt-3">
        <ProgressBar value={doneCount} max={days.length} label={`${doneCount} of ${days.length} days done`} />
      </div>
      {isPlanDone ? (
        <PlanFinished stats={stats} />
      ) : (
        <ul className="mt-2">
          <DayTasks day={shown} ticks={getTicks(shown)} onToggleSpeak={() => void toggleSpeakDone(shown.day)} />
        </ul>
      )}
      {finishedToday && (
        <p className="mt-2 px-2 text-sm text-muted">Nice work today. Day {current.day} is up tomorrow. To go on now, open it in All days.</p>
      )}
    </section>
  );
}

const NEXT_STEPS: { skill: string; icon: IconName; kind: string; title: string; href: string }[] = [
  { skill: "sk-listen", icon: "headphones", kind: "Course", title: "Go on with one video a day", href: "/course" },
  { skill: "sk-speak", icon: "mic", kind: "Speaking", title: "Talk with Emma about something new", href: "/speak" },
  { skill: "sk-words", icon: "news", kind: "Daily read", title: "Read the next article", href: "/read" },
];

// The end of the plan: what the learner has built up in the app so far and where to go next.
function PlanFinished({ stats }: { stats: PlanStats | null }) {
  return (
    <div className="mt-4">
      <p className="text-ink">You finished the whole plan: 30 videos, 30 speaking tasks and 30 articles.</p>
      {stats && (
        <dl className="mt-3 grid gap-2 sm:grid-cols-3">
          <StatTile label="Studied so far" value={formatHours(stats.totalMinutes)} />
          <StatTile label="Study days" value={stats.activeDays} />
          <StatTile label="Words saved" value={stats.wordsSaved} />
        </dl>
      )}
      <h3 className="mt-4 font-extrabold text-ink">What to do next</h3>
      <ul className="mt-1">
        {NEXT_STEPS.map((step) => (
          <TaskRow key={step.href} {...step} isDone={false} />
        ))}
      </ul>
    </div>
  );
}

interface DayCardProps {
  day: PlanDay;
  ticks: { watch: boolean; speak: boolean; read: boolean };
  isDone: boolean;
  isCurrent: boolean;
  // Today's day is already done, so the current one is tomorrow's.
  isForTomorrow: boolean;
  onToggleSpeak: () => void;
}

function DayCard({ day, ticks, isDone, isCurrent, isForTomorrow, onToggleSpeak }: DayCardProps) {
  return (
    <li className={`rounded-2xl p-3 ${isCurrent ? "bg-brand-soft/60 ring-1 ring-brand/30" : ""}`}>
      <p className="mb-1 flex items-center gap-2 px-1 font-extrabold text-ink">
        Day {day.day}
        {isDone && (
          <span className="sk-review text-sk">
            <Icon name="check" className="size-4" />
            <span className="sr-only">, done</span>
          </span>
        )}
        {isCurrent && !isDone && (
          <span className="rounded-full bg-highlight px-2 py-0.5 text-xs font-bold text-highlight-ink">{isForTomorrow ? "Tomorrow" : "Today"}</span>
        )}
      </p>
      <ul>
        <DayTasks day={day} ticks={ticks} onToggleSpeak={onToggleSpeak} />
      </ul>
    </li>
  );
}

interface DayTasksProps {
  day: PlanDay;
  ticks: { watch: boolean; speak: boolean; read: boolean };
  onToggleSpeak: () => void;
}

function DayTasks({ day, ticks, onToggleSpeak }: DayTasksProps) {
  return (
    <>
      {day.watch ? (
        <TaskRow skill="sk-listen" icon="headphones" kind="Watch and shadow" title={day.watch.title} href={day.watch.href} isDone={ticks.watch} />
      ) : (
        <li className="flex items-center gap-3 p-2 text-sm text-muted">
          <Icon name="headphones" className="size-5 shrink-0" />
          This video is coming soon.
        </li>
      )}
      <TaskRow
        skill="sk-speak"
        icon="mic"
        kind={day.speak.kind}
        title={day.speak.title}
        href={day.speak.href}
        isDone={ticks.speak}
        onToggle={onToggleSpeak}
      />
      <TaskRow skill="sk-words" icon="news" kind="Daily read" title={day.read.title} href={day.read.href} isDone={ticks.read} />
    </>
  );
}

interface TaskRowProps {
  skill: string;
  icon: IconName;
  kind: string;
  title: string;
  href: string;
  isDone: boolean;
  // Only speaking can also be ticked by hand.
  onToggle?: () => void;
}

function TaskRow({ skill, icon, kind, title, href, isDone, onToggle }: TaskRowProps) {
  return (
    <li className="flex items-center gap-2">
      <Link href={href} className="pressable flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 hover:bg-cream active:bg-cream">
        <span className={`${skill} grid size-9 shrink-0 place-items-center rounded-xl bg-sk-soft text-sk`}>
          <Icon name={icon} className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-wide text-muted">{kind}</span>
          <span className="block truncate font-semibold text-ink">{title}</span>
        </span>
        {!onToggle && isDone && (
          <span className="sk-review shrink-0 text-sk">
            <Icon name="check" className="size-5" />
            <span className="sr-only">Done</span>
          </span>
        )}
      </Link>
      {onToggle && (
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={isDone}
          className={`pressable shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${isDone ? "sk-review bg-sk text-white dark:text-black" : "bg-cream text-ink"}`}
        >
          {isDone ? "Done" : "Mark done"}
        </button>
      )}
    </li>
  );
}
