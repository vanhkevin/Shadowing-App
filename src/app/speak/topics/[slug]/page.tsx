import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpeakIndex, toSceneCard } from "@/components/speak/SpeakIndex";
import { TopicScreen } from "@/components/speak/TalkScreen";
import { StudyTimer } from "@/components/StudyTimer";
import { QUICK_TOPICS, getQuickNarration, getQuickNarrationId, getQuickTopic } from "@/data/quick-answers";
import { getChatSlug, getTalkScene } from "@/data/talk-scenes";
import { getLineNarration } from "@/lib/story-audio";

export function generateStaticParams() {
  return QUICK_TOPICS.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: PageProps<"/speak/topics/[slug]">): Promise<Metadata> {
  const topic = getQuickTopic((await params).slug);
  return { title: `${topic?.topic ?? "Talk about it"} · Shadowing English` };
}

// One topic to talk about, over the list of them.
export default async function TopicPage({ params }: PageProps<"/speak/topics/[slug]">) {
  const topic = getQuickTopic((await params).slug);
  const chat = topic && getTalkScene(getChatSlug(topic.slug));
  if (!topic || !chat) notFound();
  const narration = await getLineNarration(getQuickNarrationId(topic), getQuickNarration(topic));
  return (
    <SpeakIndex>
      <StudyTimer />
      <TopicScreen topic={topic} narration={narration} chat={toSceneCard(chat)} />
    </SpeakIndex>
  );
}
