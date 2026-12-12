import { Icon } from "@/components/Icon";
import { ShareStreakButton } from "@/components/ShareStreakButton";
import type { Streak } from "@/lib/user-data";

const MILESTONES = [3, 7, 14, 30, 60, 100, 365];

function Flame({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2c1 3.5-1.5 5.5-1.5 8a2.5 2.5 0 0 0 5 0c0-1-.3-1.8-.8-2.6C17.8 9 20 12 20 15a8 8 0 1 1-16 0c0-4.6 4.4-7.4 8-13z" />
    </svg>
  );
}

interface StreakCardProps {
  streak: Streak;
}

export function StreakCard({ streak }: StreakCardProps) {
  const next = MILESTONES.find((m) => m > streak.days) ?? streak.days + 1;
  const isBest = streak.days > 0 && streak.days >= streak.longest;

  return (
    <section aria-label="Streak" className="card animate-fade-up p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex shrink-0 items-center gap-1">
          <Flame className={`size-8 ${streak.days > 0 ? "text-accent" : "text-muted/50"}`} />
          <div>
            <p className="text-3xl font-extrabold leading-none text-ink">{streak.days}</p>
            <p className="mt-0.5 text-xs font-semibold text-muted">day streak</p>
          </div>
        </div>
        <ol className="sk-review flex min-w-0 flex-1 justify-between gap-0.5" aria-label="This week">
          {streak.week.map((d) => (
            <li key={d.day} className="flex flex-col items-center gap-1">
              <span
                aria-label={`${d.day}${d.studied ? " studied" : ""}`}
                className={`grid size-7 place-items-center rounded-full ${
                  d.studied ? "bg-sk text-white dark:text-black" : d.isFuture ? "border border-dashed border-line" : "bg-line/70"
                } ${d.isToday ? "ring-2 ring-ink ring-offset-2 ring-offset-surface" : ""}`}
              >
                {d.studied && <Icon name="check" className="size-4" />}
              </span>
              <span className={`text-[11px] font-bold ${d.isToday ? "text-ink" : "text-muted"}`}>{d.label}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-ink">
          {streak.hasStudiedToday
            ? `${next - streak.days} more day${next - streak.days === 1 ? "" : "s"} to ${next}`
            : streak.days > 0
              ? "Study today to keep your streak"
              : "Watch a lesson to start a streak"}
        </span>
        <span className="flex shrink-0 items-center gap-3">
          {streak.days >= 2 && <ShareStreakButton days={streak.days} />}
          {isBest && <span className="shrink-0 rounded-full bg-highlight px-2 py-0.5 text-xs font-bold text-highlight-ink">Personal best</span>}
        </span>
      </div>
    </section>
  );
}
