"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import type { PhraseSegment } from "@/data/phrases";
import type { PhraseClip } from "@/lib/clips";

interface PhraseCardProps {
  clip: PhraseClip;
  // After the first tap, later clips start on their own as they scroll in.
  autoStart: boolean;
  onStart: () => void;
  onHeard: () => void;
}

const LOOP_GAP_MS = 900;

// Plays the audio from start to end and resolves when it gets there or is paused.
function playRange(audio: HTMLAudioElement, start: number, end: number): Promise<void> {
  audio.currentTime = start;
  return new Promise((resolve) => {
    const check = () => {
      if (audio.paused || audio.currentTime >= end) {
        if (!audio.paused) audio.pause();
        resolve();
        return;
      }
      requestAnimationFrame(check);
    };
    audio.play().then(
      () => requestAnimationFrame(check),
      () => resolve(),
    );
  });
}

// The word being said in a part at this time: -1 before it starts, its last word after it ends.
function getActiveWord(segment: PhraseSegment | undefined, time: number): number {
  if (!segment || time < segment.start || time > segment.end + 0.3) return -1;
  const index = segment.words.findIndex(([, end]) => time <= end);
  return index === -1 ? segment.words.length - 1 : index;
}

// A self-made clip: the phrase on a photo, then a short chat that uses it, on a loop like the video clips.
export function PhraseCard({ clip, autoStart, onStart, onHeard }: PhraseCardProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const loopTokenRef = useRef(0);
  const [time, setTime] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  // True for the whole loop, also in the short gap between two plays.
  const [isLooping, setIsLooping] = useState(false);
  const [isSlow, setIsSlow] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { phrase, segments } = clip;
  const duration = segments.length > 0 ? segments[segments.length - 1].end + 0.3 : 0;

  const startLoop = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    const token = ++loopTokenRef.current;
    setIsLooping(true);
    while (loopTokenRef.current === token) {
      await playRange(audio, 0, duration);
      if (loopTokenRef.current !== token || audio.currentTime < duration) break;
      onHeard();
      await new Promise((resolve) => setTimeout(resolve, LOOP_GAP_MS));
    }
    if (loopTokenRef.current === token) setIsLooping(false);
  }, [duration, onHeard]);

  const stopLoop = () => {
    loopTokenRef.current++;
    setIsLooping(false);
    audioRef.current?.pause();
  };

  useEffect(() => {
    const tokens = loopTokenRef;
    const audio = audioRef.current;
    if (autoStart) void startLoop();
    return () => {
      tokens.current++;
      audio?.pause();
    };
    // Starts once when the card scrolls in; later changes to the callbacks must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let frame = 0;
    const tick = () => {
      setTime(audioRef.current?.currentTime ?? -1);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying]);

  const handlePlay = () => {
    onStart();
    setIsSpeaking(false);
    void startLoop();
  };

  const handleImageTap = () => {
    if (isLooping) stopLoop();
    else handlePlay();
  };

  const toggleSlow = () => {
    if (audioRef.current) audioRef.current.playbackRate = isSlow ? 1 : 0.75;
    setIsSlow(!isSlow);
  };

  const toggleSpeak = () => {
    if (!isSpeaking) stopLoop();
    setIsSpeaking(!isSpeaking);
  };

  const playPhrase = async () => {
    const audio = audioRef.current;
    const first = segments[0];
    if (!audio || !first) return;
    stopLoop();
    await playRange(audio, Math.max(0, first.start - 0.05), first.end + 0.15);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={clip.audioUrl}
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-white/5">
        <Image src={clip.image} alt={clip.imageAlt} fill priority sizes="36rem" className="object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <button
          type="button"
          onClick={handleImageTap}
          aria-label={isLooping ? "Pause" : "Play"}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
        >
          <span className="text-3xl font-extrabold leading-tight sm:text-4xl">
            <Karaoke text={phrase.phrase} activeWord={getActiveWord(segments[0], time)} />
          </span>
          {!isLooping && !isPlaying && (
            <span className="flex items-center gap-2 rounded-full bg-black/60 px-5 py-2.5 text-sm font-bold backdrop-blur">
              <Icon name="play" className="size-4" />
              {autoStart ? "Play" : "Tap to start"}
            </span>
          )}
        </button>
        <p className="absolute bottom-2 right-3 max-w-[70%] truncate text-[10px] text-white/50">{clip.credit}</p>
      </div>

      <p className="mt-4 text-white/70">{phrase.meaning}</p>
      <div className="mt-4 space-y-2">
        {phrase.lines.map((line, i) => (
          <p key={i} className="flex gap-3 text-xl font-bold leading-snug sm:text-2xl">
            <span
              className={`mt-1 grid size-6 shrink-0 place-items-center rounded-full text-xs ${line.speaker === "A" ? "bg-white/15" : "bg-white/30"}`}
            >
              {line.speaker}
            </span>
            <span>
              <Karaoke text={line.text} activeWord={getActiveWord(segments[i + 1], time)} />
            </span>
          </p>
        ))}
      </div>
      <p className="mt-3 truncate text-xs text-white/50">Phrase · {clip.themeTitle}</p>

      <div className="mt-5 flex gap-2">
        <PhraseAction icon="repeat" label="Again" onClick={handlePlay} />
        <PhraseAction icon="headphones" label={isSlow ? "0.75×" : "Slow"} isActive={isSlow} onClick={toggleSlow} />
        <PhraseAction icon="mic" label="Say it" isActive={isSpeaking} onClick={toggleSpeak} />
      </div>

      {isSpeaking && (
        <div className="mt-4 rounded-2xl bg-surface p-3 text-ink">
          <VoiceRecorder
            target={phrase.phrase}
            onPlayOriginal={playPhrase}
            originalDurationSec={segments[0] ? segments[0].end - segments[0].start : 0}
            onBeforeRecord={stopLoop}
          />
        </div>
      )}
    </>
  );
}

// The words said so far stay bright; the one being said is highlighted.
function Karaoke({ text, activeWord }: { text: string; activeWord: number }) {
  let wordIndex = -1;
  return text.split(/(\s+)/).map((token, j) => {
    if (token === "" || /\s/.test(token)) return token;
    wordIndex++;
    const state =
      activeWord < 0 ? "" : wordIndex === activeWord ? "rounded-md bg-highlight text-highlight-ink" : wordIndex > activeWord ? "text-white/60" : "";
    return (
      <span key={j} className={`transition-colors duration-100 ${state}`}>
        {token}
      </span>
    );
  });
}

interface PhraseActionProps {
  icon: IconName;
  label: string;
  isActive?: boolean;
  onClick: () => void;
}

function PhraseAction({ icon, label, isActive, onClick }: PhraseActionProps) {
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
