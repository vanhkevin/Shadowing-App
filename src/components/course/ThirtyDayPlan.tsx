"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { setCourseBlockDone } from "@/app/actions";
import { Icon, type IconName } from "@/components/Icon";
import { ProgressBar } from "@/components/Progress";
import { PLAN_COURSE_ID, PLAN_GROUP_SIZE, PLAN_SPEAK_BLOCK, type SpeakTask } from "@/data/course-30-days";
import { useReadsDone } from "@/lib/read-progress";

export interface PlanDay {
  day: number;
  watch: { title: string; href: string; isDone: boolean } | null;
  speak: SpeakTask;
  read: { id: string; title: string; href: string };
}

interface ThirtyDayPlanProps {
  days: PlanDay[];
  // The reads saved to the account; null when signed out.
  accountReadsDone: string[] | null;
  // The days whose speaking task is ticked on the account; null when signed out.
  accountSpeakDone: number[] | null;
}

// Speaking has no "done" of its own, so the plan keeps its own ticks: on the account when signed in, otherwise on
// this device. Ticks made while signed out move to the account at the next signed-in visit.
const SPEAK_KEY = "plan-30-speak-done";
const SPEAK_EVENT = "plan-30-speak-change";
const NONE: readonly number[] = [];
let cachedRaw: string | null = null;
let cachedDays: readonly number[] = NONE;

function readSpeakDone(): readonly number[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(SPEAK_KEY);
  } catch {
    return NONE;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const days: unknown = JSON.parse(raw ?? "[]");
      cachedDays = Array.isArray(days) ? days.filter((day): day is number => typeof day === "number") : NONE;
    } catch {
      cachedDays = NONE;
    }
  }
  return cachedDays;
}

function subscribeSpeakDone(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(SPEAK_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(SPEAK_EVENT, onChange);
  };
}

function writeSpeakDone(days: readonly number[]): void {
  try {
    localStorage.setItem(SPEAK_KEY, JSON.stringify(days));
    window.dispatchEvent(new Event(SPEAK_EVENT));
  } catch {
    // Private mode: nothing is remembered on this device.
  }
}

// Account ticks made in this tab. Going back to a page can show it with the server data it had before, so every
// plan view applies these on top of what the server sent.
const NO_OVERRIDES: ReadonlyMap<number, boolean> = new Map();
let accountOverrides = NO_OVERRIDES;
const getAccountOverrides = () => accountOverrides;

function setAccountOverride(days: readonly number[], isDone: boolean): void {
  const next = new Map(accountOverrides);
  for (const day of days) next.set(day, isDone);
  accountOverrides = next;
  window.dispatchEvent(new Event(SPEAK_EVENT));
}

function applyOverrides(days: readonly number[], overrides: ReadonlyMap<number, boolean>): readonly number[] {
  if (overrides.size === 0) return days;
  const done = new Set(days);
  for (const [day, isDone] of overrides) {
    if (isDone) done.add(day);
    else done.delete(day);
  }
  return [...done];
}

const saveSpeakDone = async (day: number, isDone: boolean) =>
  (await setCourseBlockDone({ courseId: PLAN_COURSE_ID, day, blockId: PLAN_SPEAK_BLOCK, isDone })).ok;

function usePlanTicks({ days, accountReadsDone, accountSpeakDone }: ThirtyDayPlanProps) {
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
  const current = days.find((day) => !isDayDone(day)) ?? days[days.length - 1];
  return { isSignedIn, getTicks, isDayDone, doneCount, current, toggleSpeakDone };
}

export function ThirtyDayPlan(props: ThirtyDayPlanProps) {
  const { days } = props;
  const { isSignedIn, getTicks, isDayDone, doneCount, current, toggleSpeakDone } = usePlanTicks(props);
  const groups = Array.from({ length: Math.ceil(days.length / PLAN_GROUP_SIZE) }, (_, i) =>
    days.slice(i * PLAN_GROUP_SIZE, (i + 1) * PLAN_GROUP_SIZE),
  );

  return (
    <>
      <section className="card sk-listen mt-6 p-4 sm:p-5">
        <ProgressBar value={doneCount} max={days.length} label={`${doneCount} of ${days.length} days done`} />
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

// The plan's current day on Home: its three tasks first, the whole plan one tap away.
export function PlanToday(props: ThirtyDayPlanProps) {
  const { days } = props;
  const { getTicks, isDayDone, doneCount, current, toggleSpeakDone } = usePlanTicks(props);
  const isDone = isDayDone(current);
  const ticks = getTicks(current);
  return (
    <section aria-labelledby="plan-today-title" className="card animate-fade-up p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">30-day plan</p>
          <h2 id="plan-today-title" className="mt-0.5 text-xl font-extrabold text-ink">
            {isDone ? "All 30 days done" : `Day ${current.day}`}
          </h2>
        </div>
        <Link href="/course/30-days" className="shrink-0 rounded-full bg-cream px-3 py-1.5 text-sm font-bold text-ink hover:bg-line">
          All days
        </Link>
      </div>
      <div className="mt-3">
        <ProgressBar value={doneCount} max={days.length} label={`${doneCount} of ${days.length} days done`} />
      </div>
      <ul className="mt-2">
        <DayTasks day={current} ticks={ticks} onToggleSpeak={() => void toggleSpeakDone(current.day)} />
      </ul>
    </section>
  );
}

interface DayCardProps {
  day: PlanDay;
  ticks: { watch: boolean; speak: boolean; read: boolean };
  isDone: boolean;
  isCurrent: boolean;
  onToggleSpeak: () => void;
}

function DayCard({ day, ticks, isDone, isCurrent, onToggleSpeak }: DayCardProps) {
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
        {isCurrent && !isDone && <span className="rounded-full bg-highlight px-2 py-0.5 text-xs font-bold text-highlight-ink">Today</span>}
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
  // Only speaking is ticked by hand.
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
