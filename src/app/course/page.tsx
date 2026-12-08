import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Icon } from "@/components/Icon";
import { CollectionSwitcher } from "@/components/CollectionSwitcher";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { CourseHero } from "@/components/CourseHero";
import { PageHeader, PageMain } from "@/components/Page";
import { CourseSkeleton } from "@/components/Skeleton";
import { CourseSettings } from "@/components/course/CourseSettings";
import { CourseGuide } from "@/components/course/CourseGuide";
import { CoursePlanSwitch } from "@/components/course/CoursePlanSwitch";
import { hasGentlePlan, TEST_SKIPPED_BLOCK } from "@/data/courses";
import { dayInWeek, weekOf } from "@/data/course-weeks";
import { getCollectionCounts } from "@/lib/catalog";
import { getSelectedCollection } from "@/lib/collection";
import { getCourseMode } from "@/lib/course-mode";
import { getCoursePlan, getCurrentDay, getDayBlocks, getPlanProgress, isPlanDayComplete, type CoursePlan } from "@/lib/course-plan";
import { buildDaySchedule } from "@/lib/course-schedule";

export default function CoursePage() {
  return (
    <AppShell active="/course">
      <PageMain>
        <Suspense
          fallback={
            <>
              <PageHeader title="Course" isTab />
              <CourseSkeleton />
            </>
          }
        >
          <CourseWithProgress />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function CourseWithProgress() {
  const [selected, mode] = await Promise.all([getSelectedCollection().catch(() => null), getCourseMode()]);
  const collection = selected ?? DEFAULT_COLLECTION;
  const plan = await getCoursePlan(collection, mode);
  const { course } = plan;
  const [counts, progress] = await Promise.all([getCollectionCounts(), getPlanProgress(plan)]);
  return (
    <>
      <PageHeader
        title="Course"
        isTab
        actions={
          <>
            <CourseSettings>
              <p className="text-sm text-muted">{course.description}</p>
              <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-muted">Videos</p>
              <CollectionSwitcher current={collection} counts={counts} />
              <p className="mt-2 text-sm text-muted">Videos come from this collection. Each collection keeps its own progress.</p>
              <p className="-mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-muted">Plan</p>
              {hasGentlePlan(collection) ? (
                <CoursePlanSwitch current={mode} />
              ) : (
                <p className="mt-4 text-sm text-muted">
                  This course is for B1 learners at natural speed. Starting from A1 or A2?{" "}
                  <Link href="/course/level-check" className="font-semibold text-brand">
                    Take the 2-minute level check
                  </Link>{" "}
                  to switch to the Gentle plan with slower videos.
                </p>
              )}
            </CourseSettings>
            <CourseGuide
              planTitle={course.title}
              scheduleTitle="This is day 2 of your plan; day 1 has no review."
              schedule={buildDaySchedule(getDayBlocks(plan, plan.days[1]))}
            />
          </>
        }
      />
      <p className="mb-3 text-sm font-semibold text-muted">
        {course.title} · {course.level}
      </p>
      <CourseHero plan={plan} progress={progress} />
      <Link href="/course/small-talk" className="card pressable mt-4 flex items-center gap-4 p-4">
        <span className="tile size-11 shrink-0">
          <Icon name="chat" className="size-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold text-ink">Small talk course</span>
          <span className="block text-sm text-muted">10 days of everyday chats: listen, shadow, then talk with Emma.</span>
        </span>
        <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
      </Link>
      <WeekList plan={plan} progress={progress} />
    </>
  );
}

interface WeekListProps {
  plan: CoursePlan;
  progress: Record<number, string[]> | null;
}

// Every week of the course; the one the learner is in starts open.
function WeekList({ plan, progress }: WeekListProps) {
  const isComplete = (dayNumber: number) => {
    const day = plan.days.find((d) => d.day === dayNumber);
    return day ? isPlanDayComplete(plan, day, progress) : false;
  };
  const currentWeek = weekOf(getCurrentDay(plan, progress).day);
  const weeks = Array.from({ length: plan.weekCount }, (_, i) => plan.days.filter((d) => weekOf(d.day) === i + 1));
  const completedDays = plan.days.filter((d) => isComplete(d.day)).length;

  return (
    <>
      {progress && (
        <p className="mt-6 text-sm font-semibold text-muted">
          {completedDays} {completedDays === 1 ? "day" : "days"} done · you are in week {currentWeek} of {plan.weekCount}
        </p>
      )}
      <div className="mt-4 space-y-3">
        {weeks.map((days, i) => {
          const week = i + 1;
          const doneInWeek = days.filter((d) => isComplete(d.day)).length;
          return (
            <details key={week} open={week === currentWeek} className="group card">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink">Week {week}</span>
                  <span className="block truncate text-sm text-muted">{[...new Set(days.filter((d) => (d.kind ?? "study") === "study").map((d) => d.title))].join(" · ")}</span>
                </span>
                {progress && (
                  <span className="shrink-0 text-xs font-semibold text-accent">
                    {doneInWeek}/{days.length}
                  </span>
                )}
                <Icon name="chevronDown" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ol className="px-2 pb-3">
                {days.map((day) => (
                  <DayRow key={day.day} plan={plan} day={day} progress={progress} isComplete={isComplete} />
                ))}
              </ol>
            </details>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">
        New weeks appear as the collection gets new videos. Each week: five video days, a day to hear them again and a free day.
      </p>
    </>
  );
}

interface DayRowProps {
  plan: CoursePlan;
  day: CoursePlan["days"][number];
  progress: Record<number, string[]> | null;
  isComplete: (dayNumber: number) => boolean;
}

function DayRow({ plan, day, progress, isComplete }: DayRowProps) {
  const done = isComplete(day.day);
  // Signed-in learners unlock days in order; visitors can browse everything.
  const isLocked = progress !== null && day.day > 1 && !isComplete(day.day - 1);
  const blocks = getDayBlocks(plan, day);
  const finished = progress?.[day.day]?.length ?? 0;
  const isTestSkipped = progress?.[day.day]?.includes(TEST_SKIPPED_BLOCK) ?? false;
  const content = (
    <>
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-full font-extrabold ${
          done ? "bg-accent text-white" : isLocked ? "bg-line text-muted" : "bg-brand-soft text-brand"
        }`}
      >
        <span className="sr-only">Day </span>
        {done ? "✓" : dayInWeek(day.day)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-bold text-ink">{day.title}</p>
        <p className="truncate text-sm text-muted">{day.canDo}</p>
        {done && isTestSkipped && <p className="mt-0.5 text-xs font-semibold text-muted">Done · test skipped</p>}
        {progress && !done && finished > 0 && (
          <p className="mt-0.5 text-xs font-semibold text-accent">
            {Math.min(finished, blocks.length)}/{blocks.length} blocks done
          </p>
        )}
      </div>
      {isLocked ? (
        <span className="w-20 shrink-0 text-right text-xs font-semibold text-muted">Finish the day before first</span>
      ) : (
        <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
      )}
    </>
  );
  return (
    <li>
      {isLocked ? (
        <div className="flex items-center gap-4 p-2.5 opacity-60">{content}</div>
      ) : (
        <Link
          href={`/course/${day.day}`}
          className="pressable flex items-center gap-4 rounded-2xl p-2.5 hover:bg-cream active:bg-cream"
        >
          {content}
        </Link>
      )}
    </li>
  );
}
