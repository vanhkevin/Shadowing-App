import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ProgressBar } from "@/components/Progress";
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
    <Link href={`/course/${day.day}`} className="card pressable sk-listen block animate-fade-up overflow-hidden sm:flex">
      {videoId && (
        <span className="relative block aspect-video w-full shrink-0 bg-black sm:w-64 lg:w-72">
          <Image src={getThumbnailUrl(videoId)} alt="" fill priority sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 100vw" className="object-cover" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-14 place-items-center rounded-full bg-black/55 text-white">
              <Icon name="play" className="size-6" />
            </span>
          </span>
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <span className="block">
          <span className="block text-xs font-bold uppercase tracking-wide text-sk">
            Today&apos;s lesson · Week {weekOf(day.day)} · Day {dayInWeek(day.day)}
          </span>
          <span className="mt-1 block text-xl font-extrabold leading-tight text-ink">{day.title}</span>
          {next && <span className="mt-1 line-clamp-2 text-sm text-muted">Next: {next.title}</span>}
        </span>
        <ProgressBar value={doneCount} max={required.length} label={`${doneCount} of ${required.length} steps done`} />
        <span className="btn-3d btn-brand mt-auto min-h-11 self-start px-5">
          <Icon name="play" className="size-4" />
          {doneCount > 0 ? "Continue" : "Start"}
        </span>
      </span>
    </Link>
  );
}
