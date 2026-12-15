import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ProgressBar } from "@/components/Progress";
import { getThumbnailUrl } from "@/lib/media";
import { getCurrentLesson, getLessonHref, type CoursePlan } from "@/lib/course-plan";

interface CourseHeroProps {
  plan: CoursePlan;
  // Ids of the finished videos; null when signed out.
  progress: Set<string> | null;
}

// The one thing to do next: today's course video.
export function CourseHero({ plan, progress }: CourseHeroProps) {
  const lesson = getCurrentLesson(plan, progress);
  const doneCount = progress ? plan.lessons.filter((l) => progress.has(l.videoId)).length : 0;
  return (
    <Link href={getLessonHref(lesson)} className="card pressable sk-listen block animate-fade-up overflow-hidden sm:flex">
      <span className="relative block aspect-video w-full shrink-0 bg-black sm:w-64 lg:w-72">
        <Image
          src={getThumbnailUrl(lesson.videoId)}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 100vw"
          className="object-cover"
        />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-14 place-items-center rounded-full bg-black/55 text-white">
            <Icon name="play" className="size-6" />
          </span>
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <span className="block">
          <span className="block text-xs font-bold uppercase tracking-wide text-sk">Today&apos;s video · Day {lesson.day}</span>
          <span className="mt-1 block text-xl font-extrabold leading-tight text-ink">{lesson.title}</span>
          <span className="mt-1 line-clamp-2 text-sm text-muted">Watch it, shadow the sentences you like, then mark it done.</span>
        </span>
        {progress && <ProgressBar value={doneCount} max={plan.lessons.length} label={`${doneCount} of ${plan.lessons.length} videos done`} />}
        <span className="btn-3d btn-brand mt-auto min-h-11 self-start px-5">
          <Icon name="play" className="size-4" />
          {doneCount > 0 ? "Continue" : "Start"}
        </span>
      </span>
    </Link>
  );
}
