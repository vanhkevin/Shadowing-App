"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRecorder } from "@/hooks/useRecorder";
import { useYouTubePlayer } from "@/hooks/useYouTubePlayer";
import { getSceneRange, type DubScene } from "@/data/dub-scenes";
import { DUB_SAMPLE_RATE, getLineTimings, getLineWords, getRecordingShift, mixTake, type LineReport, type TimeSample } from "@/lib/dub";
import type { WordResult } from "@/lib/practice";

export type DubPhase = "idle" | "watching" | "recording" | "working" | "replaying";

const SAMPLE_MS = 50;
// A single line starts a little before it, long enough for the countdown.
const LINE_LEAD_IN_S = 3;
const LINE_TAIL_S = 0.6;
// How far the voice may drift from the picture before it is put back in step.
const MAX_DRIFT_S = 0.25;

async function decodeRecording(blob: Blob): Promise<Float32Array> {
  const context = new OfflineAudioContext(1, 1, DUB_SAMPLE_RATE);
  return (await context.decodeAudioData(await blob.arrayBuffer())).getChannelData(0);
}

// The picture, the microphone and the take for one scene. The take never leaves the device.
export function useDub(scene: DubScene) {
  const { lines } = scene;
  const range = getSceneRange(scene);
  const video = useYouTubePlayer(scene.videoId, range.start, { hideCaptions: true });
  const { playSegment, pause, setMuted, setRate, getPlayerTime } = video;
  const recorder = useRecorder({ transcribe: true });

  const [phase, setPhase] = useState<DubPhase>("idle");
  const [track, setTrack] = useState<Float32Array<ArrayBuffer> | null>(null);
  const [savedWords, setSavedWords] = useState<(WordResult[] | null)[]>(() => lines.map(() => null));
  // The line being recorded on its own, or null for the whole scene.
  const [target, setTarget] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Goes up whenever something new starts or everything stops, so work left over from before can tell.
  const runRef = useRef(0);
  const audioRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Speech recognition can send its last words after the recording has stopped, so the newest take's words are read
  // from the live transcript until the next take begins.
  const takeWords = getLineWords(target === null ? lines : [lines[target]], recorder.transcript);
  const words = savedWords.map((saved, i) => (target === null ? takeWords[i] : i === target ? takeWords[0] : saved));
  const timings = useMemo(() => track && getLineTimings(track, lines, range.start), [track, lines, range.start]);
  const reports: LineReport[] | null = timings && timings.map((timing, i) => ({ ...timing, words: words[i] }));

  const quiet = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    void audioRef.current?.close();
    audioRef.current = null;
  }, []);

  useEffect(
    () => () => {
      runRef.current++;
      quiet();
      setPhase("idle");
    },
    [quiet],
  );

  const cancel = () => {
    runRef.current++;
    quiet();
    recorder.stop();
    pause();
    setPhase("idle");
  };

  const playOriginal = async (start: number, end: number, rate = 1) => {
    cancel();
    const run = runRef.current;
    setMuted(false);
    setRate(rate);
    setPhase("watching");
    await playSegment(start, end);
    if (run === runRef.current) setPhase("idle");
  };

  const watch = () => playOriginal(range.start, range.end);

  const record = async (index: number | null) => {
    cancel();
    const run = runRef.current;
    const isStale = () => run !== runRef.current;
    const from = index === null ? range.start : Math.max(0, lines[index].start - LINE_LEAD_IN_S);
    const to = index === null ? range.end : lines[index].end + LINE_TAIL_S;
    setError(null);
    setSavedWords(words);
    setTarget(index);
    setMuted(true);
    setRate(1);
    setPhase("recording");

    let saveBlob: (blob: Blob) => void = () => {};
    const recorded = new Promise<Blob>((resolve) => {
      saveBlob = resolve;
    });
    const hasStarted = await recorder.start(saveBlob);
    if (isStale()) return recorder.stop();
    if (!hasStarted) return setPhase("idle");

    // Where the picture was at each moment of the recording, counted only while it really moved.
    const startedAt = performance.now();
    const samples: TimeSample[] = [];
    let last = getPlayerTime();
    timerRef.current = setInterval(() => {
      const videoTime = getPlayerTime();
      const isMoving = videoTime !== null && last !== null && videoTime > last && videoTime - last < 1;
      last = videoTime;
      if (isMoving && videoTime >= from && videoTime <= to) samples.push({ videoTime, recordingTime: (performance.now() - startedAt) / 1000 });
    }, SAMPLE_MS);

    await playSegment(from, to);
    if (isStale()) return;
    quiet();
    recorder.stop();
    setPhase("working");
    try {
      const recording = await decodeRecording(await recorded);
      if (isStale()) return;
      const shift = getRecordingShift(samples);
      if (shift === null) {
        setError("The video stopped for a moment, so your voice wouldn't fit the picture. Please record again.");
      } else {
        const base = track ?? new Float32Array(Math.ceil((range.end - range.start) * DUB_SAMPLE_RATE));
        const part = index === null ? range : { start: lines[index - 1]?.end ?? range.start, end: lines[index + 1]?.start ?? range.end };
        setTrack(mixTake(base, recording, { shift, sceneStart: range.start, from: part.start, to: part.end }));
      }
    } catch {
      if (isStale()) return;
      setError("Your browser couldn't read the recording. Please try again.");
    }
    setPhase("idle");
  };

  // The silent picture with the learner's voice, which waits for the picture and is put back in step if it slips.
  const replay = async () => {
    if (!track) return;
    cancel();
    const run = runRef.current;
    setMuted(true);
    setRate(1);
    setPhase("replaying");
    const context = new AudioContext();
    audioRef.current = context;
    void context.resume();
    const buffer = context.createBuffer(1, track.length, DUB_SAMPLE_RATE);
    buffer.copyToChannel(track, 0);
    let voice: { source: AudioBufferSourceNode; zeroAt: number } | null = null;
    let last = getPlayerTime();
    timerRef.current = setInterval(() => {
      const time = getPlayerTime();
      if (time === null) return;
      const isMoving = last !== null && time > last && time - last < 1;
      last = time;
      const at = time - range.start;
      if (!isMoving || at < 0 || at >= buffer.duration) return;
      if (voice && Math.abs(context.currentTime - voice.zeroAt - at) < MAX_DRIFT_S) return;
      voice?.source.stop();
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      source.start(0, at);
      voice = { source, zeroAt: context.currentTime - at };
    }, SAMPLE_MS);
    await playSegment(range.start, range.end);
    if (run !== runRef.current) return;
    quiet();
    setPhase("idle");
  };

  return { video, phase, target, reports, error: error ?? recorder.error, cancel, watch, playOriginal, record, replay };
}
