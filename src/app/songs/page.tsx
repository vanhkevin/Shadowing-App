import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { SONGS, SONG_COURSE_ID, SONG_GROUPS, SONG_STAGES } from "@/data/songs";
import { getCourseProgress } from "@/lib/user-data";

export const metadata: Metadata = { title: "Songs · Shadowing English" };

export default function SongsPage() {
  return (
    <AppShell active="/songs">
      <main className="w-full max-w-4xl px-4 pb-8 pt-[calc(env(safe-area-inset-top)+1.5rem)] md:px-10">
        <Breadcrumbs items={[{ label: "Songs" }]} />
        <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-[36px]">Songs</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Learn English from songs: listen, read the story behind each one and what it says, take its phrases with you and talk about it.
        </p>
        <Suspense fallback={<SongList done={new Set()} />}>
          <SongListWithProgress />
        </Suspense>
      </main>
    </AppShell>
  );
}

async function SongListWithProgress() {
  const progress = await getCourseProgress(SONG_COURSE_ID).catch(() => null);
  return <SongList done={new Set(SONGS.filter((song) => SONG_STAGES.every((stage) => progress?.[song.id]?.includes(stage))).map((song) => song.id))} />;
}

function SongList({ done }: { done: ReadonlySet<number> }) {
  return SONG_GROUPS.map((group) => {
    const songs = SONGS.filter((song) => song.group === group.id);
    return (
      <section key={group.id} aria-label={group.title} className="mt-8">
        <h2 className="text-xl font-extrabold text-ink">
          {group.title} <span className="text-base font-semibold text-muted">{songs.length}</span>
        </h2>
        <p className="mt-1 text-sm text-muted">{group.hint}</p>
        <ul className="stagger mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {songs.map((song) => (
            <li key={song.id}>
              <Link
                href={`/songs/${song.slug}`}
                className="flex h-full items-center gap-4 rounded-3xl border border-line bg-surface p-4 shadow-[0_4px_0_0_var(--color-line)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className={`grid size-12 shrink-0 place-items-center rounded-full ${done.has(song.id) ? "bg-brand text-on-brand" : "bg-brand-soft text-brand"}`}>
                  <Icon name={done.has(song.id) ? "check" : "music"} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-ink">{song.title}</span>
                  <span className="line-clamp-2 text-sm text-muted">
                    {song.level} · {group.id === "lawn" ? song.about : `${song.artist} · ${song.about}`}
                  </span>
                </span>
                <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  });
}
