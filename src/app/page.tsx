import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { CoachCard } from "@/components/CoachCard";
import { PlanToday } from "@/components/course/ThirtyDayPlan";
import { CollectionSwitcher } from "@/components/CollectionSwitcher";
import { HomeHeader } from "@/components/HomeHeader";
import { HomeOnboarding } from "@/components/HomeOnboarding";
import { HomeSkeleton } from "@/components/Skeleton";
import { StreakCard } from "@/components/StreakCard";
import { ContinueLesson, ExploreLinks, TodayPlan } from "@/components/TodayPlan";
import { VideoLibrary } from "@/components/VideoLibrary";
import type { CuratedVideo } from "@/data/curated";
import type { CollectionId } from "@/data/collections";
import { getCollectionCounts, getCollectionVideos } from "@/lib/catalog";
import { getSelectedCollection } from "@/lib/collection";
import { getThirtyDayPlan } from "@/lib/course-plan";
import { getLibraryUserState, getStreak } from "@/lib/user-data";

export default function HomePage() {
  return (
    <AppShell active="/">
      <HomeHeader />

      <main className="w-full max-w-6xl px-4 pb-5 pt-2 md:px-10 md:py-8">
        <Suspense fallback={<HomeSkeleton />}>
          <HomeContent />
        </Suspense>
      </main>
    </AppShell>
  );
}

async function HomeContent() {
  const [collection, counts] = await Promise.all([getSelectedCollection().catch(() => null), getCollectionCounts()]);
  if (!collection) return <HomeOnboarding counts={counts} />;
  const videos = await getCollectionVideos(collection);

  // The 30-day plan comes first. Desktop: the plan, the course, Explore and videos on the left; today's goal, streak and coach stay in view on the
  // right. Phones get one column in source order.
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-8">
      <div className="min-w-0 lg:col-start-1">
        <Suspense fallback={<div className="card h-64 animate-pulse" />}>
          <PlanTodaySection collection={collection} />
        </Suspense>
      </div>

      <div className="min-w-0 lg:col-start-1">
        <Suspense fallback={<div className="card h-56 animate-pulse" />}>
          <ContinueLesson collection={collection} />
        </Suspense>
      </div>

      {/* Only today's goal stays pinned: the whole column can be taller than the window, which left the
          coach card stuck below the fold. The pinned part has a page-coloured band above and behind it so
          the streak and coach cards scroll away under it cleanly. */}
      <div className="min-w-0 space-y-3 lg:col-start-2 lg:row-span-4 lg:row-start-1">
        <div className="lg:sticky lg:top-0 lg:z-10 lg:-mt-6 lg:bg-cream lg:pb-3 lg:pt-6">
          <Suspense fallback={<div className="card h-72 animate-pulse" />}>
            <TodayPlan />
          </Suspense>
        </div>
        <Suspense fallback={<div className="card h-28 animate-pulse" />}>
          <StreakSection />
        </Suspense>
        {/* No fallback: visitors get no card, and the learner's comes in when the advice is ready. */}
        <Suspense fallback={null}>
          <div className="empty:hidden">
            <CoachCard />
          </div>
        </Suspense>
      </div>

      <div className="min-w-0 lg:col-start-1">
        <ExploreLinks />
      </div>

      <section aria-labelledby="videos-title" className="min-w-0 lg:col-start-1">
        <div className="flex items-center justify-between gap-3">
          <h2 id="videos-title" className="text-xl font-extrabold text-ink">
            Videos
          </h2>
          <CollectionSwitcher current={collection} counts={counts} />
        </div>

        {videos.length === 0 && (
          <p className="mt-5 rounded-2xl border border-line bg-surface px-4 py-3 text-muted">
            Videos for this collection are still being prepared. Please check back soon, or pick another collection.
          </p>
        )}

        <div className="mt-3">
          <Suspense fallback={<VideoLibrary videos={videos} userState={EMPTY_USER_STATE} />}>
            <LibraryWithUserState videos={videos} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

async function PlanTodaySection({ collection }: { collection: CollectionId }) {
  return <PlanToday {...await getThirtyDayPlan(collection)} />;
}

const EMPTY_USER_STATE = { favoriteIds: [], progress: {}, continueIds: [] };

async function LibraryWithUserState({ videos }: { videos: CuratedVideo[] }) {
  const userState = await getLibraryUserState().catch(() => EMPTY_USER_STATE);
  return <VideoLibrary videos={videos} userState={userState} />;
}

async function StreakSection() {
  const streak = await getStreak().catch(() => null);
  if (!streak) {
    return (
      <section className="animate-fade-up rounded-3xl border border-brand/20 bg-brand-soft px-5 py-4 text-ink">
        <p className="font-bold">Everyday English for A1–B1 learners</p>
        <p className="mt-1 text-sm text-ink/80">
          Pick a video, tap any word for its meaning, then switch to <b>Shadowing</b> to repeat each sentence.
        </p>
      </section>
    );
  }
  return <StreakCard streak={streak} />;
}
