import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ListSkeleton } from "@/components/Skeleton";
import { SpeakModes } from "@/components/speak/SpeakModes";
import { QUICK_TOPICS, getQuickNarration, getQuickNarrationId } from "@/data/quick-answers";
import { TALK_GROUPS } from "@/data/talk-scenes";
import { getLineNarration } from "@/lib/story-audio";

export const metadata: Metadata = { title: "Speaking · Shadowing English" };

export default function SpeakPage() {
  return (
    <AppShell active="/speak">
      <PageMain width="lg">
        <PageHeader
          title="Speaking"
          isTab
          info={<p>Train your reflexes with quick questions, or have a real conversation with Emma, an AI. You can speak or type, and every answer is checked. Quick answers take five minutes a day; the questions you get stuck on come back first next time.</p>}
        />
        <Suspense fallback={<ListSkeleton rows={4} />}>
          <Topics />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function Topics() {
  const narrations = await Promise.all(QUICK_TOPICS.map((topic) => getLineNarration(getQuickNarrationId(topic), getQuickNarration(topic))));
  return (
    <SpeakModes
      topics={QUICK_TOPICS.map((topic, i) => ({ topic, narration: narrations[i] }))}
      groups={TALK_GROUPS.map((group) => ({ title: group.title, scenes: group.scenes.map(({ slug, title, intro }) => ({ slug, title, intro })) }))}
    />
  );
}
