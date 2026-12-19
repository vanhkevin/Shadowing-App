import { Icon } from "@/components/Icon";
import type { DubLine } from "@/data/dub-scenes";
import type { LineReport } from "@/lib/dub";

function getTimingLabel({ timing, delta }: LineReport): string {
  if (timing === "good") return "On time";
  if (timing === "silent") return "Not heard";
  return `${Math.abs(delta).toFixed(1)}s ${timing}`;
}

interface DubReportProps {
  lines: DubLine[];
  reports: LineReport[];
  isBusy: boolean;
  onRedo: (index: number) => void;
}

// How each line went, with a way to record just that one again.
export function DubReport({ lines, reports, isBusy, onRedo }: DubReportProps) {
  const onTime = reports.filter((report) => report.timing === "good").length;
  const hasWords = reports.some((report) => report.words?.some((word) => !word.isCorrect));
  return (
    <div>
      <h2 className="text-lg font-extrabold text-ink">
        {onTime} of {lines.length} lines on time
      </h2>
      {hasWords && <p className="text-sm text-muted">Underlined words weren&apos;t heard clearly.</p>}
      <ol className="mt-3 space-y-2">
        {lines.map((line, i) => {
          const report = reports[i];
          return (
            <li key={line.start} className="card flex items-center gap-3 p-3">
              <div className="min-w-0 flex-1">
                <p className={`text-xs font-bold ${report.timing === "good" ? "text-brand" : "text-accent"}`}>{getTimingLabel(report)}</p>
                <p lang="en" className="font-semibold text-ink">
                  {report.words
                    ? report.words.map((word, k) => (
                        <span key={k} className={word.isCorrect ? "" : "text-accent underline decoration-dotted"}>
                          {word.text}{" "}
                        </span>
                      ))
                    : line.text}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRedo(i)}
                disabled={isBusy}
                aria-label={`Record line ${i + 1} again`}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-ink disabled:opacity-40"
              >
                <Icon name="mic" className="size-5" />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
