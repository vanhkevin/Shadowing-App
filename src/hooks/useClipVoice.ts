"use client";

import { useEffect, useRef } from "react";
import { browserVoice, type Voice } from "@/hooks/useLinePlayer";
import type { WordClip } from "@/lib/vocab-path";

const CHECK_MS = 40;

function playClip(audio: HTMLAudioElement, clip: WordClip, rate: number): Promise<void> {
  // Another recording starts at the clip's place, not at its beginning.
  if (!audio.src.startsWith(clip.url)) audio.src = `${clip.url}#t=${clip.start.toFixed(2)}`;
  else audio.currentTime = clip.start;
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  return audio.play();
}

// Plays single words and sentences out of several recordings; what isn't recorded is read by the browser's voice.
export function useClipVoice(clips: Record<string, WordClip>): Voice {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    audioRef.current?.pause();
    browserVoice.stop();
  };

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
      audioRef.current?.pause();
      browserVoice.stop();
    },
    [],
  );

  const say = (text: string, done?: () => void, rate = 1) => {
    stop();
    const clip = clips[text];
    if (!clip) {
      browserVoice.say(text, done, rate);
      return;
    }
    const audio = audioRef.current ?? new Audio();
    audioRef.current = audio;
    const timer = setInterval(() => {
      if (timerRef.current !== timer) return;
      if (audio.readyState < 2 || audio.currentTime < clip.end) return;
      clearInterval(timer);
      timerRef.current = null;
      audio.pause();
      done?.();
    }, CHECK_MS);
    timerRef.current = timer;
    playClip(audio, clip, rate).catch((error: unknown) => {
      if (timerRef.current !== timer || (error instanceof DOMException && error.name === "AbortError")) return;
      clearInterval(timer);
      timerRef.current = null;
      browserVoice.say(text, done, rate);
    });
  };

  return { say, stop };
}
