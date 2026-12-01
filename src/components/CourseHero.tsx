import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { getThumbnailUrl } from "@/lib/media";
import { getCurrentDay, getDayBlocks, type CoursePlan } from "@/lib/course-plan";
import { dayInWeek, weekOf } from "@/data/course-weeks";

interface CourseHeroProps {
  plan: CoursePlan;
  // Finished blocks per day; null when signed out.
  progress: Record<number, string[]> | null;
}

// The one thing to do next: today's course day, with its video and how far along it is.
export function CourseHero({ plan, progress }: CourseHeroProps) {
  const day = getCurrentDay(plan, progress);
  const required = getDayBlocks(plan, day).filter((block) => !block.isOptional);
  const finished = new Set(progress?.[day.day] ?? []);
  const doneCount = required.filter((block) => finished.has(block.id)).length;
  const next = required.find((block) => !finished.has(block.id));
  const videoId = required.find((block) => block.videoId)?.videoId;
  return (
    <Link href={`/course/${day.day}`} className="pressable block animate-fade-up overflow-hidden rounded-[1.75rem] bg-brand text-on-brand shadow-[0_16px_32px_-20px_rgba(0,0,0,0.5)]">
      <span className="flex items-start gap-4 p-5">
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-wide opacity-75">
            Week {weekOf(day.day)} · Day {dayInWeek(day.day)}
          </span>
          <span className="mt-1 block text-2xl font-extrabold leading-tight">{day.title}</span>
          {next && <span className="mt-1 line-clamp-2 text-sm opacity-80">Next: {next.title}</span>}
        </span>
        {videoId && (
          <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-2xl sm:w-44">
            <Image src={getThumbnailUrl(videoId)} alt="" fill priority sizes="(min-width: 640px) 176px, 112px" className="object-cover" />
          </span>
        )}
      </span>
      <span className="flex items-center gap-4 px-5 pb-5">
        <span className="flex flex-1 gap-1.5" role="img" aria-label={`${doneCount} of ${required.length} steps done`}>
          {required.map((block) => (
            <span key={block.id} className={`h-2 flex-1 rounded-full bg-on-brand ${finished.has(block.id) ? "" : "opacity-25"}`} />
          ))}
        </span>
        <span className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-on-brand px-5 font-bold text-brand">
          {doneCount > 0 ? "Continue" : "Start"}
          <Icon name="chevronRight" className="size-4" />
        </span>
      </span>
    </Link>
  );
}
