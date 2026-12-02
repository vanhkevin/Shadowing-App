"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import type { SceneCard } from "@/components/speak/AiTalk";
import { getSpeakIcon } from "@/components/speak/topic-icons";
import type { QuickTopic } from "@/data/quick-answers";
import { quickSaves } from "@/lib/quick-history";
import type { LineNarration } from "@/lib/story-audio";
import { loadHistoryCounts, type HistoryCounts } from "@/lib/talk-history";

// Loaded when they are opened.
const AiTalk = dynamic(() => import("@/components/speak/AiTalk").then((mod) => mod.AiTalk));
const TopicPractice = dynamic(() => import("@/components/speak/TopicPractice").then((mod) => mod.TopicPractice));

interface SpeakModesProps {
  // Talk about it: quick questions, or a chat with Emma on the topic.
  topics: { topic: QuickTopic; narration: LineNarration | null; chat: SceneCard }[];
  // Talk with AI: situations to play.
  scenes: SceneCard[];
}

// The two ways to practise: a situation played with the AI, or a topic to talk about.
export function SpeakModes({ topics, scenes }: SpeakModesProps) {
  const [isAbout, setIsAbout] = useState(false);
  const [scene, setScene] = useState<SceneCard | null>(null);
  const [topicSlug, setTopicSlug] = useState<string | null>(null);
  // null when history isn't kept: signed out, or out of reach.
  const [counts, setCounts] = useState<HistoryCounts | null>(null);
  const current = topics.find((item) => item.topic.slug === topicSlug);
  const isOpen = scene !== null || current !== undefined;

  // Again each time a topic is closed, so what was just done or deleted shows.
  useEffect(() => {
    if (isOpen) return;
    let isGone = false;
    const load = async () => {
      const result = await loadHistoryCounts(quickSaves());
      if (!isGone) setCounts(result);
    };
    void load();
    return () => {
      isGone = true;
    };
  }, [isOpen]);

  const card = (key: string, icon: IconName, title: string, detail: string | null, count: number, open: () => void) => (
    <li key={key}>
      <button type="button" onClick={open} className="card pressable relative flex h-full w-full flex-col items-start p-4 text-left">
        <span className="tile size-11">
          <Icon name={icon} className="size-6" />
        </span>
        {count > 0 && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
            <Icon name="repeat" className="size-3.5" />
            {count}
            <span className="sr-only"> done before</span>
          </span>
        )}
        <span className="mt-3 block font-extrabold leading-snug text-ink">{title}</span>
        {detail && <span className="block text-sm text-muted">{detail}</span>}
      </button>
    </li>
  );

  return (
    <>
      <div role="group" aria-label="Ways to practise" className="sticky top-14 z-20 mt-1 grid max-w-md grid-cols-2 rounded-full bg-line/70 p-1 backdrop-blur-xl md:static md:mt-5">
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            onClick={() => setIsAbout(value)}
            aria-pressed={isAbout === value}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-3 font-semibold transition-colors ${
              isAbout === value ? "bg-surface text-ink shadow-sm dark:bg-ink/15" : "text-muted"
            }`}
          >
            <Icon name={value ? "mic" : "chat"} className="size-5 shrink-0" />
            {value ? "Talk about it" : "Talk with AI"}
          </button>
        ))}
      </div>
      {isAbout ? (
        <>
          <p className="mt-3 text-sm text-muted">Pick a topic. Answer quick questions about it, or chat with Emma.</p>
          <ul className="stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
            {topics.map(({ topic, chat }) => card(
                topic.slug,
                getSpeakIcon(topic.slug),
                topic.topic,
                "Questions · chat",
                (counts?.quick[topic.slug] ?? 0) + (counts?.talks[chat.slug] ?? 0),
                () => setTopicSlug(topic.slug),
              ))}
          </ul>
        </>
      ) : (
        <>
          <p className="mt-3 text-sm text-muted">Real situations. Emma plays the other person; you speak or type.</p>
          <ul className="stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
            {scenes.map((item) => card(item.slug, getSpeakIcon(item.slug), item.title, null, counts?.talks[item.slug] ?? 0, () => setScene(item)))}
          </ul>
        </>
      )}
      {scene && <AiTalk key={scene.slug} scene={scene} onClose={() => setScene(null)} />}
      {current && <TopicPractice key={current.topic.slug} topic={current.topic} narration={current.narration} chat={current.chat} onClose={() => setTopicSlug(null)} />}
    </>
  );
}
