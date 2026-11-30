"use client";

import { useState } from "react";
import { browserVoice } from "@/hooks/useLinePlayer";

// A moment of silence. Phones only let a page play sound later if it played something during a tap.
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

function playUrl(audio: HTMLAudioElement, url: string, rate: number): Promise<void> {
  if (audio.getAttribute("src") !== url) audio.src = url;
  audio.currentTime = 0;
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  return audio.play();
}

// Says the AI's lines in the natural voice, or the browser's when that has run out. Render <audio {...audioProps} /> once.
export function useTalkVoice() {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hasRunOut, setHasRunOut] = useState(false);

  const stop = () => {
    audio?.pause();
    browserVoice.stop();
    setIsSpeaking(false);
  };

  const sayInBrowser = (text: string, rate: number) => {
    setIsSpeaking(true);
    browserVoice.say(text, () => setIsSpeaking(false), rate);
  };

  const say = async (line: { text: string; sayUrl: string | null }, rate = 1) => {
    stop();
    if (!audio || !line.sayUrl || hasRunOut) {
      sayInBrowser(line.text, rate);
      return;
    }
    setIsSpeaking(true);
    try {
      await playUrl(audio, line.sayUrl, rate);
    } catch (error) {
      // Stopped, or another line took over, before it began.
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (!(error instanceof DOMException && error.name === "NotAllowedError")) setHasRunOut(true);
      sayInBrowser(line.text, rate);
    }
  };

  // Call during a tap.
  const unlock = () => {
    if (audio) void playUrl(audio, SILENCE, 1).catch(() => {});
    window.speechSynthesis?.speak(new SpeechSynthesisUtterance(""));
  };

  const audioProps = { ref: setAudio, preload: "none" as const, onEnded: () => setIsSpeaking(false) };
  return { say, stop, unlock, isSpeaking, audioProps };
}
