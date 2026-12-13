"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { Words } from "@/components/TranscriptRow";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { WordLookupSheet } from "@/components/WordLookupSheet";
import { useWordLookup } from "@/hooks/useWordLookup";
import { useYouTubePlayer } from "@/hooks/useYouTubePlayer";
import type { Clip } from "@/lib/clips";

interface ClipCardProps {
  clip: Clip;
  // After the first tap, later clips start on their own as they scroll in.
  autoStart: boolean;
  onStart: () => void;
  onHeard: () => void;
}

const LOOP_GAP_MS = 700;
const STALLED_AFTER_MS = 2500;

// The clip on screen: plays its sentence on a loop until the learner swipes, taps a word or records.
export function ClipCard({ clip, autoStart, onStart, onHeard }: ClipCardProps) {
  const { containerRef, isPlaying, playSegment, pause, setRate } = useYouTubePlayer(clip.videoId, clip.start, { hideCaptions: true });
  const { openWord, sheetProps } = useWordLookup(clip.videoId, []);
  const loopTokenRef = useRef(0);
  // Shows the play button: before the first tap, when paused, or when the browser blocked autoplay.
  const [isStalled, setIsStalled] = useState(!autoStart);
  const [isSlow, setIsSlow] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTranslationShown, setIsTranslationShown] = useState(false);

  const startLoop = useCallback(async () => {
    const token = ++loopTokenRef.current;
    while (loopTokenRef.current === token) {
      await playSegment(clip.start, clip.end);
      if (loopTokenRef.current !== token) break;
      onHeard();
      await new Promise((resolve) => setTimeout(resolve, LOOP_GAP_MS));
    }
  }, [playSegment, clip.start, clip.end, onHeard]);

  const stopLoop = () => {
    loopTokenRef.current++;
    pause();
  };

  useEffect(() => {
    const tokens = loopTokenRef;
    if (autoStart) void startLoop();
    return () => {
      tokens.current++;
    };
    // Starts once when the card scrolls in; later changes to the callbacks must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isPlaying) return;
    const timer = setTimeout(() => setIsStalled(true), STALLED_AFTER_MS);
    return () => clearTimeout(timer);
  }, [isPlaying]);

  const handlePlay = () => {
    onStart();
    setIsStalled(false);
    setIsSpeaking(false);
    void startLoop();
  };

  const handleVideoTap = () => {
    if (!isPlaying) return handlePlay();
    stopLoop();
    setIsStalled(true);
  };

  const toggleSlow = () => {
    setRate(isSlow ? 1 : 0.75);
    setIsSlow(!isSlow);
  };

  const toggleSpeak = () => {
    if (!isSpeaking) {
      stopLoop();
      setIsStalled(true);
    }
    setIsSpeaking(!isSpeaking);
  };

  const handleWord = (token: string, sentence: string) => {
    if (!openWord(token, sentence)) return;
    stopLoop();
    setIsStalled(true);
  };

  const isOverlayShown = isStalled && !isPlaying;

  return (
    <>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-white/5">
        {/* The thumbnail shows until the player's iframe loads on top of it. */}
        <Image src={`https://i.ytimg.com/vi/${clip.videoId}/hqdefault.jpg`} alt="" fill priority sizes="36rem" className="object-cover" />
        <div ref={containerRef} className="pointer-events-none absolute inset-0 [&_iframe]:size-full" />
        <button type="button" onClick={handleVideoTap} aria-label={isPlaying ? "Pause" : "Play"} className="absolute inset-0 grid place-items-center">
          {isOverlayShown && (
            <span className="flex items-center gap-2 rounded-full bg-black/60 px-5 py-3 font-bold backdrop-blur">
              <Icon name="play" className="size-5" />
              {autoStart ? "Play" : "Tap to start"}
            </span>
          )}
        </button>
      </div>

      <p className="mt-5 text-2xl font-bold leading-snug sm:text-3xl">
        <Words text={clip.text} activeWord={-1} onWordClick={handleWord} />
      </p>
      {clip.translation && (
        <button type="button" onClick={() => setIsTranslationShown(!isTranslationShown)} className="mt-2 text-left text-white/60">
          {isTranslationShown ? clip.translation : "Show translation"}
        </button>
      )}
      <p className="mt-3 truncate text-xs text-white/50">
        {clip.level} · {clip.title}
      </p>

      <div className="mt-5 flex gap-2">
        <ClipAction icon="repeat" label="Again" onClick={handlePlay} />
        <ClipAction icon="headphones" label={isSlow ? "0.75×" : "Slow"} isActive={isSlow} onClick={toggleSlow} />
        <ClipAction icon="mic" label="Say it" isActive={isSpeaking} onClick={toggleSpeak} />
        <Link
          href={`/watch/${clip.videoId}?s=${clip.sentenceIndex}`}
          className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-white/10 py-2.5 text-xs font-semibold hover:bg-white/20"
        >
          <Icon name="book" className="size-5" />
          Full lesson
        </Link>
      </div>

      {isSpeaking && (
        <div className="mt-4 rounded-2xl bg-surface p-3 text-ink">
          <VoiceRecorder
            target={clip.text}
            onPlayOriginal={() => playSegment(clip.start, clip.end)}
            originalDurationSec={clip.end - clip.start}
            onBeforeRecord={stopLoop}
          />
        </div>
      )}

      {sheetProps && <WordLookupSheet {...sheetProps} />}
    </>
  );
}

interface ClipActionProps {
  icon: IconName;
  label: string;
  isActive?: boolean;
  onClick: () => void;
}

function ClipAction({ icon, label, isActive, onClick }: ClipActionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`flex flex-1 flex-col items-center gap-1 rounded-2xl py-2.5 text-xs font-semibold transition-colors ${isActive ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"}`}
    >
      <Icon name={icon} className="size-5" />
      {label}
    </button>
  );
}
