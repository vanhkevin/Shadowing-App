"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

interface NaturalVoiceProps {
  // Where the natural recording comes from; null when there is none.
  url: string | null;
  // Reads the text with the browser's voice instead.
  onFallback: (rate: number) => void;
  onPlay: () => void;
}

const SLOW_RATE = 0.75;

function playAgain(audio: HTMLAudioElement, rate: number): Promise<void> {
  audio.currentTime = 0;
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  return audio.play();
}

// "Listen" and "Slowly" for a sentence made for this learner. The audio is only made when asked for.
export function NaturalVoice({ url, onFallback, onPlay }: NaturalVoiceProps) {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const play = async (rate: number) => {
    onPlay();
    if (!audio || !url || hasFailed) {
      onFallback(rate);
      return;
    }
    setIsLoading(true);
    try {
      await playAgain(audio, rate);
    } catch {
      setHasFailed(true);
      onFallback(rate);
    }
    setIsLoading(false);
  };

  return (
    <div className="mt-3 flex gap-2">
      <audio ref={setAudio} src={url ?? undefined} preload="none" />
      <button type="button" onClick={() => void play(1)} disabled={isLoading} className="btn-3d flex-1 py-2.5">
        <Icon name="volume" className="size-5" />
        {isLoading ? "Getting the voice…" : "Listen"}
      </button>
      <button type="button" onClick={() => void play(SLOW_RATE)} disabled={isLoading} className="btn-3d px-4 py-2.5">
        Slowly
      </button>
    </div>
  );
}
