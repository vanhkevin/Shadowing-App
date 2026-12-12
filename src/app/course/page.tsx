import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Icon } from "@/components/Icon";
import { CollectionSwitcher } from "@/components/CollectionSwitcher";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { CourseHero } from "@/components/CourseHero";
import { PageHeader, PageMain } from "@/components/Page";
import { ProgressBar } from "@/components/Progress";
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
      <PageMain width="xl">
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
      {/* Desktop: the course on the left, progress and the small talk course in view on the right. */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-8">
        <div className="min-w-0 lg:col-start-1">
          <CourseHero plan={plan} progress={progress} />
        </div>
        <div className="min-w-0 space-y-3 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <CourseProgress plan={plan} progress={progress} />
          <Link href="/course/small-talk" className="card pressable sk-speak flex items-center gap-4 p-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sk-soft text-sk">
              <Icon name="chat" className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold text-ink">Small talk course</span>
              <span className="block text-sm text-muted">10 days of everyday chats: listen, shadow, then talk with Emma.</span>
            </span>
            <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
          </Link>
        </div>
        <div className="min-w-0 lg:col-start-1">
          <WeekList plan={plan} progress={progress} />
        </div>
      </div>
    </>
  );
}

function isDayDone(plan: CoursePlan, progress: Record<number, string[]> | null, dayNumber: number): boolean {
  const day = plan.days.find((d) => d.day === dayNumber);
  return day ? isPlanDayComplete(plan, day, progress) : false;
}

function CourseProgress({ plan, progress }: { plan: CoursePlan; progress: Record<number, string[]> | null }) {
  if (!progress) {
    return (
      <section className="card p-4 sm:p-5">
        <h2 className="font-extrabold text-ink">Your progress</h2>
        <p className="mt-1 text-sm text-muted">Sign in to keep track of the days you finish.</p>
      </section>
    );
  }
  const completedDays = plan.days.filter((d) => isDayDone(plan, progress, d.day)).length;
  const currentWeek = weekOf(getCurrentDay(plan, progress).day);
  return (
    <section className="card sk-listen p-4 sm:p-5">
      <h2 className="font-extrabold text-ink">Your progress</h2>
      <p className="mb-3 mt-1 text-sm text-muted">
        You are in week {currentWeek} of {plan.weekCount}.
      </p>
      <ProgressBar value={completedDays} max={plan.days.length} label={`${completedDays} of ${plan.days.length} days done`} />
    </section>
  );
}

interface WeekListProps {
  plan: CoursePlan;
  progress: Record<number, string[]> | null;
}

// Every week of the course; the one the learner is in starts open.
function WeekList({ plan, progress }: WeekListProps) {
  const isComplete = (dayNumber: number) => isDayDone(plan, progress, dayNumber);
  const currentDay = getCurrentDay(plan, progress).day;
  const currentWeek = weekOf(currentDay);
  const weeks = Array.from({ length: plan.weekCount }, (_, i) => plan.days.filter((d) => weekOf(d.day) === i + 1));

  return (
    <>
      <div className="space-y-3">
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
                  <span className="sk-review shrink-0 text-xs font-semibold text-sk">
                    {doneInWeek}/{days.length}
                  </span>
                )}
                <Icon name="chevronDown" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ol className="px-2 pb-3">
                {days.map((day) => (
                  <DayRow key={day.day} plan={plan} day={day} progress={progress} isComplete={isComplete} isCurrent={progress !== null && day.day === currentDay} />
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
  isCurrent: boolean;
}

function DayRow({ plan, day, progress, isComplete, isCurrent }: DayRowProps) {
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
          done ? "sk-review bg-sk text-white dark:text-black" : isCurrent ? "bg-brand text-on-brand" : isLocked ? "bg-line text-muted" : "bg-brand-soft text-brand"
        }`}
      >
        <span className="sr-only">Day {dayInWeek(day.day)}{done ? ", done" : ""}</span>
        {done ? <Icon name="check" className="size-5" /> : <span aria-hidden="true">{dayInWeek(day.day)}</span>}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 font-bold text-ink">
          <span className="min-w-0 truncate">{day.title}</span>
          {isCurrent && <span className="shrink-0 rounded-full bg-highlight px-2 py-0.5 text-xs font-bold text-highlight-ink">Today</span>}
        </p>
        <p className="truncate text-sm text-muted">{day.canDo}</p>
        {done && isTestSkipped && <p className="mt-0.5 text-xs font-semibold text-muted">Done · test skipped</p>}
        {progress && !done && finished > 0 && (
          <p className="sk-review mt-0.5 text-xs font-semibold text-sk">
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
          className={`pressable flex items-center gap-4 rounded-2xl p-2.5 hover:bg-cream active:bg-cream ${isCurrent ? "bg-brand-soft/60 ring-1 ring-brand/30" : ""}`}
        >
          {content}
        </Link>
      )}
    </li>
  );
}
