"use client";

import Link from "next/link";
import { useState } from "react";
import { BottomSheet } from "@/components/BottomSheet";
import { Icon } from "@/components/Icon";
import type { CourseDayDoneState } from "@/hooks/useCourseDayDone";
import type { ShadowLine } from "@/lib/video-study";

const DAYS_PER_GROUP = 10;

export interface CourseDaySummary {
  day: number;
  title: string;
  topic: string;
  href: string;
  isDone: boolean;
}

export interface CourseDayInfo {
  day: number;
  courseId: string;
  progressDay: number;
  videoId: string;
  // null when signed out: nothing is saved.
  isDone: boolean | null;
  nextHref: string | null;
  previousHref: string | null;
  // Every day of the course, to jump to another one without leaving the lesson.
  days: CourseDaySummary[];
  // What to shadow after watching; empty when the video has no transcript to pick from.
  shadowLines: ShadowLine[];
  // Where the day goes on once the video is done: in the 30-day plan its read, otherwise back to the course.
  continueHref: string;
  isInPlan: boolean;
}

interface CourseDayDoneProps {
  info: CourseDayInfo;
  done: CourseDayDoneState;
  // Opens the day's shadowing, which finishes the video. Without it the video is marked done here.
  onShadow?: () => void;
}

// The course line under a lesson's title: the day (tap to pick another, or step to the one before or after),
// its shadowing or "Mark done", then the day's read in the 30-day plan, or the next video.
export function CourseDayDone({ info, done, onShadow }: CourseDayDoneProps) {
  const { isDone, isPending, markDone } = done;
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const nextHref = info.isInPlan ? info.continueHref : info.nextHref;
  const next = nextHref && (
    <Link href={nextHref} className="inline-flex items-center font-bold text-brand">
      {info.isInPlan ? "Daily read" : "Next video"}
      <Icon name="chevronRight" className="size-4" />
    </Link>
  );
  // Phones have no room for the arrows beside the day; the day picker has them there.
  const stepClass = "hidden sm:grid size-6 shrink-0 place-items-center rounded-full text-muted hover:bg-surface hover:text-ink";
  return (
    <>
      <p className="flex min-w-0 items-center gap-2 truncate text-sm text-muted">
        <span className="flex shrink-0 items-center">
          {info.previousHref && (
            <Link href={info.previousHref} aria-label="Previous day" className={stepClass}>
              <Icon name="chevronLeft" className="size-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            aria-haspopup="dialog"
            aria-label={`Day ${info.day}, pick another day`}
            className="inline-flex items-center gap-0.5 rounded-full px-1 font-semibold text-ink hover:bg-surface"
          >
            Day {info.day}
            <Icon name="chevronDown" className="size-3.5 text-muted" />
          </button>
          {info.nextHref && (
            <Link href={info.nextHref} aria-label="Next day" className={stepClass}>
              <Icon name="chevronRight" className="size-4" />
            </Link>
          )}
        </span>
        <span aria-hidden="true">·</span>
        {isDone !== true && onShadow ? (
          <>
            <button
              type="button"
              onClick={onShadow}
              aria-label={`Shadow ${info.shadowLines.length} sentences`}
              className="inline-flex shrink-0 items-center gap-1 font-bold text-brand"
            >
              <Icon name="mic" className="hidden size-4 sm:block" />
              Shadow<span className="hidden sm:inline">{info.shadowLines.length} sentences</span>
            </button>
            {isDone === null && next}
          </>
        ) : isDone === null ? (
          next
        ) : isDone ? (
          <>
            <span className="sk-review inline-flex shrink-0 items-center gap-1 font-bold text-sk">
              <Icon name="check" className="size-4" />
              Done
            </span>
            {next}
          </>
        ) : (
          <button
            type="button"
            onClick={markDone}
            disabled={isPending}
            className="inline-flex shrink-0 items-center gap-1 font-bold text-brand disabled:opacity-60"
          >
            <Icon name="check" className="size-4" />
            {isPending ? "Saving..." : "Mark done"}
          </button>
        )}
      </p>
      {isPickerOpen && (
        <CourseDayPicker
          days={info.days}
          currentDay={info.day}
          previousHref={info.previousHref}
          nextHref={info.nextHref}
          isCurrentDone={isDone === true}
          isSignedIn={isDone !== null}
          onClose={() => setIsPickerOpen(false)}
        />
      )}
    </>
  );
}

interface CourseDayPickerProps {
  days: CourseDaySummary[];
  currentDay: number;
  previousHref: string | null;
  nextHref: string | null;
  isCurrentDone: boolean;
  isSignedIn: boolean;
  onClose: () => void;
}

// The course's days in groups of ten, the group with the open day unfolded.
function CourseDayPicker({ days, currentDay, previousHref, nextHref, isCurrentDone, isSignedIn, onClose }: CourseDayPickerProps) {
  const groups = Array.from({ length: Math.ceil(days.length / DAYS_PER_GROUP) }, (_, i) => days.slice(i * DAYS_PER_GROUP, (i + 1) * DAYS_PER_GROUP));
  const isDayDone = (item: CourseDaySummary) => (item.day === currentDay ? isCurrentDone : item.isDone);
  return (
    <BottomSheet title="Course days" onClose={onClose}>
      <div className="mb-3 grid grid-cols-2 gap-2">
        {previousHref ? (
          <Link href={previousHref} onClick={onClose} className="btn-3d gap-1 py-2.5 text-sm">
            <Icon name="chevronLeft" className="size-4" />
            Day {currentDay - 1}
          </Link>
        ) : (
          <span />
        )}
        {nextHref && (
          <Link href={nextHref} onClick={onClose} className="btn-3d gap-1 py-2.5 text-sm">
            Day {currentDay + 1}
            <Icon name="chevronRight" className="size-4" />
          </Link>
        )}
      </div>
      <div className="space-y-2">
        {groups.map((group) => {
          const first = group[0].day;
          const last = group[group.length - 1].day;
          return (
            <details key={first} open={currentDay >= first && currentDay <= last} className="group rounded-2xl border border-line">
              <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink">
                    Days {first}–{last}
                  </span>
                  <span className="block truncate text-xs text-muted">{[...new Set(group.map((item) => item.topic))].join(" · ")}</span>
                </span>
                {isSignedIn && (
                  <span className="sk-review shrink-0 text-xs font-semibold text-sk">
                    {group.filter(isDayDone).length}/{group.length}
                  </span>
                )}
                <Icon name="chevronDown" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ol className="px-1.5 pb-2">
                {group.map((item) => {
                  const isCurrent = item.day === currentDay;
                  const isDone = isDayDone(item);
                  return (
                    <li key={item.day}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-xl p-2 hover:bg-cream ${isCurrent ? "bg-brand-soft/60 ring-1 ring-brand/30" : ""}`}
                      >
                        <span
                          className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
                            isDone ? "sk-review bg-sk text-white dark:text-black" : isCurrent ? "bg-brand text-on-brand" : "bg-brand-soft text-brand"
                          }`}
                        >
                          {isDone ? <Icon name="check" className="size-4" /> : item.day}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
                          {isDone && <span className="sr-only">Day {item.day}, done: </span>}
                          {item.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </details>
          );
        })}
      </div>
    </BottomSheet>
  );
}
