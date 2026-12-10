import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { CollectionPicker } from "@/components/CollectionPicker";
import { CoachCard } from "@/components/CoachCard";
import { CollectionSwitcher } from "@/components/CollectionSwitcher";
import { HomeHeader } from "@/components/HomeHeader";
import { HomeSkeleton } from "@/components/Skeleton";
import { StreakCard } from "@/components/StreakCard";
import { TodayPlan } from "@/components/TodayPlan";
import { VideoLibrary } from "@/components/VideoLibrary";
import type { CuratedVideo } from "@/data/curated";
import { getCollectionCounts, getCollectionVideos } from "@/lib/catalog";
import { getSelectedCollection } from "@/lib/collection";
import { getCourseMode } from "@/lib/course-mode";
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
  const [collection, counts, mode] = await Promise.all([getSelectedCollection().catch(() => null), getCollectionCounts(), getCourseMode()]);
  if (!collection) {
    return (
      <section className="animate-fade-up">
        <p className="text-xs font-bold uppercase tracking-wide text-accent">Step 1</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink md:text-3xl">How fast do you want them to speak?</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Pick a video collection. Slow is easier to follow; natural speed trains you for real conversations.
        </p>
        <div className="mt-5">
          <CollectionPicker current={null} counts={counts} />
        </div>
      </section>
    );
  }
  const videos = await getCollectionVideos(collection);

  return (
    <>
      <Suspense fallback={<HomeSkeleton />}>
        <TodayPlan collection={collection} mode={mode} />
      </Suspense>
      <div className="mt-3">
        <Suspense fallback={<div className="card h-40 animate-pulse" />}>
          <StreakSection />
        </Suspense>
      </div>
      {/* No fallback: visitors get no card, and the learner's comes in when the advice is ready. */}
      <Suspense fallback={null}>
        <div className="mt-3 empty:hidden">
          <CoachCard />
        </div>
      </Suspense>

      <div className="mt-8 flex items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold text-ink">Videos</h2>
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
    </>
  );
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
