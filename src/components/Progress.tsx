interface ProgressBarProps {
  value: number;
  max: number;
  label: string;
}

// A labelled bar in the skill colour of its parent (.sk-*), or the brand colour outside one.
export function ProgressBar({ value, max, label }: ProgressBarProps) {
  const percent = max > 0 ? Math.round((Math.min(value, max) / max) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between gap-3 text-xs font-semibold text-muted">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-[var(--sk,var(--brand))] transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

interface ProgressRingProps {
  value: number;
  max: number;
  // The big number in the middle and the small line under it.
  center: string;
  caption: string;
  label: string;
}

export function ProgressRing({ value, max, center, caption, label }: ProgressRingProps) {
  const radius = 42;
  const length = 2 * Math.PI * radius;
  const ratio = max > 0 ? Math.min(value / max, 1) : 0;
  return (
    <div className="relative size-28 shrink-0" role="img" aria-label={label}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" strokeWidth="9" className="stroke-line" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          className="stroke-brand transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - ratio)}
        />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="text-3xl font-extrabold leading-none text-ink">{center}</span>
        <span className="mt-0.5 text-xs font-semibold text-muted">{caption}</span>
      </div>
    </div>
  );
}
