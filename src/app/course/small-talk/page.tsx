import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { CourseSkeleton } from "@/components/Skeleton";
import { SMALL_TALK_COURSE_ID, SMALL_TALK_DAYS, SMALL_TALK_PARTS } from "@/data/course-small-talk";
import { getCourseProgress } from "@/lib/user-data";

export const metadata: Metadata = { title: "Small talk course · Shadowing English" };

export default function SmallTalkCoursePage() {
  return (
    <AppShell active="/course">
      <main className="w-full max-w-3xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-8 md:px-10">
        <Breadcrumbs items={[{ label: "Course", href: "/course" }, { label: "Small talk" }]} />
        <p className="text-xs font-bold uppercase tracking-wide text-accent">A2-B1 · 10 days</p>
        <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">Small talk</h1>
        <p className="mt-2 text-muted">
          Easy chats with neighbours, colleagues and strangers. Each day: hear a conversation, learn the phrases that keep it going, shadow it, check what you
          heard, then make the same small talk with Emma, an AI. About 30 minutes a day.
        </p>
        <Suspense fallback={<CourseSkeleton />}>
          <DayList />
        </Suspense>
      </main>
    </AppShell>
  );
}

async function DayList() {
  const progress = await getCourseProgress(SMALL_TALK_COURSE_ID).catch(() => null);
  const isDone = (day: number) => SMALL_TALK_PARTS.every((part) => progress?.[day]?.includes(part));
  const doneCount = SMALL_TALK_DAYS.filter((day) => isDone(day.day)).length;
  return (
    <>
      {progress && (
        <p className="mt-6 text-sm font-semibold text-muted">
          {doneCount} of {SMALL_TALK_DAYS.length} days done
        </p>
      )}
      <ol className="card mt-4 p-2">
        {SMALL_TALK_DAYS.map((day) => {
          const done = isDone(day.day);
          const finished = progress?.[day.day]?.length ?? 0;
          return (
            <li key={day.day}>
              <Link href={`/course/small-talk/${day.day}`} className="pressable flex items-center gap-4 rounded-2xl p-2.5 hover:bg-cream active:bg-cream">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full font-extrabold ${done ? "bg-accent text-white" : "bg-brand-soft text-brand"}`}>
                  <span className="sr-only">Day </span>
                  {done ? "✓" : day.day}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-ink">{day.title}</span>
                  <span className="block truncate text-sm text-muted">{day.skill}</span>
                  {!done && finished > 0 && (
                    <span className="mt-0.5 block text-xs font-semibold text-accent">
                      {finished}/{SMALL_TALK_PARTS.length} parts done
                    </span>
                  )}
                </span>
                <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
