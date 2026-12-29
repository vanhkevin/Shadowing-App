import Link from "next/link";
import { connection } from "next/server";
import { Icon, type IconName } from "@/components/Icon";
import { getBarHeight } from "@/components/course/PlanWave";
import { formatHours } from "@/components/StudyStats";
import { getStoryOfTheDay } from "@/data/stories";
import { WORDS_PER_DAY } from "@/data/vocab-path";
import { getVocabPathState } from "@/lib/vocab-path";
import { getDueWords, getStreak, type Streak } from "@/lib/user-data";

type Skill = "listen" | "speak" | "words" | "review";

interface Task {
  href: string;
  skill: Skill;
  icon: IconName;
  title: string;
  detail: string;
  isDone?: boolean;
}

const SHORTCUTS: { href: string; skill: Skill; icon: IconName; label: string; detail: string }[] = [
  { href: "/stories", skill: "listen", icon: "chat", label: "Stories", detail: "Short daily stories" },
  { href: "/read", skill: "listen", icon: "news", label: "Daily read", detail: "One deep read a day" },
  { href: "/songs", skill: "listen", icon: "music", label: "Songs", detail: "Learn with music" },
  { href: "/grammar", skill: "words", icon: "book", label: "Grammar", detail: "Short units" },
];

const GOAL_BARS = 30;

export async function TodayGoal() {
  return <TodayGoalView streak={await getStreak().catch(() => null)} />;
}

// Today's minutes as a short sound wave that fills up to the daily goal.
export function TodayGoalView({ streak }: { streak: Streak | null }) {
  if (!streak) return <p className="text-sm text-muted">Sign in to set a daily goal and keep a streak.</p>;
  const minutes = Math.floor(streak.todaySeconds / 60);
  const minutesLeft = Math.max(0, streak.goalMinutes - minutes);
  const filled = Math.round(Math.min(1, minutes / streak.goalMinutes) * GOAL_BARS);
  return (
    <div>
      <Link href="/account#goal" aria-label={`Today ${minutes} of ${streak.goalMinutes} minutes. Change your daily goal`} className="flex items-center gap-4">
        <span className="shrink-0 text-ink">
          <span className="text-4xl font-extrabold tracking-tight">{minutes}</span>
          <span className="ml-1.5 text-sm font-semibold text-muted">of {streak.goalMinutes} min</span>
        </span>
        <span aria-hidden="true" className="flex h-12 min-w-0 flex-1 items-center gap-[3px]">
          {Array.from({ length: GOAL_BARS }, (_, i) => (
            <span key={i} className={`min-w-0 flex-1 rounded-full ${i < filled ? "bg-brand" : "bg-line"}`} style={{ height: `${getBarHeight(i + 4)}%` }} />
          ))}
        </span>
      </Link>
      <p className="mt-1 flex flex-wrap justify-between gap-x-3 text-sm text-muted">
        {minutesLeft > 0 ? `${minutesLeft} more ${minutesLeft === 1 ? "minute" : "minutes"} to reach your goal.` : "Goal reached. Nice work."}
        <Link href="/progress" className="font-semibold text-brand hover:underline">
          This month: {formatHours(Math.floor(streak.monthSeconds / 60))}
        </Link>
      </p>
    </div>
  );
}

// More for today: speaking, words, saved words due and a story, so a learner can start without browsing.
export async function TodayPlan() {
  // The story changes each day, so this card is rendered per request.
  await connection();
  const [due, vocab] = await Promise.all([getDueWords(1).catch(() => null), getVocabPathState().catch(() => null)]);
  const story = getStoryOfTheDay();
  const vocabDue = vocab?.due.length ?? 0;
  // Words saved elsewhere that are due; the path's own are part of Vocabulary.
  const otherDue = Math.max(0, (due?.dueCount ?? 0) - vocabDue);
  const newWords = vocab?.isDoneToday || vocab?.nextDay === null ? null : `${WORDS_PER_DAY} new words`;
  const vocabDetail = [newWords, vocabDue > 0 && `${vocabDue} to review`].filter(Boolean).join(" · ");
  const tasks: Task[] = [
    { href: "/speak", skill: "speak", icon: "mic", title: "Speaking", detail: "Talk with AI, or talk about a topic" },
    {
      href: "/words",
      skill: "words",
      icon: "cards",
      title: vocab?.nextDay ? `Vocabulary · day ${vocab.nextDay}` : "Vocabulary",
      detail: vocabDetail || "Done for today",
      isDone: vocab !== null && !vocabDetail,
    },
    ...(otherDue > 0
      ? [{ href: "/review", skill: "review" as const, icon: "repeat" as const, title: "Review", detail: `${otherDue} saved ${otherDue === 1 ? "word" : "words"} due` }]
      : []),
    { href: `/stories/${story.id}`, skill: "listen", icon: "headphones", title: `Today's story · ${story.level}`, detail: story.title },
  ];

  return (
    <section aria-label="Today" className="card animate-fade-up p-4 sm:p-5">
      <h2 className="text-lg font-extrabold text-ink">More for today</h2>
      <ul className="stagger mt-3 space-y-1">
        {tasks.map((task) => (
          <li key={task.href}>
            <TaskRow task={task} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function TaskRow({ task }: { task: Task }) {
  return (
    <Link href={task.href} className={`sk-${task.skill} flex min-h-14 items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-cream`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sk-soft text-sk">
        <Icon name={task.icon} className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-bold ${task.isDone ? "text-muted line-through decoration-2" : "text-ink"}`}>{task.title}</span>
        <span className="block truncate text-sm text-muted">{task.detail}</span>
      </span>
      {task.isDone ? (
        <span className="sk-review grid size-7 shrink-0 place-items-center rounded-full bg-sk text-white dark:text-black" aria-label="Done">
          <Icon name="check" className="size-4" />
        </span>
      ) : (
        <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
      )}
    </Link>
  );
}

export function ExploreLinks() {
  return (
    <section aria-labelledby="explore-title">
      <h2 id="explore-title" className="text-xl font-extrabold text-ink">
        Explore
      </h2>
      {/* Dark like the Clips screen itself, so it reads as a different, lighter way to practise. */}
      <Link href="/clips" className="pressable mt-3 flex items-center gap-4 rounded-3xl bg-black p-4 text-white sm:p-5 dark:ring-1 dark:ring-white/15">
        <span className="sk-listen grid size-12 shrink-0 place-items-center rounded-2xl bg-sk text-white dark:text-black">
          <Icon name="play" className="size-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold sm:text-lg">Clips</span>
          <span className="block text-sm leading-snug text-white/70">One sentence at a time. Swipe up, listen, say it.</span>
        </span>
        <span className="hidden shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-black sm:block">Start</span>
        <Icon name="chevronRight" className="size-5 shrink-0 text-white/60 sm:hidden" />
      </Link>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {SHORTCUTS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sk-${item.skill} card pressable flex min-h-24 flex-col items-center justify-center gap-2 p-2 text-center sm:flex-row sm:justify-start sm:p-4 sm:text-left`}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sk-soft text-sk">
              <Icon name={item.icon} className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink sm:text-base">{item.label}</span>
              <span className="hidden text-xs leading-tight text-muted sm:line-clamp-2">{item.detail}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
