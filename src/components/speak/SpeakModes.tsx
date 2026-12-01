"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { SceneCard } from "@/components/speak/AiTalk";
import { QuickAnswersPicker } from "@/components/speak/QuickAnswersPicker";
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
      <div role="group" aria-label="Ways to practise" className="mt-6 grid max-w-md grid-cols-2 gap-2">
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            onClick={() => setIsTalk(value)}
            aria-pressed={isTalk === value}
            className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2.5 font-semibold text-ink ${
              isTalk === value ? "border-brand bg-brand-soft" : "border-line bg-surface"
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
            <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.scenes.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => setScene(item)}
                    className="pressable flex w-full items-center gap-4 rounded-3xl border border-line bg-surface p-4 text-left hover:border-brand"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                      <Icon name="chat" className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1 font-extrabold text-ink">{item.title}</span>
                    <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <>
          <p className="mt-4 max-w-2xl text-muted">
            Hear a question, answer at once, then compare with a model answer. Five minutes a day, on any topic. The questions you get
            stuck on come back first next time.
          </p>
          <QuickAnswersPicker topics={topics} />
        </>
      )}
      {scene && <AiTalk key={scene.slug} scene={scene} onClose={() => setScene(null)} />}
    </>
  );
}
