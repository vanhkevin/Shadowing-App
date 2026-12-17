"use client";

import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/speech";

const RATES = [1, 0.9, 0.75];

// Reads a list of sentences aloud in the device's voice, from any sentence on, at one of three speeds.
export function useSentenceSpeech(sentences: string[]) {
  const [active, setActive] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rateIndex, setRateIndex] = useState(0);
  const playingRef = useRef(false);

  useEffect(() => () => speechSynthesis.cancel(), []);

  const stop = () => {
    playingRef.current = false;
    setIsPlaying(false);
    speechSynthesis.cancel();
  };

  const playFrom = (index: number, rate = RATES[rateIndex]) => {
    if (index >= sentences.length) {
      stop();
      setActive(-1);
      return;
    }
    playingRef.current = true;
    setIsPlaying(true);
    setActive(index);
    speak(sentences[index], "us", rate, () => {
      if (playingRef.current) playFrom(index + 1, rate);
    });
  };

  const cycleRate = () => {
    const next = (rateIndex + 1) % RATES.length;
    setRateIndex(next);
    if (playingRef.current) playFrom(Math.max(active, 0), RATES[next]);
  };

  return { active, isPlaying, rate: RATES[rateIndex], playFrom, stop, cycleRate };
}
