import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { Icon } from "@/components/Icon";
import { ListSkeleton } from "@/components/Skeleton";
import { STORIES, STORY_TOPICS, getStoryLabel, getStoryOfTheDay, toStoryListItem } from "@/data/stories";
import { StoryList } from "@/components/StoryList";

export const metadata: Metadata = { title: "Daily stories · Shadowing English" };

export default function StoriesPage({ searchParams }: PageProps<"/stories">) {
  return (
    <AppShell active="/stories">
      <PageMain width="xl">
        <PageHeader
          title="Daily stories"
          info={<p>Short stories and everyday conversations. Read them, or press play and listen like a podcast. Each one ends with the words and grammar to notice.</p>}
        />
        <Suspense fallback={<ListSkeleton />}>
          {searchParams.then((sp) => (
            <StoriesContent topic={typeof sp.topic === "string" ? sp.topic : null} />
          ))}
        </Suspense>
        <p className="mt-8 text-sm text-muted">
          Looking for real news?{" "}
          <Link href="/news" className="font-semibold text-brand">
            Today&rsquo;s articles
          </Link>{" "}
          or the{" "}
          <Link href="/news?topic=voa" className="font-semibold text-brand">
            VOA news archive
          </Link>
        </p>
      </PageMain>
    </AppShell>
  );
}

async function StoriesContent({ topic }: { topic: string | null }) {
  await connection();
  const today = getStoryOfTheDay();
  const current = topic && STORY_TOPICS.includes(topic) ? topic : null;
  const stories = current ? STORIES.filter((s) => s.topic === current) : STORIES;

  return (
    <>
      <Link href={`/stories/${today.id}`} className="pressable mt-2 block animate-fade-up rounded-[1.75rem] bg-brand p-5 text-on-brand shadow-[0_16px_32px_-20px_rgba(0,0,0,0.5)]">
        <p className="text-xs font-bold uppercase tracking-wide opacity-75">Today&apos;s story</p>
        <p className="mt-1 text-2xl font-extrabold leading-tight">{today.title}</p>
        <p className="mt-1 opacity-85">{today.summary}</p>
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
          <Icon name="headphones" className="size-5" />
          {getStoryLabel(today)} · Read or listen
        </p>
      </Link>

      <nav aria-label="Topics" className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        {[null, ...STORY_TOPICS].map((t) => (
          <Link key={t ?? "all"} href={t ? `/stories?topic=${encodeURIComponent(t)}` : "/stories"} aria-current={t === current ? "page" : undefined} className="chip">
            {t ?? "All"}
          </Link>
        ))}
      </nav>

      <StoryList stories={stories.map(toStoryListItem)} />
    </>
  );
}
