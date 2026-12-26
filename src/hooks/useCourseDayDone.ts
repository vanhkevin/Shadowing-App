"use client";

import { useState, useTransition } from "react";
import { setCourseBlockDone } from "@/app/actions";
import type { CourseDayInfo } from "@/components/course/CourseDayDone";

export interface CourseDayDoneState {
  // null when signed out or not in a course: nothing is saved.
  isDone: boolean | null;
  isPending: boolean;
  markDone: () => void;
}

// Whether the course video on screen is done, shared by the lesson's header, its finish sheet and its shadowing.
export function useCourseDayDone(info: CourseDayInfo | null): CourseDayDoneState {
  const [isDone, setIsDone] = useState(info?.isDone ?? null);
  const [isPending, startTransition] = useTransition();
  const markDone = () => {
    if (!info || isDone !== false) return;
    startTransition(async () => {
      const result = await setCourseBlockDone({ courseId: info.courseId, day: info.progressDay, blockId: info.videoId, isDone: true }).catch(
        () => null,
      );
      if (result?.ok) setIsDone(true);
    });
  };
  return { isDone, isPending, markDone };
}
