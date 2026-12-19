import type { DubLine, DubScene } from "@/data/dub-scenes";
import { getSceneRange } from "@/data/dub-scenes";
import type { LineReport } from "@/lib/dub";

// How long each word takes isn't in the subtitles, so a line's time is shared out by word length.
function getWordStarts(line: DubLine): { text: string; start: number }[] {
  const words = line.text.split(" ");
  const weights = words.map((word) => word.length + 1);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let passed = 0;
  return words.map((text, i) => {
    const start = line.start + ((line.end - line.start) * passed) / total;
    passed += weights[i];
    return { text, start };
  });
}

interface DubSubtitlesProps {
  lines: DubLine[];
  time: number;
  isRunning: boolean;
}

// The line to say now, filling up word by word, with the next one under it.
export function DubSubtitles({ lines, time, isRunning }: DubSubtitlesProps) {
  const found = lines.findIndex((line) => time < line.end);
  const index = isRunning ? (found === -1 ? lines.length - 1 : found) : 0;
  const line = lines[index];
  const wait = line.start - time;
  const isWaiting = isRunning && wait > 0;
  return (
    <div className="card flex min-h-40 flex-col justify-center p-4 text-center">
      <p aria-hidden="true" className="h-5 font-mono text-sm font-bold text-accent">
        {isWaiting && wait <= 3.2 ? Math.max(1, Math.ceil(wait)) : ""}
      </p>
      <p lang="en" className="text-2xl font-extrabold leading-snug">
        {getWordStarts(line).map((word, i) => (
          <span key={i} className={isRunning && time >= word.start ? "text-accent" : isWaiting ? "text-muted" : "text-ink"}>
            {word.text}{" "}
          </span>
        ))}
      </p>
      <p lang="en" className="mt-2 min-h-6 text-muted">
        {lines[index + 1]?.text}
      </p>
    </div>
  );
}

interface DubTimelineProps {
  scene: DubScene;
  time: number;
  reports: LineReport[] | null;
}

// Where the lines sit in the scene, and where the picture is now.
export function DubTimeline({ scene, time, reports }: DubTimelineProps) {
  const { start, end } = getSceneRange(scene);
  const toPercent = (at: number) => Math.min(100, Math.max(0, ((at - start) / (end - start)) * 100));
  return (
    <div aria-hidden="true" className="relative h-4">
      <div className="absolute inset-x-0 top-1.5 h-1 rounded-full bg-line" />
      {scene.lines.map((line, i) => (
        <span
          key={line.start}
          className={`absolute top-0.5 h-3 rounded-sm border-r-2 border-cream ${!reports ? "bg-brand/30" : reports[i].timing === "good" ? "bg-brand" : "bg-accent"}`}
          style={{ left: `${toPercent(line.start)}%`, width: `${toPercent(line.end) - toPercent(line.start)}%` }}
        />
      ))}
      <span className="absolute -top-0.5 h-5 w-1 -translate-x-1/2 rounded-full bg-accent" style={{ left: `${toPercent(time)}%` }} />
    </div>
  );
}
