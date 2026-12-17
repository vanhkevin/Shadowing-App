import { READS } from "@/data/reads";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { SignInPrompt } from "@/components/SignInPrompt";
import { ListSkeleton } from "@/components/Skeleton";
import { WordListView } from "@/components/WordListView";
import { getCatalog, getVideoCollection } from "@/lib/catalog";
import { getSelectedCollection } from "@/lib/collection";
import { getSavedWords, MASTERED_INTERVAL_DAYS, type SavedWord } from "@/lib/user-data";
import { STORIES } from "@/data/stories";

export default function VocabularyPage() {
  return (
    <AppShell active="/vocabulary">
      <PageMain width="xl">
        <PageHeader title="My words" tagline="Words you saved, with the sentence you met them in." />
        <Suspense fallback={<ListSkeleton />}>
          <WordList />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function WordList() {
  let words: SavedWord[] | null;
  try {
    words = await getSavedWords();
  } catch {
    return <p className="mt-8 text-red-600">Couldn&apos;t load your words. Please try again later.</p>;
  }

  if (!words) return <SignInPrompt message="Sign in to build your own word list as you watch." />;
  if (words.length === 0) {
    return <p className="mt-8 text-muted">No saved words yet. Tap a word in any transcript, then press “Save word”.</p>;
  }

  // Words saved from another collection's videos stay in Review but are hidden here; course phrases and
  // words from pasted videos always show.
  const [catalog, collection] = await Promise.all([getCatalog(), getSelectedCollection().catch(() => null)]);
  const collectionOf = new Map(catalog.map((v) => [v.videoId, getVideoCollection(v)]));
  const visible = words.filter((w) => {
    const owner = w.videoId ? collectionOf.get(w.videoId) : undefined;
    return !collection || !owner || owner === collection;
  });
  const lessonTitles = Object.fromEntries([...catalog.map((v) => [v.videoId, v.title]), ...STORIES.map((s) => [s.id, s.title]), ...READS.map((r) => [r.id, r.title])]);
  return <WordListView words={visible} masteredInterval={MASTERED_INTERVAL_DAYS} lessonTitles={lessonTitles} />;
}
