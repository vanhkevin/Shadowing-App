"use client";

import { useEffect, useRef, useState } from "react";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { findActiveIndex } from "@/lib/lesson";
import { speak } from "@/lib/speech";
import type { StoryAudio } from "@/lib/story-audio";

const RATES = [1, 0.9, 0.75];
// After a jump the player can report a moment just before the sentence it jumped to.
const SEEK_SLACK_S = 0.05;

// Reads a list of sentences aloud from any sentence on, at one of three speeds: their recording when there is one,
// otherwise the device's voice.
export function useSentenceSpeech(sentences: string[], audio: StoryAudio | null) {
  const [spokenIndex, setSpokenIndex] = useState(-1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [rateIndex, setRateIndex] = useState(0);
  const playingRef = useRef(false);
  const { currentTime, isPlaying: isAudioPlaying, play, pause, seekTo, setRate } = useAudioPlayer(audio?.url ?? null);

  const hasStarted = isAudioPlaying || currentTime > 0;
  const hasEnded = audio !== null && currentTime >= audio.sentences[audio.sentences.length - 1].end;
  const audioIndex = audio && hasStarted && !hasEnded ? findActiveIndex(audio.sentences, currentTime + SEEK_SLACK_S) : -1;
  const active = audio ? audioIndex : spokenIndex;

  useEffect(() => () => speechSynthesis.cancel(), []);

  const stop = () => {
    playingRef.current = false;
    setIsSpeaking(false);
    speechSynthesis.cancel();
    pause();
  };

  const playFrom = (index: number, rate = RATES[rateIndex]) => {
    if (index >= sentences.length) {
      stop();
      setSpokenIndex(-1);
      if (audio) seekTo(0);
      return;
    }
    if (audio) {
      seekTo(audio.sentences[index].start);
      play();
      return;
    }
    playingRef.current = true;
    setIsSpeaking(true);
    setSpokenIndex(index);
    speak(sentences[index], "us", rate, () => {
      if (playingRef.current) playFrom(index + 1, rate);
    });
  };

  const cycleRate = () => {
    const next = (rateIndex + 1) % RATES.length;
    setRateIndex(next);
    if (audio) setRate(RATES[next]);
    else if (playingRef.current) playFrom(Math.max(active, 0), RATES[next]);
  };

  return { active, isPlaying: audio ? isAudioPlaying : isSpeaking, rate: RATES[rateIndex], playFrom, stop, cycleRate };
}
