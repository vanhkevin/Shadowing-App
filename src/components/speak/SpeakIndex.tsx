import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import type { SceneCard } from "@/components/speak/AiTalk";
import { SpeakModes } from "@/components/speak/SpeakModes";
import { SpeakSwitcher, type SpeakItem } from "@/components/speak/SpeakSwitcher";
import { SpeakTabs } from "@/components/speak/SpeakTabs";
import { getSpeakIcon } from "@/components/speak/topic-icons";
import { QUICK_TOPICS } from "@/data/quick-answers";
import { TALK_SCENES, getChatSlug, type TalkScene } from "@/data/talk-scenes";

export const toSceneCard = ({ slug, title, intro, isSmallTalk }: TalkScene): SceneCard => ({ slug, title, intro, isSmallTalk });

interface SpeakIndexProps {
  // A situation or topic open on top of the list, on its own page.
  children?: ReactNode;
}

// The Speaking page: situations, then topics. Pages that open something keep it behind, as it was.
export function SpeakIndex({ children }: SpeakIndexProps) {
  return (
    <AppShell active="/speak">
      <PageMain width="lg">
        <PageHeader
          title="Speaking"
          isTab
          info={
            <p>
              Play real situations with Emma, an AI, or pick a topic to talk about: quick questions to train your reflexes, or a free chat. You can speak or
              type, and every answer is checked. Quick questions take five minutes a day; the questions you get stuck on come back first next time.
            </p>
          }
        />
        <SpeakTabs current="situations" />
        <SpeakModes
          topics={QUICK_TOPICS.map((topic) => ({ topic, chatSlug: getChatSlug(topic.slug) }))}
          scenes={TALK_SCENES.map(toSceneCard)}
        />
        {children && <SpeakSwitcher items={getSpeakItems()}>{children}</SpeakSwitcher>}
      </PageMain>
    </AppShell>
  );
}

// Everything a Speaking screen can switch to, in the order of the list.
function getSpeakItems(): SpeakItem[] {
  const sceneItem = (scene: TalkScene, group: SpeakItem["group"]): SpeakItem => ({
    href: `/speak/talk/${scene.slug}`,
    title: scene.title,
    icon: getSpeakIcon(scene.slug),
    group,
    talkSlug: scene.slug,
  });
  return [
    ...TALK_SCENES.filter((scene) => !scene.isSmallTalk).map((scene) => sceneItem(scene, "Situations")),
    ...TALK_SCENES.filter((scene) => scene.isSmallTalk).map((scene) => sceneItem(scene, "Small talk")),
    ...QUICK_TOPICS.map((topic) => ({
      href: `/speak/topics/${topic.slug}`,
      title: topic.topic,
      icon: getSpeakIcon(topic.slug),
      group: "Topics" as const,
      talkSlug: getChatSlug(topic.slug),
      quickSlug: topic.slug,
    })),
  ];
}
