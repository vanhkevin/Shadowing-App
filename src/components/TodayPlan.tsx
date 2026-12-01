import Link from "next/link";
import { CourseHero } from "@/components/CourseHero";
import { Icon, type IconName } from "@/components/Icon";
import type { CollectionId } from "@/data/collections";
import { getStoryOfTheDay } from "@/data/stories";
import type { CourseMode } from "@/lib/course-mode";
import { getCoursePlan, getPlanProgress } from "@/lib/course-plan";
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
  const [progress, due] = await Promise.all([getPlanProgress(plan), getDueWords(1).catch(() => null)]);
  const story = getStoryOfTheDay();
  const dueCount = due?.dueCount ?? 0;
  const tasks: Task[] = [
    { href: "/speak", icon: "mic", title: "Speaking", detail: "Quick answers, or talk with AI" },
    dueCount > 0
      ? { href: "/review", icon: "repeat", title: `${dueCount} to review`, detail: "Words that are due today" }
      : { href: "/words", icon: "cards", title: "Vocabulary", detail: "Phrases in pictures" },
  ];

  return (
    <div className="space-y-3">
      <CourseHero plan={plan} progress={progress} />
      <ul className="stagger grid grid-cols-2 gap-3">
        {tasks.map((task) => (
          <li key={task.href} className="min-w-0">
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
