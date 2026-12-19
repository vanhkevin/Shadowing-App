// The sound side of dubbing: puts a recording on the scene's timeline and works out how each line went.
import type { DubLine } from "@/data/dub-scenes";
import { checkDictation, tokenize, type WordResult } from "./practice";

export const DUB_SAMPLE_RATE = 24000;

export type LineTiming = "good" | "early" | "late" | "silent";

export interface LineReport {
  timing: LineTiming;
  // Seconds after (or, below zero, before) the line's start that the voice came in.
  delta: number;
  // null when the browser can't turn speech into text, or heard nothing at all.
  words: WordResult[] | null;
}

// The subtitles' own times are only this exact, so smaller differences are not worth mentioning.
const TOLERANCE_S = 0.6;
const FRAME_S = 0.02;
// A voice lasts; a click or a bump doesn't.
const MIN_VOICE_FRAMES = 4;
const FADE_S = 0.01;

export interface TimeSample {
  videoTime: number;
  recordingTime: number;
}

// How far into the recording the video's zero is. The player's clock is a little jumpy, hence the median; null when
// the video stood still for a while (loading), because then no single shift fits the whole take.
export function getRecordingShift(samples: TimeSample[]): number | null {
  if (samples.length === 0) return null;
  const shifts = samples.map((s) => s.recordingTime - s.videoTime).sort((a, b) => a - b);
  const at = (share: number) => shifts[Math.min(shifts.length - 1, Math.floor(shifts.length * share))];
  return at(0.9) - at(0.1) > 0.5 ? null : at(0.5);
}

interface MixOptions {
  shift: number;
  sceneStart: number;
  from: number;
  to: number;
}

// Copies from..to (video seconds) of a recording over the same stretch of the scene's track.
export function mixTake(
  track: Float32Array<ArrayBuffer>,
  recording: Float32Array,
  { shift, sceneStart, from, to }: MixOptions,
): Float32Array<ArrayBuffer> {
  const mixed = track.slice();
  const first = Math.max(0, Math.round((from - sceneStart) * DUB_SAMPLE_RATE));
  const last = Math.min(mixed.length, Math.round((to - sceneStart) * DUB_SAMPLE_RATE));
  const move = Math.round((shift + sceneStart) * DUB_SAMPLE_RATE);
  const fade = FADE_S * DUB_SAMPLE_RATE;
  for (let i = first; i < last; i++) {
    const edge = Math.min(1, (i - first) / fade, (last - 1 - i) / fade);
    mixed[i] = (recording[i + move] ?? 0) * edge;
  }
  return mixed;
}

function getVoicedFrames(track: Float32Array): boolean[] {
  const size = Math.round(FRAME_S * DUB_SAMPLE_RATE);
  const levels: number[] = [];
  for (let i = 0; i + size <= track.length; i += size) {
    let sum = 0;
    for (let j = i; j < i + size; j++) sum += track[j] * track[j];
    levels.push(Math.sqrt(sum / size));
  }
  const sorted = [...levels].sort((a, b) => a - b);
  const quiet = sorted[Math.floor(sorted.length * 0.1)] ?? 0;
  const loud = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
  const threshold = Math.max(0.006, quiet + (loud - quiet) * 0.15);
  return levels.map((level) => level > threshold);
}

// When the voice came in for each line. Where lines follow each other without a gap, a voice that is already talking
// belongs to the line before, so only a real pause can show an early start.
export function getLineTimings(track: Float32Array, lines: DubLine[], sceneStart: number): { timing: LineTiming; delta: number }[] {
  const voiced = getVoicedFrames(track);
  const toFrame = (time: number) => Math.round((time - sceneStart) / FRAME_S);
  return lines.map((line, i) => {
    const previousEnd = lines[i - 1]?.end ?? sceneStart;
    const from = Math.max(0, toFrame(Math.max(previousEnd, line.start - 1.5)));
    const to = Math.min(voiced.length, toFrame(line.end));
    let run = 0;
    for (let frame = from; frame < to; frame++) {
      run = voiced[frame] ? run + 1 : 0;
      if (run < MIN_VOICE_FRAMES) continue;
      const delta = sceneStart + (frame - MIN_VOICE_FRAMES + 1) * FRAME_S - line.start;
      return { timing: delta > TOLERANCE_S ? "late" : delta < -TOLERANCE_S ? "early" : "good", delta };
    }
    return { timing: "silent", delta: 0 };
  });
}

// What was heard over the whole scene, split back into its lines.
export function getLineWords(lines: DubLine[], transcript: string): (WordResult[] | null)[] {
  if (!transcript.trim()) return lines.map(() => null);
  const { words } = checkDictation(lines.map((line) => line.text).join(" "), transcript);
  let at = 0;
  return lines.map((line) => {
    const count = tokenize(line.text).length;
    at += count;
    return words.slice(at - count, at);
  });
}
