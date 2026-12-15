"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { setCourseBlockDone } from "@/app/actions";
import { Icon } from "@/components/Icon";

export interface CourseDayInfo {
  day: number;
  courseId: string;
  progressDay: number;
  videoId: string;
  // null when signed out: nothing is saved.
  isDone: boolean | null;
  nextHref: string | null;
}

// The course line under a lesson's title: the day, "Mark done", then the next video.
export function CourseDayDone({ info }: { info: CourseDayInfo }) {
  const [isDone, setIsDone] = useState(info.isDone);
  const [isPending, startTransition] = useTransition();
  const handleDone = () =>
    startTransition(async () => {
      const result = await setCourseBlockDone({ courseId: info.courseId, day: info.progressDay, blockId: info.videoId, isDone: true });
      if (result.ok) setIsDone(true);
    });
  const next = info.nextHref && (
    <Link href={info.nextHref} className="inline-flex items-center font-bold text-brand">
      Next video
      <Icon name="chevronRight" className="size-4" />
    </Link>
  );
  return (
    <p className="flex min-w-0 items-center gap-2 truncate text-sm text-muted">
      <span className="shrink-0 font-semibold">Day {info.day}</span>
      <span aria-hidden="true">·</span>
      {isDone === null ? (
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
          onClick={handleDone}
          disabled={isPending}
          className="inline-flex shrink-0 items-center gap-1 font-bold text-brand disabled:opacity-60"
        >
          <Icon name="check" className="size-4" />
          {isPending ? "Saving..." : "Mark done"}
        </button>
      )}
    </p>
  );
}
