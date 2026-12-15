import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { LessonPageSkeleton } from "@/components/Skeleton";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { getSelectedCollection } from "@/lib/collection";
import { getCoursePlan, getLesson, getLessonHref } from "@/lib/course-plan";

// A course day is its video: old links and bookmarks go straight to the lesson.
export default function CourseDayPage({ params }: PageProps<"/course/[day]">) {
  return (
    <AppShell active="/course">
      <Suspense fallback={<LessonPageSkeleton rows={6} />}>
        {params.then(({ day }) => (
          <DayRedirect dayNumber={Number(day)} />
        ))}
      </Suspense>
    </AppShell>
  );
}

async function DayRedirect({ dayNumber }: { dayNumber: number }): Promise<null> {
  const collection = (await getSelectedCollection().catch(() => null)) ?? DEFAULT_COLLECTION;
  const lesson = getLesson(await getCoursePlan(collection), dayNumber);
  if (!lesson) notFound();
  redirect(getLessonHref(lesson));
}
