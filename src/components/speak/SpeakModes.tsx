"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import type { SceneCard } from "@/components/speak/AiTalk";
import { getSpeakIcon } from "@/components/speak/topic-icons";
import type { QuickTopic } from "@/data/quick-answers";
import { quickSaves } from "@/lib/quick-history";
import { loadHistoryCounts, type HistoryCounts } from "@/lib/talk-history";

export type SpeakTab = "ai" | "about";

interface SpeakModesProps {
  tab: SpeakTab;
  // Talk about it: quick questions, or a chat with Emma on the topic.
  topics: { topic: QuickTopic; chatSlug: string }[];
  // Talk with AI: situations to play.
  scenes: SceneCard[];
}

const TABS: { tab: SpeakTab; href: string; icon: IconName; label: string }[] = [
  { tab: "ai", href: "/speak", icon: "chat", label: "Talk with AI" },
  { tab: "about", href: "/speak/topics", icon: "mic", label: "Talk about it" },
];

// The two ways to practise: a situation played with the AI, or a topic to talk about. Each one opens on its own page.
export function SpeakModes({ tab, topics, scenes }: SpeakModesProps) {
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
      <nav aria-label="Ways to practise" className="sticky top-14 z-20 mt-1 grid max-w-md grid-cols-2 rounded-full bg-line/70 p-1 backdrop-blur-xl md:static md:mt-5">
        {TABS.map((item) => (
          <Link
            key={item.tab}
            href={item.href}
            replace
            scroll={false}
            aria-current={tab === item.tab ? "page" : undefined}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-3 font-semibold transition-colors ${
              tab === item.tab ? "bg-surface text-ink shadow-sm dark:bg-ink/15" : "text-muted"
            }`}
          >
            <Icon name={item.icon} className="size-5 shrink-0" />
            {item.label}
          </Link>
        ))}
      </nav>
      {tab === "about" ? (
        <>
          <p className="mt-3 text-sm text-muted">Pick a topic. Answer quick questions about it, or chat with Emma.</p>
          <ul className="stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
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
        </>
      ) : (
        <>
          <p className="mt-3 text-sm text-muted">Real situations. Emma plays the other person; you speak or type.</p>
          <ul className="stagger mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
            {scenes.map((item) => card(item.slug, `/speak/talk/${item.slug}`, getSpeakIcon(item.slug), item.title, null, counts?.talks[item.slug] ?? 0))}
          </ul>
        </>
      )}
    </>
  );
}
