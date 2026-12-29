import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StudyTimer } from "@/components/StudyTimer";
import { toSceneCard } from "@/components/speak/SpeakIndex";
import { TalkScreen } from "@/components/speak/TalkScreen";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { PLAN_DAYS, isRepeatDay } from "@/data/plan-ids";
import { getPlanTalkScene, getPlanTalkSlug, getPlanTalkTopicDay, getReadBridge } from "@/data/plan-talks";
import { getSelectedCollection } from "@/lib/collection";
import { getThirtyDayPlan } from "@/lib/course-plan";

const PLAN_HREF = "/course/30-days";

export function generateStaticParams() {
  return Array.from({ length: PLAN_DAYS }, (_, i) => ({ day: String(i + 1) }));
}

export async function generateMetadata({ params }: PageProps<"/course/30-days/talk/[day]">): Promise<Metadata> {
  return { title: `Day ${(await params).day}: talk with Emma · Shadowing English` };
}

// The day's small talk with Emma, about its video and its read.
export default async function PlanTalkPage({ params }: PageProps<"/course/30-days/talk/[day]">) {
  const day = Number((await params).day);
  if (!getPlanTalkScene(getPlanTalkSlug(day))) notFound();
  return (
    <AppShell active="/course">
      <main className="w-full max-w-6xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-8 md:px-10">
        <Breadcrumbs items={[{ label: "Course", href: "/course" }, { label: "30-day plan", href: PLAN_HREF }, { label: `Day ${day}` }]} />
        <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">Talk with Emma</h1>
        <StudyTimer />
        <Suspense fallback={<div className="card mt-5 h-96 animate-pulse" />}>
          <PlanTalk day={day} />
        </Suspense>
      </main>
    </AppShell>
  );
}

async function PlanTalk({ day }: { day: number }) {
  const scene = getPlanTalkScene(getPlanTalkSlug(day));
  if (!scene) return null;
  const collection = (await getSelectedCollection().catch(() => null)) ?? DEFAULT_COLLECTION;
  const topicDay = getPlanTalkTopicDay(day);
  const { watch, read, words, wordsNarration } = (await getThirtyDayPlan(collection)).days[topicDay - 1];
  const card = toSceneCard(scene);
  const plan = { day, videoId: watch?.videoId ?? null, words, wordsNarration };
  if (!isRepeatDay(day)) return <TalkScreen scene={{ ...card, plan }} parentHref={PLAN_HREF} />;
  const topics = [watch?.title, read.title].filter(Boolean).map((title) => `"${title}"`);
  const intro = `This is your Day 1 talk again, about ${topics.join(" and ")}. If you're signed in, you see your first talk next to this one at the end.`;
  return <TalkScreen scene={{ ...card, intro, plan: { ...plan, repeat: { sharedQuestion: getReadBridge(topicDay) } } }} parentHref={PLAN_HREF} />;
}
