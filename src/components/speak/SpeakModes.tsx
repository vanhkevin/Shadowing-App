"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { SceneCard } from "@/components/speak/AiTalk";
import { QuickAnswersPicker } from "@/components/speak/QuickAnswersPicker";
import { getSpeakIcon } from "@/components/speak/topic-icons";
import type { QuickTopic } from "@/data/quick-answers";
import type { LineNarration } from "@/lib/story-audio";

// Loaded when a conversation is opened.
const AiTalk = dynamic(() => import("@/components/speak/AiTalk").then((mod) => mod.AiTalk));

interface SpeakModesProps {
  topics: { topic: QuickTopic; narration: LineNarration | null }[];
  groups: { title: string; scenes: SceneCard[] }[];
}

// The two ways to practise: quick questions, or a conversation with the AI.
export function SpeakModes({ topics, groups }: SpeakModesProps) {
  const [isTalk, setIsTalk] = useState(false);
  const [scene, setScene] = useState<SceneCard | null>(null);
  return (
    <>
      <div role="group" aria-label="Ways to practise" className="sticky top-14 z-20 mt-1 grid max-w-md grid-cols-2 rounded-full bg-line/70 p-1 backdrop-blur-xl md:static md:mt-5">
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            onClick={() => setIsTalk(value)}
            aria-pressed={isTalk === value}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-3 font-semibold transition-colors ${
              isTalk === value ? "bg-surface text-ink shadow-sm dark:bg-ink/15" : "text-muted"
            }`}
          >
            <Icon name={value ? "chat" : "mic"} className="size-5 shrink-0" />
            {value ? "Talk with AI" : "Quick answers"}
          </button>
        ))}
      </div>
      {isTalk ? (
        groups.map((group) => (
          <section key={group.title} aria-label={group.title} className="mt-6">
            <h2 className="text-lg font-extrabold text-ink">{group.title}</h2>
            <ul className="stagger mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
              {group.scenes.map((item) => (
                <li key={item.slug}>
                  <button type="button" onClick={() => setScene(item)} className="card pressable flex h-full w-full flex-col items-start p-4 text-left">
                    <span className="tile size-11">
                      <Icon name={getSpeakIcon(item.slug)} className="size-6" />
                    </span>
                    <span className="mt-3 block font-extrabold leading-snug text-ink">{item.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <>
          <p className="mt-3 text-sm text-muted">Hear a question, answer at once. The ones you get stuck on come back.</p>
          <QuickAnswersPicker topics={topics} />
        </>
      )}
      {scene && <AiTalk key={scene.slug} scene={scene} onClose={() => setScene(null)} />}
    </>
  );
}
