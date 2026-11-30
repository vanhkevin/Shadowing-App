import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ListSkeleton } from "@/components/Skeleton";
import { SpeakModes } from "@/components/speak/SpeakModes";
import { QUICK_TOPICS, getQuickNarration, getQuickNarrationId } from "@/data/quick-answers";
import { TALK_GROUPS } from "@/data/talk-scenes";
import { getLineNarration } from "@/lib/story-audio";

export const metadata: Metadata = { title: "Speaking · Shadowing English" };

export default function SpeakPage() {
  return (
    <AppShell active="/speak">
      <main className="w-full max-w-4xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+1.5rem)] md:px-10">
        <Breadcrumbs items={[{ label: "Speaking" }]} />
        <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-[36px]">Speaking</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Train your reflexes with quick questions, or have a real conversation with Emma, an AI. You can speak or type, and every
          answer is checked.
        </p>
        <Suspense fallback={<ListSkeleton rows={4} />}>
          <Topics />
        </Suspense>
      </main>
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
