"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { SceneCard } from "@/components/speak/AiTalk";
import type { QuickTopic } from "@/data/quick-answers";
import { useLeave } from "@/hooks/useLeave";
import type { LineNarration } from "@/lib/story-audio";

// Focus screens draw on document.body, so only in the browser.
const AiTalk = dynamic(() => import("@/components/speak/AiTalk").then((mod) => mod.AiTalk), { ssr: false });
const TopicPractice = dynamic(() => import("@/components/speak/TopicPractice").then((mod) => mod.TopicPractice), { ssr: false });

// Next.js keeps a page it leaves, hidden, and shows it again as it was. A situation or topic opened again starts
// fresh instead: each showing is a new visit.
function useVisit(): number {
  const [visit, setVisit] = useState(0);
  // Effects run again each time the page is shown.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setVisit((before) => before + 1), []);
  return visit;
}

interface TalkScreenProps {
  scene: SceneCard;
  // The page it belongs to: a situation's list, or the 30-day plan.
  parentHref?: string;
}

// A conversation with the AI on its own page; closing it goes back to where it was opened.
export function TalkScreen({ scene, parentHref = "/speak" }: TalkScreenProps) {
  const leave = useLeave();
  const visit = useVisit();
  if (visit === 0) return null;
  return <AiTalk key={`${scene.slug}-${visit}`} scene={scene} onClose={() => leave(parentHref)} />;
}

interface TopicScreenProps {
  topic: QuickTopic;
  narration: LineNarration | null;
  chat: SceneCard;
}

// A topic on its own page (/speak/topics/...); closing it goes back to the list.
export function TopicScreen({ topic, narration, chat }: TopicScreenProps) {
  const leave = useLeave();
  const visit = useVisit();
  if (visit === 0) return null;
  return <TopicPractice key={`${topic.slug}-${visit}`} topic={topic} narration={narration} chat={chat} onClose={() => leave("/speak")} />;
}
