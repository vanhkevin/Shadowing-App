"use client";

import Link from "next/link";
import { BottomSheet } from "@/components/BottomSheet";
import { Icon } from "@/components/Icon";
import { StatTile } from "@/components/StatTile";

interface LessonFinishSheetProps {
  modeLabel: string;
  sentenceCount: number;
  // The next way to practise the same video, if there is one.
  nextMode: { label: string; onStart: () => void } | null;
  // In a course, after watching: the day's sentences to shadow come next.
  course?: { shadowCount: number; onShadow: () => void; onMarkDone: (() => void) | null };
  backHref: string;
  onClose: () => void;
}

// Shown at the end of a video in Watch, or after the last sentence in a practice mode.
export function LessonFinishSheet({ modeLabel, sentenceCount, nextMode, course, backHref, onClose }: LessonFinishSheetProps) {
  return (
    <BottomSheet title="Lesson complete" onClose={onClose}>
      <div className="sk-review text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-sk-soft text-sk">
          <Icon name="check" className="size-8" />
        </span>
        <p className="mt-3 text-2xl font-extrabold text-ink">Well done!</p>
        <p className="mt-1 text-muted">You reached the end of the video in {modeLabel}.</p>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-2">
        <StatTile label="Sentences" value={sentenceCount} />
        <StatTile label="Mode" value={modeLabel} />
      </dl>
      <div className="mt-5 space-y-2">
        {course && (
          <>
            <button type="button" onClick={course.onShadow} className="btn-3d btn-brand min-h-12 w-full px-5">
              <Icon name="mic" className="size-4" />
              Shadow {course.shadowCount} sentences
            </button>
            {course.onMarkDone && (
              <button type="button" onClick={course.onMarkDone} className="btn-3d min-h-12 w-full px-5">
                Mark done without shadowing
              </button>
            )}
          </>
        )}
        {!course && nextMode && (
          <button type="button" onClick={nextMode.onStart} className="btn-3d btn-brand min-h-12 w-full px-5">
            Now try {nextMode.label}
            <Icon name="chevronRight" className="size-4" />
          </button>
        )}
        <Link href={backHref} className={`btn-3d min-h-12 w-full px-5 ${course || nextMode ? "" : "btn-brand"}`}>
          {backHref === "/" ? "Back to Home" : "Back to the course"}
        </Link>
        {!course && (
          <button type="button" onClick={onClose} className="min-h-11 w-full text-sm font-semibold text-muted hover:text-ink">
            Stay on this video
          </button>
        )}
      </div>
    </BottomSheet>
  );
}
