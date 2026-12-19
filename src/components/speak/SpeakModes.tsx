"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import type { SceneCard } from "@/components/speak/AiTalk";
import { getSpeakIcon } from "@/components/speak/topic-icons";
import { DUB_SCENES, getSceneSeconds } from "@/data/dub-scenes";
import type { QuickTopic } from "@/data/quick-answers";
import { getThumbnailUrl } from "@/lib/media";
import { quickSaves } from "@/lib/quick-history";
import { loadHistoryCounts, type HistoryCounts } from "@/lib/talk-history";

const DUB_LEVELS = [
  { level: "A2", label: "A2 · Slow and clear" },
  { level: "B1", label: "B1 · Natural speed" },
] as const;

interface SpeakModesProps {
  // Talk about it: quick questions, or a chat with Emma on the topic.
  topics: { topic: QuickTopic; chatSlug: string }[];
  // Talk with AI: situations to play, and small talks.
  scenes: SceneCard[];
}

// The ways to practise, one after the other: a scene to dub, a situation played with the AI, or a topic to talk about. Each one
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
      <section aria-labelledby="dub-it" className="mt-4">
        <h2 id="dub-it" className="text-lg font-extrabold text-ink">
          Dub it
        </h2>
        <p className="text-sm text-muted">Turn the sound off and speak for the actors, in time with the subtitles.</p>
        {DUB_LEVELS.map(({ level, label }) => (
          <div key={level} className="mt-3">
            <h3 className="text-sm font-bold text-ink">{label}</h3>
            <ul className="-mx-4 mt-2 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:scroll-px-0 md:px-0">
              {DUB_SCENES.filter((scene) => scene.level === level).map((scene) => (
                <li key={scene.slug} className="w-56 shrink-0 snap-start">
                  <Link href={`/speak/dub/${scene.slug}`} className="card pressable block h-full overflow-hidden">
                    <span className="relative block aspect-video bg-line">
                      <Image src={getThumbnailUrl(scene.videoId)} alt="" fill sizes="224px" className="object-cover" />
                    </span>
                    <span className="block p-3">
                      <span className="block font-extrabold leading-snug text-ink">{scene.title}</span>
                      <span className="block text-sm text-muted">
                        {getSceneSeconds(scene)}s · {scene.lines.length} lines
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section aria-labelledby="situations" className="mt-8">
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
