"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ClipCard } from "@/components/clips/ClipCard";
import { GapCardView } from "@/components/clips/GapCardView";
import { PhraseCard } from "@/components/clips/PhraseCard";
import { Icon } from "@/components/Icon";
import { StudyTimer } from "@/components/StudyTimer";
import type { FeedItem } from "@/lib/clips";

interface ClipsFeedProps {
  items: FeedItem[];
  // Videos: sentences from YouTube lessons. Phrases: the app's own phrase clips.
  mode: "videos" | "phrases";
}

const MILESTONE = 10;

// One sentence per screen, swiped up like a short-video feed; only the card on screen loads a player.
export function ClipsFeed({ items, mode }: ClipsFeedProps) {
  const unit = mode === "phrases" ? "phrases" : "sentences";
  const feedRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [heard, setHeard] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveIndex(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: feed, threshold: 0.6 },
    );
    feed.querySelectorAll("[data-index]").forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const markHeard = (id: string) => setHeard((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  const isMilestone = heard.size > 0 && heard.size % MILESTONE === 0;

  return (
    <div className="fixed inset-0 z-[60] bg-black text-white">
      <StudyTimer />
      <header className="absolute inset-x-0 top-0 z-10 flex items-center gap-3 bg-gradient-to-b from-black/80 to-transparent px-4 pb-6 pt-[calc(env(safe-area-inset-top)+0.75rem)]">
        <Link href="/" aria-label="Close clips" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
          <Icon name="close" className="size-5" />
        </Link>
        {/* Full loads: each tab gets a fresh mix and the other feed's player is gone. */}
        <nav aria-label="Clip type" className="flex rounded-full bg-white/10 p-1 text-sm font-bold">
          {(
            [
              ["videos", "Videos", "/clips"],
              ["phrases", "Phrases", "/clips/phrases"],
            ] as const
          ).map(([id, label, href]) => (
            <a
              key={id}
              href={href}
              aria-current={mode === id ? "page" : undefined}
              className={`rounded-full px-3 py-1 ${mode === id ? "bg-white text-black" : "text-white/70 hover:text-white"}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <p
          aria-live="polite"
          className={`ml-auto rounded-full px-3 py-1 text-sm font-semibold tabular-nums transition-colors ${isMilestone ? "sk-review bg-sk text-black" : "bg-white/10"}`}
        >
          {isMilestone ? `${heard.size} ${unit} heard!` : `${heard.size} heard`}
        </p>
      </header>

      <div ref={feedRef} className="h-dvh snap-y snap-mandatory overflow-y-scroll overscroll-contain [scrollbar-width:none]">
        {items.map((item, i) => (
          <section key={item.id} data-index={i} className="relative flex h-dvh snap-start snap-always flex-col justify-center px-4 pb-10 pt-20">
            <div className="mx-auto w-full max-w-xl">
              {item.kind === "gap" ? (
                <GapCardView card={item} />
              ) : item.kind === "phrase" ? (
                i === activeIndex ? (
                  <PhraseCard clip={item} autoStart={hasStarted} onStart={() => setHasStarted(true)} onHeard={() => markHeard(item.id)} />
                ) : (
                  <PhrasePreview image={item.image} text={item.phrase.phrase} />
                )
              ) : i === activeIndex ? (
                <ClipCard clip={item} autoStart={hasStarted} onStart={() => setHasStarted(true)} onHeard={() => markHeard(item.id)} />
              ) : (
                <ClipPreview videoId={item.videoId} text={item.text} />
              )}
            </div>
            {i === 0 && (
              <p className="absolute inset-x-0 bottom-4 text-center text-xs text-white/50">
                Swipe up for the next {unit === "phrases" ? "phrase" : "sentence"}
              </p>
            )}
          </section>
        ))}
        <section data-index={items.length} className="flex h-dvh snap-start flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-2xl font-bold">
            You heard {heard.size} {unit}
          </p>
          <p className="text-white/70">
            {mode === "phrases" ? "Each phrase comes with a short chat that uses it." : "Every clip is a real sentence from a lesson."} Want another
            mix?
          </p>
          {/* A full load picks a new random mix on the server. */}
          <a href={mode === "phrases" ? "/clips/phrases" : "/clips"} className="rounded-full bg-white px-6 py-3 font-bold text-black">
            More clips
          </a>
          <Link href="/" className="text-sm text-white/70 underline">
            Back to Home
          </Link>
        </section>
      </div>
    </div>
  );
}

function ClipPreview({ videoId, text }: { videoId: string; text: string }) {
  return (
    <>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-white/5">
        <Image src={`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`} alt="" fill sizes="42rem" className="object-cover opacity-60" />
      </div>
      <p className="mt-5 text-2xl font-bold leading-snug text-white/40">{text}</p>
    </>
  );
}

function PhrasePreview({ image, text }: { image: string; text: string }) {
  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-white/5 px-6 text-center">
      <Image src={image} alt="" fill sizes="42rem" className="object-cover opacity-40" />
      <p className="relative text-3xl font-extrabold text-white/50">{text}</p>
    </div>
  );
}
