"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { PlanWords } from "@/components/course/PlanWords";
import { ProgressBar } from "@/components/Progress";
import type { SpeakTask } from "@/data/course-30-days";
import type { PlanWord } from "@/data/plan-talks";
import { getThumbnailUrl } from "@/lib/media";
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
import type { LineNarration } from "@/lib/story-audio";

export interface PlanDay {
  day: number;
  watch: { videoId: string; title: string; href: string; isDone: boolean } | null;
  speak: SpeakTask;
  read: { id: string; title: string; href: string };
  // To use in the day's talk with Emma.
  words: PlanWord[];
  wordsNarration: LineNarration | null;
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

interface Ticks {
  watch: boolean;
  speak: boolean;
  read: boolean;
}

const countTicks = (ticks: Ticks) => Object.values(ticks).filter(Boolean).length;
const TASKS_PER_DAY = 3;

// The plan page: one day at a time, today's first, beside a map of all 30 to pick another from.
export function ThirtyDayPlan(props: ThirtyDayPlanProps) {
  const { days, stats } = props;
  const { isSignedIn, getTicks, isDayDone, doneCount, current, finishedToday, toggleSpeakDone } = usePlanTicks(props);
  // The day picked on the map; null follows the plan.
  const [picked, setPicked] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isPlanDone = isDayDone(current);
  const planned = finishedToday ?? current;
  const shown = days.find((day) => day.day === picked) ?? planned;
  const isSummaryShown = isPlanDone && picked === null;

  const pick = (day: number | null) => {
    setPicked(day);
    // On phones the map is below the day, which can be out of sight.
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
  };

  const getStatus = (day: PlanDay) => {
    if (isDayDone(day)) return day === finishedToday ? "Done today" : "Done";
    if (day === current) return finishedToday ? "Tomorrow" : "Today";
    return null;
  };

  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-8">
      <div ref={panelRef} className="min-w-0 scroll-mt-4">
        {isSummaryShown ? (
          <section aria-labelledby="plan-done-title" className="card animate-fade-up p-4 sm:p-6">
            <h2 id="plan-done-title" className="text-2xl font-extrabold text-ink">
              All 30 days done
            </h2>
            <PlanFinished stats={stats} />
          </section>
        ) : (
          <DayPanel
            key={shown.day}
            titleId="plan-day-title"
            eyebrow={getStatus(shown) ?? "Coming up"}
            title={`Day ${shown.day}`}
            day={shown}
            ticks={getTicks(shown)}
            onToggleSpeak={() => void toggleSpeakDone(shown.day)}
            action={
              picked !== null &&
              (isPlanDone || shown !== planned) && (
                <button
                  type="button"
                  onClick={() => pick(null)}
                  className="shrink-0 rounded-full bg-cream px-3 py-1.5 text-sm font-bold text-ink hover:bg-line"
                >
                  {isPlanDone ? "Summary" : `Back to day ${planned.day}`}
                </button>
              )
            }
            note={shown === finishedToday && `Nice work! Day ${current.day} is up tomorrow. To go on now, pick it on the map.`}
          />
        )}
      </div>

      <section aria-labelledby="plan-map-title" className="card sk-review p-4 sm:p-5 lg:sticky lg:top-6">
        <h2 id="plan-map-title" className="mb-3 text-lg font-extrabold text-ink">
          Your 30 days
        </h2>
        <ProgressBar value={doneCount} max={days.length} label={`${doneCount} of ${days.length} days done`} />
        <ol className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-10 lg:grid-cols-6">
          {days.map((day) => (
            <li key={day.day} className="grid place-items-center">
              <DayDot
                day={day.day}
                tickCount={countTicks(getTicks(day))}
                status={getStatus(day)}
                isCurrent={day === current && !isPlanDone}
                isSelected={!isSummaryShown && day === shown}
                onPick={() => pick(day.day)}
              />
            </li>
          ))}
        </ol>
        {!isSignedIn && <p className="mt-4 text-sm text-muted">Sign in to tick off the videos you watch and keep your ticks on every device.</p>}
      </section>
    </div>
  );
}

interface DayDotProps {
  day: number;
  tickCount: number;
  status: string | null;
  isCurrent: boolean;
  isSelected: boolean;
  onPick: () => void;
}

const RING_RADIUS = 20;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

// A day on the map: a tick when done, else its number in a ring that fills with each finished task.
function DayDot({ day, tickCount, status, isCurrent, isSelected, onPick }: DayDotProps) {
  const isDone = tickCount === TASKS_PER_DAY;
  const progress = isDone ? null : tickCount > 0 ? `${tickCount} of ${TASKS_PER_DAY} done` : "not started";
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={[`Day ${day}`, status?.toLowerCase(), progress].filter(Boolean).join(", ")}
      aria-pressed={isSelected}
      className={`pressable relative grid size-11 place-items-center rounded-full text-sm font-bold outline-offset-2 ${isSelected ? "outline-2 outline-ink" : ""} ${
        isDone ? "bg-sk text-white dark:text-black" : isCurrent ? "text-on-brand" : "text-muted hover:text-ink"
      }`}
    >
      {isDone ? (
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

// The plan's day on Home: today's three tasks, still there once they are done, and the whole plan one tap away.
export function PlanToday(props: ThirtyDayPlanProps) {
  const { days, stats } = props;
  const { getTicks, isDayDone, doneCount, current, finishedToday, toggleSpeakDone } = usePlanTicks(props);
  const shown = finishedToday ?? current;
  const eyebrow = `30-day plan · ${doneCount} of ${days.length} done`;
  const allDays = (
    <Link href="/course/30-days" className="shrink-0 rounded-full bg-cream px-3 py-1.5 text-sm font-bold text-ink hover:bg-line">
      All days
    </Link>
  );
  if (isDayDone(current)) {
    return (
      <section aria-labelledby="plan-today-title" className="card animate-fade-up p-4 sm:p-5">
        <PanelHeading titleId="plan-today-title" eyebrow={eyebrow} title="All 30 days done" action={allDays} />
        <PlanFinished stats={stats} />
      </section>
    );
  }
  return (
    <DayPanel
      titleId="plan-today-title"
      eyebrow={eyebrow}
      title={finishedToday ? `Day ${shown.day} done` : `Day ${shown.day}`}
      day={shown}
      ticks={getTicks(shown)}
      onToggleSpeak={() => void toggleSpeakDone(shown.day)}
      action={allDays}
      note={finishedToday && `Nice work today. Day ${current.day} is up tomorrow. To go on now, open it in All days.`}
    />
  );
}

interface PanelHeadingProps {
  titleId: string;
  eyebrow: string;
  title: string;
  action?: ReactNode;
}

function PanelHeading({ titleId, eyebrow, title, action }: PanelHeadingProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wide text-accent">{eyebrow}</p>
        <h2 id={titleId} className="mt-0.5 text-2xl font-extrabold leading-tight text-ink">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

interface DayPanelProps extends PanelHeadingProps {
  day: PlanDay;
  ticks: Ticks;
  onToggleSpeak: () => void;
  // Shown instead of the button once the day is done.
  note?: string | false;
}

// One day of the plan: its video's picture, one button for the next task and the three tasks in order.
function DayPanel({ titleId, eyebrow, title, action, day, ticks, onToggleSpeak, note }: DayPanelProps) {
  const next =
    day.watch && !ticks.watch
      ? { label: "Start watching", icon: "play" as const, href: day.watch.href }
      : !ticks.read
        ? { label: "Start reading", icon: "news" as const, href: day.read.href }
        : !ticks.speak
          ? { label: "Start talking", icon: "mic" as const, href: day.speak.href }
          : null;
  return (
    <section aria-labelledby={titleId} className="card animate-fade-up overflow-hidden">
      <div className="sm:flex sm:gap-5 sm:p-5 sm:pb-0">
        {day.watch && (
          <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black sm:w-64 sm:self-start sm:rounded-2xl">
            <Image
              src={getThumbnailUrl(day.watch.videoId)}
              alt=""
              fill
              loading="eager"
              sizes="(min-width: 640px) 256px, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 pb-0 sm:p-0">
          <PanelHeading titleId={titleId} eyebrow={eyebrow} title={title} action={action} />
          {next ? (
            <Link href={next.href} className="btn-3d btn-brand min-h-12 w-full px-6 sm:mt-auto sm:w-auto sm:self-start">
              <Icon name={next.icon} className="size-5" />
              {next.label}
            </Link>
          ) : (
            note && (
              <p role="status" className="text-ink">
                {note}
              </p>
            )
          )}
        </div>
      </div>
      <ol className="p-2 pt-3 sm:px-3 sm:pb-3">
        {day.watch ? (
          <TaskRow step={1} skill="sk-listen" kind="Watch and shadow" title={day.watch.title} href={day.watch.href} isDone={ticks.watch} />
        ) : (
          <li className="flex items-center gap-3 p-2 text-sm text-muted">
            <Icon name="headphones" className="size-5 shrink-0" />
            This video is coming soon.
          </li>
        )}
        <TaskRow step={2} skill="sk-words" kind="Daily read" title={day.read.title} href={day.read.href} isDone={ticks.read} />
        <TaskRow
          step={3}
          skill="sk-speak"
          kind={day.speak.kind}
          title={day.speak.title}
          href={day.speak.href}
          isDone={ticks.speak}
          onToggle={onToggleSpeak}
        />
      </ol>
      <div className="border-t border-line p-4 sm:px-5">
        <PlanWords words={day.words} narration={day.wordsNarration} titleId={`${titleId}-words`} />
      </div>
    </section>
  );
}

interface TaskRowProps {
  step: number;
  skill: string;
  kind: string;
  title: string;
  href: string;
  isDone: boolean;
  // Only speaking can also be ticked by hand.
  onToggle?: () => void;
}

function TaskRow({ step, skill, kind, title, href, isDone, onToggle }: TaskRowProps) {
  const check = (
    <span
      className={`sk-review grid size-7 place-items-center rounded-full ${isDone ? "bg-sk text-white dark:text-black" : "border-2 border-muted"}`}
    >
      {isDone && <Icon name="check" className="size-4" />}
    </span>
  );
  return (
    <li className="flex items-center">
      <Link href={href} className="pressable flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 hover:bg-cream active:bg-cream">
        <span className={`${skill} grid size-10 shrink-0 place-items-center rounded-xl bg-sk-soft text-lg font-extrabold text-sk`} aria-hidden>
          {step}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-wide text-muted">{kind}</span>
          <span className={`block font-semibold leading-snug ${isDone ? "text-muted" : "text-ink"}`}>{title}</span>
        </span>
        {!onToggle && isDone && (
          <span className="shrink-0">
            {check}
            <span className="sr-only">Done</span>
          </span>
        )}
      </Link>
      {onToggle && (
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={isDone}
          aria-label={isDone ? "Done" : "Mark done"}
          title={isDone ? "Done" : "Mark done"}
          className="pressable grid size-11 shrink-0 place-items-center rounded-full"
        >
          {check}
        </button>
      )}
    </li>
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
        <dl className="mt-3 grid grid-cols-3 gap-2">
          {[
            { label: "Studied so far", value: stats.totalMinutes < 60 ? `${stats.totalMinutes} min` : `${Math.floor(stats.totalMinutes / 60)} h` },
            { label: "Study days", value: stats.activeDays },
            { label: "Words saved", value: stats.wordsSaved },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-2xl bg-cream px-3 py-2.5">
              <dt className="text-xs font-semibold text-muted">{label}</dt>
              <dd className="text-xl font-extrabold leading-tight text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <h3 className="mt-4 font-extrabold text-ink">What to do next</h3>
      <ul className="-mx-2 mt-1">
        {NEXT_STEPS.map((step) => (
          <li key={step.href}>
            <Link href={step.href} className="pressable flex items-center gap-3 rounded-xl p-2 hover:bg-cream active:bg-cream">
              <span className={`${step.skill} grid size-9 shrink-0 place-items-center rounded-xl bg-sk-soft text-sk`}>
                <Icon name={step.icon} className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold uppercase tracking-wide text-muted">{step.kind}</span>
                <span className="block font-semibold text-ink">{step.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
