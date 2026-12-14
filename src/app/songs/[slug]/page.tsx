import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LessonPageSkeleton } from "@/components/Skeleton";
import { StudyTimer } from "@/components/StudyTimer";
import { SongView } from "@/components/songs/SongView";
import { SONGS, SONG_COURSE_ID, getSong, getSongNarration, getSongNarrationId } from "@/data/songs";
import { getLineNarration } from "@/lib/story-audio";
import { getCourseProgress } from "@/lib/user-data";

export function generateStaticParams() {
  return SONGS.map((song) => ({ slug: song.slug }));
}

export default function SongPage({ params }: PageProps<"/songs/[slug]">) {
  return (
    <AppShell active="/songs">
      <StudyTimer />
      <main className="w-full max-w-3xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:pt-8 md:px-10">
        <Suspense fallback={<LessonPageSkeleton rows={5} />}>
          {params.then(({ slug }) => (
            <SongContent slug={slug} />
          ))}
        </Suspense>
      </main>
    </AppShell>
  );
}

async function SongContent({ slug }: { slug: string }) {
  const song = getSong(slug);
  if (!song) notFound();
  const [progress, narration] = await Promise.all([
    getCourseProgress(SONG_COURSE_ID).catch(() => null),
    getLineNarration(getSongNarrationId(song), getSongNarration(song)),
  ]);
  const next = SONGS[SONGS.indexOf(song) + 1];

  return (
    <>
      <Breadcrumbs items={[{ label: "Songs", href: "/songs" }, { label: song.title }]} />
      <p className="text-xs font-bold uppercase tracking-wide text-accent">
        {song.level} · {song.artist} · {song.year}
      </p>
      <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">{song.title}</h1>
      <p className="mt-2 text-muted">{song.about}</p>
      <div className="mt-6">
        <SongView
          key={song.slug}
          song={song}
          courseId={SONG_COURSE_ID}
          narration={narration}
          isSignedIn={progress !== null}
          passed={progress?.[song.id] ?? []}
          nextHref={next ? `/songs/${next.slug}` : null}
        />
      </div>
    </>
  );
}
