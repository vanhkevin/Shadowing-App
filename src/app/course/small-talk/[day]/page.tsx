import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmallTalkDayView } from "@/components/course/SmallTalkDayView";
import { LessonPageSkeleton } from "@/components/Skeleton";
import { toSceneCard } from "@/components/speak/SpeakIndex";
import { SMALL_TALK_COURSE_ID, SMALL_TALK_DAYS, getSmallTalkDay, getSmallTalkNarration } from "@/data/course-small-talk";
import { getTalkScene } from "@/data/talk-scenes";
import { getLineNarration } from "@/lib/story-audio";
import { getCourseProgress } from "@/lib/user-data";

export function generateStaticParams() {
  return SMALL_TALK_DAYS.map((day) => ({ day: String(day.day) }));
}

export async function generateMetadata({ params }: PageProps<"/course/small-talk/[day]">): Promise<Metadata> {
  const day = getSmallTalkDay(Number((await params).day));
  return { title: `${day ? `Day ${day.day}: ${day.title}` : "Small talk"} · Shadowing English` };
}

export default function SmallTalkDayPage({ params }: PageProps<"/course/small-talk/[day]">) {
  return (
    <AppShell active="/course">
      <main className="w-full max-w-3xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-8 md:px-10">
        <Suspense fallback={<LessonPageSkeleton rows={5} />}>
          {params.then(({ day }) => (
            <DayContent dayNumber={Number(day)} />
          ))}
        </Suspense>
      </main>
    </AppShell>
  );
}

async function DayContent({ dayNumber }: { dayNumber: number }) {
  const day = getSmallTalkDay(dayNumber);
  const scene = day && getTalkScene(day.scene);
  if (!day || !scene) notFound();
  const [progress, narration] = await Promise.all([
    getCourseProgress(SMALL_TALK_COURSE_ID).catch(() => null),
    getLineNarration(
      day.id,
      getSmallTalkNarration(day).map((line) => line.text),
    ),
  ]);
  const next = getSmallTalkDay(day.day + 1);
  return (
    <>
      <Breadcrumbs items={[{ label: "Course", href: "/course" }, { label: "Small talk", href: "/course/small-talk" }, { label: `Day ${day.day}` }]} />
      <p className="text-xs font-bold uppercase tracking-wide text-accent">Small talk · Day {day.day} of {SMALL_TALK_DAYS.length}</p>
      <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">{day.title}</h1>
      <p className="mt-2 text-muted">{day.summary}</p>
      <div className="mt-6">
        <SmallTalkDayView
          key={day.day}
          day={day}
          scene={toSceneCard(scene)}
          narration={narration}
          isSignedIn={progress !== null}
          passed={progress?.[day.day] ?? []}
          nextHref={next ? `/course/small-talk/${next.day}` : null}
        />
      </div>
    </>
  );
}
