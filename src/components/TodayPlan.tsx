import Link from "next/link";
import { CourseHero } from "@/components/CourseHero";
import { Icon, type IconName } from "@/components/Icon";
import type { CollectionId } from "@/data/collections";
import { getStoryOfTheDay } from "@/data/stories";
import type { CourseMode } from "@/lib/course-mode";
import { getCoursePlan, getPlanProgress } from "@/lib/course-plan";
import { WORDS_PER_DAY } from "@/data/vocab-path";
import { getVocabPathState } from "@/lib/vocab-path";
import { getDueWords } from "@/lib/user-data";

interface Task {
  href: string;
  icon: IconName;
  title: string;
  detail: string;
}

const SHORTCUTS: { href: string; icon: IconName; label: string }[] = [
  { href: "/stories", icon: "chat", label: "Stories" },
  { href: "/news", icon: "news", label: "News" },
  { href: "/songs", icon: "music", label: "Songs" },
  { href: "/grammar", icon: "book", label: "Grammar" },
];

// What to do today: the next step of the course first, then speaking, words and a story, so a learner can start
// without browsing.
export async function TodayPlan({ collection, mode }: { collection: CollectionId; mode: CourseMode }) {
  const plan = await getCoursePlan(collection, mode);
  const [progress, due, vocab] = await Promise.all([getPlanProgress(plan), getDueWords(1).catch(() => null), getVocabPathState().catch(() => null)]);
  const story = getStoryOfTheDay();
  const vocabDue = vocab?.due.length ?? 0;
  // Words saved elsewhere that are due; the path's own are part of Vocabulary.
  const otherDue = Math.max(0, (due?.dueCount ?? 0) - vocabDue);
  const newWords = vocab?.isDoneToday || vocab?.nextDay === null ? null : `${WORDS_PER_DAY} new words`;
  const vocabDetail = [newWords, vocabDue > 0 && `${vocabDue} to review`].filter(Boolean).join(" · ") || "Done for today";
  const tasks: Task[] = [
    { href: "/speak", icon: "mic", title: "Speaking", detail: "Talk with AI, or talk about a topic" },
    { href: "/words", icon: "cards", title: vocab?.nextDay ? `Vocabulary · day ${vocab.nextDay}` : "Vocabulary", detail: vocabDetail },
    ...(otherDue > 0 ? [{ href: "/review", icon: "repeat" as const, title: "Review", detail: `${otherDue} saved ${otherDue === 1 ? "word" : "words"} due` }] : []),
  ];

  return (
    <div className="space-y-3">
      <CourseHero plan={plan} progress={progress} />
      <ul className="stagger grid grid-cols-2 gap-3">
        {tasks.map((task) => (
          <li key={task.href} className="min-w-0 [&:nth-child(3)]:col-span-2">
            <Link href={task.href} className="card pressable block h-full p-4">
              <span className="tile size-11">
                <Icon name={task.icon} className="size-6" />
              </span>
              <span className="mt-3 block font-extrabold text-ink">{task.title}</span>
              <span className="block text-sm leading-snug text-muted">{task.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="More to explore" className="card grid grid-cols-4 p-1.5">
        {SHORTCUTS.map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1.5 rounded-2xl py-3 text-[13px] font-semibold text-ink transition-transform active:scale-95">
            <Icon name={item.icon} className="size-6 text-brand" />
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href={`/stories/${story.id}`} className="card pressable flex items-center gap-4 p-4">
        <span className="tile size-11">
          <Icon name="headphones" className="size-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-wide text-accent">Today&apos;s story · {story.level}</span>
          <span className="block truncate font-bold text-ink">{story.title}</span>
        </span>
        <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
      </Link>
    </div>
  );
}
