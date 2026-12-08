"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import type { SceneCard } from "@/components/speak/AiTalk";
import { getSpeakIcon } from "@/components/speak/topic-icons";
import type { QuickTopic } from "@/data/quick-answers";
import { quickSaves } from "@/lib/quick-history";
import { loadHistoryCounts, type HistoryCounts } from "@/lib/talk-history";

interface SpeakModesProps {
  // Talk about it: quick questions, or a chat with Emma on the topic.
  topics: { topic: QuickTopic; chatSlug: string }[];
  // Talk with AI: situations to play, and small talks.
  scenes: SceneCard[];
}

// The two ways to practise, one after the other: a situation played with the AI, or a topic to talk about. Each one
// opens on its own page.
export function SpeakModes({ topics, scenes }: SpeakModesProps) {
  // null when history isn't kept: signed out, or out of reach.
  const [counts, setCounts] = useState<HistoryCounts | null>(null);

  // Each time the page is shown, so what was just done or deleted counts.
  useEffect(() => {
    let isGone = false;
    const load = async () => {
      const result = await loadHistoryCounts(quickSaves());
      if (!isGone) setCounts(result);
    };
    void load();
    return () => {
      isGone = true;
    };
  }, []);

  const situations = scenes.filter((scene) => !scene.isSmallTalk);
  const smallTalks = scenes.filter((scene) => scene.isSmallTalk);

  const card = (key: string, href: string, icon: IconName, title: string, detail: string | null, count: number) => (
    <li key={key}>
      <Link href={href} scroll={false} className="card pressable relative flex h-full w-full flex-col items-start p-4 text-left">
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
      </Link>
    </li>
  );

  return (
    <>
      <section aria-labelledby="situations" className="mt-4">
        <h2 id="situations" className="text-lg font-extrabold text-ink">
          Situations
        </h2>
        <p className="text-sm text-muted">Emma, an AI, plays the other person. Speak or type.</p>
        <ul className="stagger mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
          {situations.map((item) => card(item.slug, `/speak/talk/${item.slug}`, getSpeakIcon(item.slug), item.title, null, counts?.talks[item.slug] ?? 0))}
        </ul>
      </section>
      <section aria-labelledby="small-talk" className="mt-8">
        <h2 id="small-talk" className="text-lg font-extrabold text-ink">
          Small talk
        </h2>
        <p className="text-sm text-muted">Easy chats with neighbours, colleagues and strangers. Keep them going: react, say more and ask back.</p>
        <ul className="stagger mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
          {smallTalks.map((item) => card(item.slug, `/speak/talk/${item.slug}`, getSpeakIcon(item.slug), item.title, null, counts?.talks[item.slug] ?? 0))}
        </ul>
      </section>
      <section id="topics" aria-labelledby="topics-title" className="mt-8 scroll-mt-20">
        <h2 id="topics-title" className="text-lg font-extrabold text-ink">
          Topics
        </h2>
        <p className="text-sm text-muted">Answer quick questions about yourself, or chat with Emma about it.</p>
        <ul className="stagger mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {topics.map(({ topic, chatSlug }) =>
              card(
                topic.slug,
                `/speak/topics/${topic.slug}`,
                getSpeakIcon(topic.slug),
                topic.topic,
                "Questions · chat",
                (counts?.quick[topic.slug] ?? 0) + (counts?.talks[chatSlug] ?? 0),
              ),
            )}
        </ul>
      </section>
    </>
  );
}
