import { StatTile } from "@/components/StatTile";
import type { MonthlyStudy, StudyStats } from "@/lib/user-data";

interface Badge {
  label: string;
  hint: string;
  isEarned: boolean;
}

function getBadges(stats: StudyStats, longestStreak: number): Badge[] {
  return [
    { label: "First lesson", hint: "Finish 1 lesson", isEarned: stats.lessonsCompleted >= 1 },
    { label: "3-day streak", hint: "Study 3 days in a row", isEarned: longestStreak >= 3 },
    { label: "Week warrior", hint: "Study 7 days in a row", isEarned: longestStreak >= 7 },
    { label: "Month of English", hint: "Study 30 days in a row", isEarned: longestStreak >= 30 },
    { label: "100 days", hint: "Study 100 days in a row", isEarned: longestStreak >= 100 },
    { label: "10 lessons", hint: "Finish 10 lessons", isEarned: stats.lessonsCompleted >= 10 },
    { label: "50 lessons", hint: "Finish 50 lessons", isEarned: stats.lessonsCompleted >= 50 },
    { label: "Word collector", hint: "Save 50 words", isEarned: stats.wordsSaved >= 50 },
    { label: "Memory master", hint: "Master 25 words", isEarned: stats.wordsMastered >= 25 },
    { label: "10 hours", hint: "Study 10 hours in total", isEarned: stats.totalMinutes >= 600 },
  ];
}

const DAY_LABELS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];

function getCellClass(minutes: number, goal: number, isFuture: boolean): string {
  if (isFuture) return "bg-transparent";
  if (minutes === 0) return "bg-line";
  if (minutes >= goal) return "bg-brand";
  if (minutes >= goal / 2) return "bg-brand/60";
  return "bg-brand/30";
}

export function formatHours(minutes: number): string {
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

function formatMonth(month: string, style: "short" | "long"): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", { month: style, ...(style === "long" ? { year: "numeric" } : {}), timeZone: "UTC" });
}

// Hours studied in each of the last 12 months, this month first and largest.
export function StudyTimeCard({ study }: { study: MonthlyStudy }) {
  const months = study.months.map((m) => ({ ...m, minutes: Math.floor(m.seconds / 60) }));
  const current = months.at(-1);
  const previous = months.at(-2);
  if (!current) return null;
  const top = Math.max(60, ...months.map((m) => m.minutes)) * 1.1;
  const perDay = current.days > 0 ? Math.round(current.minutes / current.days) : 0;
  const since = study.firstDay ? formatMonth(study.firstDay.slice(0, 7), "long") : null;

  return (
    <section className="card p-5 sm:p-6" aria-labelledby="study-time-title">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id="study-time-title" className="font-extrabold text-ink">
            Study time
          </h2>
          <p className="text-sm text-muted">{formatMonth(current.month, "long").split(" ")[0]}</p>
          <p className="mt-1 text-4xl font-extrabold tabular-nums text-ink">{formatHours(current.minutes)}</p>
          <p className="mt-1 text-sm text-muted">
            {current.days === 0
              ? "No study yet this month."
              : `${current.days} ${current.days === 1 ? "day" : "days"} · about ${perDay} min per study day`}
          </p>
        </div>
        {previous && (
          <p className="text-sm text-muted">
            {formatMonth(previous.month, "long").split(" ")[0]}: <span className="font-bold text-ink">{formatHours(previous.minutes)}</span>
          </p>
        )}
      </div>

      <div className="relative mt-6 h-36">
        <ol className="relative flex h-full items-end gap-1.5 sm:gap-2" aria-label="Study time per month, last 12 months">
          {months.map((m, i) => {
            const isCurrent = m === current;
            // Tooltips of the outer bars open inwards so they stay on screen.
            const tipSide = i < 3 ? "left-0" : i >= months.length - 4 ? "right-0" : "";
            return (
              <li
                key={m.month}
                tabIndex={0}
                aria-label={`${formatMonth(m.month, "long")}: ${formatHours(m.minutes)}, ${m.days} days`}
                className="group relative flex h-full flex-1 items-end justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span
                  className={`w-full max-w-10 rounded-t-[4px] ${m.minutes === 0 ? "bg-line" : isCurrent ? "bg-brand" : "bg-brand/45"}`}
                  style={{ height: m.minutes > 0 ? `max(4px, ${(m.minutes / top) * 100}%)` : "2px" }}
                />
                <span
                  className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-xs font-semibold text-cream group-hover:block group-focus:block ${tipSide}`}
                >
                  {formatMonth(m.month, "long")} · {formatHours(m.minutes)} · {m.days} {m.days === 1 ? "day" : "days"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <ol className="mt-2 flex gap-1.5 text-center text-xs font-semibold text-muted sm:gap-2" aria-hidden="true">
        {months.map((m) => (
          <li key={m.month} className={`flex-1 ${m === current ? "text-ink" : ""}`}>
            <span className="sm:hidden">{formatMonth(m.month, "short").charAt(0)}</span>
            <span className="hidden sm:inline">{formatMonth(m.month, "short")}</span>
          </li>
        ))}
      </ol>

      {since && (
        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">
          All time: <span className="font-bold text-ink">{formatHours(Math.floor(study.totalSeconds / 60))}</span> since {since}
        </p>
      )}
    </section>
  );
}

// The learner's totals as four tiles.
export function StudyTotals({ stats }: { stats: StudyStats }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Study time" value={formatHours(stats.totalMinutes)} icon="calendar" />
      <StatTile label="Days studied" value={stats.activeDays} icon="check" skill="sk-review" />
      <StatTile label="Lessons finished" value={stats.lessonsCompleted} icon="play" skill="sk-listen" />
      <StatTile label="Words mastered" value={`${stats.wordsMastered}/${stats.wordsSaved}`} icon="cards" skill="sk-words" />
    </dl>
  );
}

function formatDay(day: string, style: "short" | "long"): string {
  const date = new Date(`${day}T00:00:00Z`);
  return style === "short"
    ? date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" })
    : date.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

// Minutes on each of the last seven days, against the daily goal.
export function WeekChart({ stats, goalMinutes }: { stats: StudyStats; goalMinutes: number }) {
  const days = stats.calendar.filter((d) => !d.isFuture).slice(-7);
  const top = Math.max(goalMinutes, ...days.map((d) => d.minutes)) * 1.15;
  const goalMet = days.filter((d) => d.minutes >= goalMinutes).length;
  return (
    <section className="card p-5" aria-labelledby="week-chart-title">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div>
          <h2 id="week-chart-title" className="font-extrabold text-ink">
            Last 7 days
          </h2>
          <p className="text-sm text-muted">Minutes a day · goal met on {goalMet} of 7 days</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-muted">
          <span className="w-5 border-t-2 border-dashed border-muted/60" aria-hidden="true" />
          Goal {goalMinutes} min
        </span>
      </div>
      <div className="relative mt-5 h-44">
        <div className="absolute inset-x-0 border-t-2 border-dashed border-muted/50" style={{ bottom: `${(goalMinutes / top) * 100}%` }} aria-hidden="true" />
        <ol className="relative flex h-full items-end gap-2" aria-label="Minutes studied per day, last 7 days">
          {days.map((d) => (
            <li
              key={d.day}
              tabIndex={0}
              aria-label={`${formatDay(d.day, "long")}: ${d.minutes} minutes`}
              className="group relative flex h-full flex-1 items-end justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <span
                className={`w-full max-w-10 rounded-t-[4px] ${d.minutes >= goalMinutes ? "bg-brand" : "bg-brand/45"}`}
                style={{ height: d.minutes > 0 ? `max(4px, ${(d.minutes / top) * 100}%)` : "0" }}
              />
              <span className="pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-xs font-semibold text-cream group-hover:block group-focus:block">
                {formatDay(d.day, "long")} · {d.minutes} min
              </span>
            </li>
          ))}
        </ol>
      </div>
      <ol className="mt-2 flex gap-2 text-center text-xs font-semibold text-muted" aria-hidden="true">
        {days.map((d) => (
          <li key={d.day} className="flex-1">
            {formatDay(d.day, "short")}
          </li>
        ))}
      </ol>
    </section>
  );
}

// Each day of the last 12 weeks, shaded by how much of the goal was met.
export function StudyCalendar({ stats, goalMinutes }: { stats: StudyStats; goalMinutes: number }) {
  const weeks = Array.from({ length: stats.calendar.length / 7 }, (_, w) => stats.calendar.slice(w * 7, w * 7 + 7));
  return (
    <section className="card p-5" aria-labelledby="calendar-title">
      <h2 id="calendar-title" className="font-extrabold text-ink">
        Last 12 weeks
      </h2>
      <p className="text-sm text-muted">Every square is a day</p>
      <div className="mt-4 flex gap-2">
        <ol className="grid grid-rows-7 gap-1 text-[10px] font-semibold text-muted" aria-hidden="true">
          {DAY_LABELS.map((label, i) => (
            <li key={i} className="flex h-3.5 items-center sm:h-4">
              {label}
            </li>
          ))}
        </ol>
        <ol className="flex flex-1 justify-between gap-1" aria-label="Minutes studied per day, last 12 weeks">
          {weeks.map((week) => (
            <li key={week[0].day}>
              <ol className="grid grid-rows-7 gap-1">
                {week.map((d) => (
                  <li
                    key={d.day}
                    title={d.isFuture ? undefined : `${formatDay(d.day, "long")}: ${d.minutes} min`}
                    aria-label={d.isFuture ? undefined : `${formatDay(d.day, "long")}: ${d.minutes} minutes`}
                    className={`size-3.5 rounded-[4px] sm:size-4 ${getCellClass(d.minutes, goalMinutes, d.isFuture)}`}
                  />
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-muted" aria-hidden="true">
        <span>Less</span>
        {["bg-line", "bg-brand/30", "bg-brand/60", "bg-brand"].map((c) => (
          <span key={c} className={`size-3 rounded-[3px] ${c}`} />
        ))}
        <span>Goal met</span>
      </div>
    </section>
  );
}

export function StudyBadges({ stats, longestStreak }: { stats: StudyStats; longestStreak: number }) {
  const badges = getBadges(stats, longestStreak);
  const earnedCount = badges.filter((b) => b.isEarned).length;
  return (
    <section className="card p-5" aria-labelledby="badges-title">
      <h2 id="badges-title" className="font-extrabold text-ink">
        Badges · {earnedCount}/{badges.length}
      </h2>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {badges.map((b) => (
          <li
            key={b.label}
            className={`rounded-2xl border p-3 text-center ${b.isEarned ? "border-accent/40 bg-accent-soft" : "border-dashed border-line opacity-60"}`}
          >
            <span aria-hidden="true" className={`mx-auto grid size-9 place-items-center rounded-full text-base font-extrabold ${b.isEarned ? "bg-accent text-white" : "bg-line text-muted"}`}>
              {b.isEarned ? "★" : "?"}
            </span>
            <p className="mt-1.5 text-xs font-bold text-ink">{b.label}</p>
            <p className="text-[11px] text-muted">{b.isEarned ? "Earned" : b.hint}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
