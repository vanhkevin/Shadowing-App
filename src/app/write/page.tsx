import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ListSkeleton } from "@/components/Skeleton";
import { StudyTimer } from "@/components/StudyTimer";
import { WritingPractice } from "@/components/WritingPractice";
import { getPromptIndexFor } from "@/data/writing-prompts";
import { getLocalToday } from "@/lib/study-day";
import { getWritingWords } from "@/lib/user-data";

export const metadata: Metadata = { title: "Writing · Shadowing English" };

const WORD_COUNT = 3;

export default function WritePage() {
  return (
    <AppShell active="/write">
      <StudyTimer />
      <PageMain width="xl">
        <PageHeader
          title="Writing"
          tagline="Write a few sentences on today's topic. AI fixes your mistakes and shows you a more natural way to say it."
        />
        <Suspense fallback={<ListSkeleton rows={2} />}>
          <WriteContent />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function WriteContent() {
  const [today, savedWords] = await Promise.all([getLocalToday(), getWritingWords(WORD_COUNT).catch(() => [])]);
  return <WritingPractice startTopic={getPromptIndexFor(today)} savedWords={savedWords} />;
}
