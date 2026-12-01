import { Suspense } from "react";
import { ListSkeleton } from "@/components/Skeleton";
import { APP_NARRATION_ID, getAppNarration } from "@/data/app-narration";
import { getLineNarration } from "@/lib/story-audio";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { PlacementTest } from "@/components/PlacementTest";

export const metadata = { title: "Find your level" };

export default function PlacementPage() {
  return (
    <AppShell active="/">
      <PageMain width="sm">
        <PageHeader title="Find your level" tagline="12 quick questions, about 3 minutes. Turn your sound on." />
        <div className="mt-6">
          <Suspense fallback={<ListSkeleton rows={3} />}>
            <PlacementTestWithVoice />
          </Suspense>
        </div>
      </PageMain>
    </AppShell>
  );
}

async function PlacementTestWithVoice() {
  return <PlacementTest narration={await getLineNarration(APP_NARRATION_ID, getAppNarration())} />;
}
