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
import { getCollectionCounts } from "@/lib/catalog";
import { getSelectedCollection } from "@/lib/collection";
import { getCoursePlan, getCurrentLesson, getLessonHref, getPlanProgress, type CourseLesson, type CoursePlan } from "@/lib/course-plan";

const DAYS_PER_GROUP = 10;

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
  const collection = (await getSelectedCollection().catch(() => null)) ?? DEFAULT_COLLECTION;
  const plan = await getCoursePlan(collection);
  const { course } = plan;
  const [counts, progress] = await Promise.all([getCollectionCounts(), getPlanProgress(plan)]);
  return (
    <>
      <PageHeader
        title="Course"
        isTab
        actions={
          <CourseSettings>
            <p className="text-sm text-muted">{course.description}</p>
            <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-muted">Videos</p>
            <CollectionSwitcher current={collection} counts={counts} />
            <p className="mt-2 text-sm text-muted">Videos come from this collection. Each collection keeps its own progress.</p>
          </CourseSettings>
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
          <Link href="/course/30-days" className="card pressable sk-listen flex items-center gap-4 p-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sk-soft text-sk">
              <Icon name="calendar" className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold text-ink">30-day plan</span>
              <span className="block text-sm text-muted">Each day: a video, a daily read and a chat with Emma about both.</span>
            </span>
            <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
          </Link>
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
          <DayList plan={plan} progress={progress} />
        </div>
      </div>
    </>
  );
}

function CourseProgress({ plan, progress }: { plan: CoursePlan; progress: Set<string> | null }) {
  if (!progress) {
    return (
      <section className="card p-4 sm:p-5">
        <h2 className="font-extrabold text-ink">Your progress</h2>
        <p className="mt-1 text-sm text-muted">Sign in to keep track of the videos you finish.</p>
      </section>
    );
  }
  const doneCount = plan.lessons.filter((lesson) => progress.has(lesson.videoId)).length;
  return (
    <section className="card sk-listen p-4 sm:p-5">
      <h2 className="mb-3 font-extrabold text-ink">Your progress</h2>
      <ProgressBar value={doneCount} max={plan.lessons.length} label={`${doneCount} of ${plan.lessons.length} videos done`} />
    </section>
  );
}

interface DayListProps {
  plan: CoursePlan;
  progress: Set<string> | null;
}

// Every day of the course in groups of ten; the group with today's video starts open.
function DayList({ plan, progress }: DayListProps) {
  const current = getCurrentLesson(plan, progress);
  const groups = Array.from({ length: Math.ceil(plan.lessons.length / DAYS_PER_GROUP) }, (_, i) =>
    plan.lessons.slice(i * DAYS_PER_GROUP, (i + 1) * DAYS_PER_GROUP),
  );
  return (
    <>
      <div className="space-y-3">
        {groups.map((lessons) => {
          const first = lessons[0].day;
          const last = lessons[lessons.length - 1].day;
          const doneCount = lessons.filter((lesson) => progress?.has(lesson.videoId)).length;
          return (
            <details key={first} open={current.day >= first && current.day <= last} className="group card">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-ink">
                    Days {first}–{last}
                  </span>
                  <span className="block truncate text-sm text-muted">{[...new Set(lessons.map((lesson) => lesson.topic))].join(" · ")}</span>
                </span>
                {progress && (
                  <span className="sk-review shrink-0 text-xs font-semibold text-sk">
                    {doneCount}/{lessons.length}
                  </span>
                )}
                <Icon name="chevronDown" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <ol className="px-2 pb-3">
                {lessons.map((lesson) => (
                  <DayRow
                    key={lesson.videoId}
                    lesson={lesson}
                    isDone={progress?.has(lesson.videoId) ?? false}
                    isCurrent={progress !== null && lesson.day === current.day}
                  />
                ))}
              </ol>
            </details>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">One video a day. New days appear as the collection gets new videos.</p>
    </>
  );
}

function DayRow({ lesson, isDone, isCurrent }: { lesson: CourseLesson; isDone: boolean; isCurrent: boolean }) {
  return (
    <li>
      <Link
        href={getLessonHref(lesson)}
        className={`pressable flex items-center gap-4 rounded-2xl p-2.5 hover:bg-cream active:bg-cream ${isCurrent ? "bg-brand-soft/60 ring-1 ring-brand/30" : ""}`}
      >
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-full font-extrabold ${
            isDone ? "sk-review bg-sk text-white dark:text-black" : isCurrent ? "bg-brand text-on-brand" : "bg-brand-soft text-brand"
          }`}
        >
          <span className="sr-only">
            Day {lesson.day}
            {isDone ? ", done" : ""}
          </span>
          {isDone ? <Icon name="check" className="size-5" /> : <span aria-hidden="true">{lesson.day}</span>}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-bold text-ink">
            <span className="min-w-0 truncate">{lesson.title}</span>
            {isCurrent && <span className="shrink-0 rounded-full bg-highlight px-2 py-0.5 text-xs font-bold text-highlight-ink">Today</span>}
          </p>
          <p className="truncate text-sm text-muted">{lesson.topic}</p>
        </div>
        <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
      </Link>
    </li>
  );
}
