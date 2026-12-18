import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CourseSkeleton } from "@/components/Skeleton";
import { ThirtyDayPlan, type PlanDay } from "@/components/course/ThirtyDayPlan";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { PLAN_DAYS, SPEAK_TASKS } from "@/data/course-30-days";
import { READS, getReadHref } from "@/data/reads";
import { getSelectedCollection } from "@/lib/collection";
import { getCoursePlan, getLessonHref, getPlanProgress } from "@/lib/course-plan";
import { getReadsDone } from "@/lib/user-data";

export const metadata: Metadata = { title: "30-day plan · Shadowing English" };

export default function ThirtyDayPlanPage() {
  return (
    <AppShell active="/course">
      <main className="w-full max-w-3xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-8 md:px-10">
        <Breadcrumbs items={[{ label: "Course", href: "/course" }, { label: "30-day plan" }]} />
        <p className="text-xs font-bold uppercase tracking-wide text-accent">3 skills · 30 days</p>
        <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">30-day plan</h1>
        <p className="mt-2 text-muted">
          Three short tasks a day: watch and shadow one video, speak for a few minutes, then read one article. A day is done when all three are
          ticked. About 30 to 40 minutes a day.
        </p>
        <Suspense fallback={<CourseSkeleton />}>
          <PlanWithProgress />
        </Suspense>
      </main>
    </AppShell>
  );
}

async function PlanWithProgress() {
  const collection = (await getSelectedCollection().catch(() => null)) ?? DEFAULT_COLLECTION;
  const plan = await getCoursePlan(collection);
  const [videosDone, accountReadsDone] = await Promise.all([getPlanProgress(plan), getReadsDone().catch(() => null)]);
  const days: PlanDay[] = Array.from({ length: PLAN_DAYS }, (_, i) => {
    const lesson = plan.lessons[i];
    const read = READS[i];
    return {
      day: i + 1,
      watch: lesson ? { title: lesson.title, href: getLessonHref(lesson), isDone: videosDone?.has(lesson.videoId) ?? false } : null,
      speak: SPEAK_TASKS[i],
      read: { id: read.id, title: read.title, href: getReadHref(read.id) },
    };
  });
  return <ThirtyDayPlan days={days} accountReadsDone={accountReadsDone} isSignedIn={videosDone !== null} />;
}
