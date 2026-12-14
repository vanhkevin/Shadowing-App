import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageMain } from "@/components/Page";
import { LessonPageSkeleton } from "@/components/Skeleton";
import { StudyTimer } from "@/components/StudyTimer";
import { VocabDayView } from "@/components/vocab/VocabDayView";
import { PATH_DAYS, getPathDay, weekOfPathDay } from "@/data/vocab-path";
import { getVocabPathState, getWordClips, withSimilarWords } from "@/lib/vocab-path";

export const metadata: Metadata = { title: "Words of the day · Shadowing English" };

export function generateStaticParams() {
  return PATH_DAYS.map(({ day }) => ({ day: String(day) }));
}

export default function VocabDayPage({ params }: PageProps<"/words/day/[day]">) {
  return (
    <AppShell active="/words">
      <StudyTimer />
      <PageMain width="md">
        <Suspense fallback={<LessonPageSkeleton rows={4} />}>
          {params.then(({ day }) => (
            <DayContent dayNumber={Number(day)} />
          ))}
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function DayContent({ dayNumber }: { dayNumber: number }) {
  const day = getPathDay(dayNumber);
  if (!day) notFound();
  const state = await getVocabPathState().catch(() => null);
  const review = withSimilarWords(state?.due ?? []);
  const clips = await getWordClips([...day.words, ...review.map((item) => item.word)]);
  return (
    <div className="pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-0">
      <Breadcrumbs items={[{ label: "Vocabulary", href: "/words" }, { label: `Day ${day.day}` }]} />
      <p className="text-xs font-bold uppercase tracking-wide text-accent">
        Week {weekOfPathDay(day.day)} · Day {day.day}
      </p>
      <h1 className="mb-5 mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">{day.title}</h1>
      <VocabDayView key={day.day} day={day} clips={clips} due={review} isSignedIn={state !== null} initialDone={state?.done[day.day] ?? []} />
    </div>
  );
}
