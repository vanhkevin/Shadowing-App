import { Suspense } from "react";
import { ListSkeleton } from "@/components/Skeleton";
import { APP_NARRATION_ID, getAppNarration } from "@/data/app-narration";
import { getLineNarration } from "@/lib/story-audio";
import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { LevelCheck } from "@/components/course/LevelCheck";

export const metadata: Metadata = { title: "Level check · Shadowing English" };

export default function LevelCheckPage() {
  return (
    <AppShell active="/course">
      <PageMain width="sm">
        <PageHeader title="2-minute level check" parents={[{ label: "Course", href: "/course" }]} tagline="Listen to 5 short sentences. We'll suggest videos at the right speed." />
        <div className="mt-6">
          <Suspense fallback={<ListSkeleton rows={3} />}>
            <LevelCheckWithVoice />
          </Suspense>
        </div>
      </PageMain>
    </AppShell>
  );
}

async function LevelCheckWithVoice() {
  return <LevelCheck narration={await getLineNarration(APP_NARRATION_ID, getAppNarration())} />;
}
