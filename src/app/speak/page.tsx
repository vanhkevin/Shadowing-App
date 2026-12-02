import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { ListSkeleton } from "@/components/Skeleton";
import type { SceneCard } from "@/components/speak/AiTalk";
import { SpeakModes } from "@/components/speak/SpeakModes";
import { QUICK_TOPICS, getQuickNarration, getQuickNarrationId } from "@/data/quick-answers";
import { TALK_SCENES, getChatSlug, getTalkScene, type TalkScene } from "@/data/talk-scenes";
import { getLineNarration } from "@/lib/story-audio";

export const metadata: Metadata = { title: "Speaking · Shadowing English" };

export default function SpeakPage() {
  return (
    <AppShell active="/speak">
      <PageMain width="lg">
        <PageHeader
          title="Speaking"
          isTab
          info={<p>Play real situations with Emma, an AI, or pick a topic to talk about: quick questions to train your reflexes, or a free chat. You can speak or type, and every answer is checked. Quick questions take five minutes a day; the questions you get stuck on come back first next time.</p>}
        />
        <Suspense fallback={<ListSkeleton rows={4} />}>
          <Topics />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

const toCard = (scene: TalkScene | undefined): SceneCard => {
  if (!scene) throw new Error("Every topic has a chat");
  return { slug: scene.slug, title: scene.title, intro: scene.intro };
};

async function Topics() {
  const narrations = await Promise.all(QUICK_TOPICS.map((topic) => getLineNarration(getQuickNarrationId(topic), getQuickNarration(topic))));
  return (
    <SpeakModes
      topics={QUICK_TOPICS.map((topic, i) => ({ topic, narration: narrations[i], chat: toCard(getTalkScene(getChatSlug(topic.slug))) }))}
      scenes={TALK_SCENES.map(toCard)}
    />
  );
}
