const AXIS_DAYS = [1, 8, 15, 22, 30];
const SKILLS = ["sk-listen", "sk-words", "sk-speak"];

export interface WaveDay {
  day: number;
  // Watch, read and talk, in that order.
  ticks: [boolean, boolean, boolean];
  isCurrent: boolean;
}

interface PlanWaveProps {
  days: WaveDay[];
  label: string;
}

// A steady shape that rises and falls like a recorded voice, in percent of the full height.
export function getBarHeight(index: number): number {
  const phrase = Math.abs(Math.sin(index * 0.21 + 0.5));
  const syllable = Math.abs(Math.sin(index * 1.7) * Math.cos(index * 0.63));
  return Math.round(16 + 84 * (0.35 * phrase + 0.65 * phrase * syllable + 0.12 * syllable) * 0.95);
}

// The 30 days as one sound wave: three bars a day, one for each task, coloured in when the task is done.
export function PlanWave({ days, label }: PlanWaveProps) {
  const current = days.find((day) => day.isCurrent)?.day;
  return (
    <div>
      <div role="img" aria-label={label} className="flex h-32 items-center gap-[2px] sm:h-44 sm:gap-1.5">
        {days.map(({ day, ticks, isCurrent }, d) => (
          <span key={day} className="flex h-full min-w-0 flex-1 items-center gap-px sm:gap-1">
            {ticks.map((isDone, t) => (
              <span
                key={SKILLS[t]}
                className={`${SKILLS[t]} min-w-0 flex-1 rounded-full ${isDone ? "bg-sk" : isCurrent ? "bg-sk/45" : "bg-line"} ${
                  isCurrent ? "animate-wave motion-reduce:animate-none" : ""
                }`}
                style={{ height: `${isCurrent ? [70, 100, 82][t] : getBarHeight(d * 3 + t)}%`, animationDelay: `${t * -0.4}s` }}
              />
            ))}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex gap-[2px] text-xs font-semibold text-muted sm:gap-1.5">
        {days.map(({ day }) => (
          <span key={day} className="flex min-w-0 flex-1 justify-center">
            {day === current ? (
              <span className="text-sm font-extrabold leading-4 text-ink">{day}</span>
            ) : (
              AXIS_DAYS.includes(day) && Math.abs(day - (current ?? 0)) > 1 && day
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
