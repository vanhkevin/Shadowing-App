"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { ProgressBar } from "@/components/Progress";
import { PLAN_GROUP_SIZE, type SpeakTask } from "@/data/course-30-days";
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
  isSignedIn: boolean;
}

// Speaking has no "done" of its own, so the plan keeps its own ticks on this device.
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

function toggleSpeakDone(day: number): void {
  const done = readSpeakDone();
  const next = done.includes(day) ? done.filter((d) => d !== day) : [...done, day];
  try {
    localStorage.setItem(SPEAK_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(SPEAK_EVENT));
  } catch {
    // Private mode: nothing is remembered on this device.
  }
}

export function ThirtyDayPlan({ days, accountReadsDone, isSignedIn }: ThirtyDayPlanProps) {
  const readsDone = useReadsDone(accountReadsDone);
  const speakDone = useSyncExternalStore(subscribeSpeakDone, readSpeakDone, () => NONE);

  const getTicks = (day: PlanDay) => ({
    watch: day.watch?.isDone ?? false,
    speak: speakDone.includes(day.day),
    read: readsDone.has(day.read.id),
  });
  const isDayDone = (day: PlanDay) => Object.values(getTicks(day)).every(Boolean);
  const doneCount = days.filter(isDayDone).length;
  const current = days.find((day) => !isDayDone(day)) ?? days[days.length - 1];
  const groups = Array.from({ length: Math.ceil(days.length / PLAN_GROUP_SIZE) }, (_, i) =>
    days.slice(i * PLAN_GROUP_SIZE, (i + 1) * PLAN_GROUP_SIZE),
  );

  return (
    <>
      <section className="card sk-listen mt-6 p-4 sm:p-5">
        <ProgressBar value={doneCount} max={days.length} label={`${doneCount} of ${days.length} days done`} />
        {!isSignedIn && <p className="mt-2 text-sm text-muted">Sign in to tick off the videos you watch.</p>}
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
                  <DayCard key={day.day} day={day} ticks={getTicks(day)} isDone={isDayDone(day)} isCurrent={day.day === current.day} />
                ))}
              </ol>
            </details>
          );
        })}
      </div>
    </>
  );
}

interface DayCardProps {
  day: PlanDay;
  ticks: { watch: boolean; speak: boolean; read: boolean };
  isDone: boolean;
  isCurrent: boolean;
}

function DayCard({ day, ticks, isDone, isCurrent }: DayCardProps) {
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
          onToggle={() => toggleSpeakDone(day.day)}
        />
        <TaskRow skill="sk-words" icon="news" kind="Daily read" title={day.read.title} href={day.read.href} isDone={ticks.read} />
      </ul>
    </li>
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
