import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { DailyReadReader } from "@/components/reading/DailyReadReader";
import { LessonSkeleton } from "@/components/Skeleton";
import { StudyTimer } from "@/components/StudyTimer";
import { READS, getRead, getReadMinutes, getReadNarration, toReadListItem } from "@/data/reads";
import { getNarration } from "@/lib/story-audio";
import { getLessonUserState, getReadsDone } from "@/lib/user-data";

export function generateStaticParams() {
  return READS.map((read) => ({ id: read.id }));
}

export async function generateMetadata({ params }: PageProps<"/read/[id]">): Promise<Metadata> {
  const read = getRead((await params).id);
  return { title: read ? `${read.title} · Shadowing English` : "Daily read" };
}

export default function ReadArticlePage({ params }: PageProps<"/read/[id]">) {
  return (
    <AppShell active="/read">
      <StudyTimer />
      <Suspense fallback={<LessonSkeleton />}>
        {params.then(({ id }) => (
          <ReadContent id={id} />
        ))}
      </Suspense>
    </AppShell>
  );
}

async function ReadContent({ id }: { id: string }) {
  const read = getRead(id);
  if (!read) notFound();
  const index = READS.indexOf(read);
  const next = READS[index + 1];
  const [userState, accountDone, audio] = await Promise.all([
    getLessonUserState(id).catch(() => ({ isFavorite: false, savedWords: [] as string[] })),
    getReadsDone().catch(() => null),
    getNarration(id, getReadNarration(read)).catch(() => null),
  ]);
  return (
    <DailyReadReader
      read={read}
      day={index + 1}
      minutes={getReadMinutes(read)}
      next={next ? toReadListItem(next) : null}
      initialSavedWords={userState.savedWords}
      initialIsFavorite={userState.isFavorite}
      accountDone={accountDone}
      audio={audio}
    />
  );
}
