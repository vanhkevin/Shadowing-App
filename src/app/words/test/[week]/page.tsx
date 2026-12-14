import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ListSkeleton } from "@/components/Skeleton";
import { StudyTimer } from "@/components/StudyTimer";
import { VocabWeekTest } from "@/components/vocab/VocabWeekTest";
import { PATH_WEEK_COUNT, getPathWeek } from "@/data/vocab-path";
import { getVocabPathState, getWordClips } from "@/lib/vocab-path";

export const metadata: Metadata = { title: "Vocabulary test · Shadowing English" };

export function generateStaticParams() {
  return Array.from({ length: PATH_WEEK_COUNT }, (_, i) => ({ week: String(i + 1) }));
}

export default function VocabTestPage({ params }: PageProps<"/words/test/[week]">) {
  return (
    <AppShell active="/words">
      <StudyTimer />
      <PageMain width="sm">
        <Suspense fallback={<ListSkeleton rows={2} />}>
          {params.then(({ week }) => (
            <TestContent week={Number(week)} />
          ))}
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function TestContent({ week }: { week: number }) {
  const days = getPathWeek(week);
  if (days.length === 0) notFound();
  const words = days.flatMap((d) => d.words);
  const lastDay = days[days.length - 1].day;
  const [state, clips] = await Promise.all([getVocabPathState().catch(() => null), getWordClips(words)]);
  return (
    <>
      <PageHeader title={`Week ${week} test`} parents={[{ label: "Vocabulary", href: "/words" }]} />
      <VocabWeekTest week={week} lastDay={lastDay} words={words} clips={clips} isSignedIn={state !== null} isDone={state?.done[lastDay]?.includes("test") ?? false} />
    </>
  );
}
