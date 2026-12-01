import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { PageHeader, PageMain } from "@/components/Page";
import { Icon } from "@/components/Icon";
import { SONGS, SONG_COURSE_ID, SONG_GROUPS, SONG_STAGES } from "@/data/songs";
import { getThumbnailUrl } from "@/lib/media";
import { getCourseProgress } from "@/lib/user-data";

export const metadata: Metadata = { title: "Songs · Shadowing English" };

export default function SongsPage() {
  return (
    <AppShell active="/songs">
      <PageMain width="lg">
        <PageHeader
          title="Songs"
          info={<p>Learn English from songs: listen, read the story behind each one and what it says, take its phrases with you and talk about it.</p>}
        />
        <Suspense fallback={<SongList done={new Set()} />}>
          <SongListWithProgress />
        </Suspense>
      </PageMain>
    </AppShell>
  );
}

async function SongListWithProgress() {
  const progress = await getCourseProgress(SONG_COURSE_ID).catch(() => null);
  return <SongList done={new Set(SONGS.filter((song) => SONG_STAGES.every((stage) => progress?.[song.id]?.includes(stage))).map((song) => song.id))} />;
}

// Songs that share one long video are a numbered track list under its picture; the others show their own pictures.
function SongList({ done }: { done: ReadonlySet<number> }) {
  return SONG_GROUPS.map((group, i) => {
    const songs = SONGS.filter((song) => song.group === group.id);
    const isOneVideo = songs.every((song) => song.videoId === songs[0].videoId);
    return (
      <section key={group.id} aria-label={group.title} className={i === 0 ? "mt-2" : "mt-8"}>
        {isOneVideo && (
          <div className="relative mb-3 aspect-[16/8] overflow-hidden rounded-[1.75rem] bg-line">
            <Image src={getThumbnailUrl(songs[0].videoId)} alt="" fill priority sizes="(min-width: 896px) 816px, 100vw" className="object-cover" />
          </div>
        )}
        <h2 className="text-xl font-extrabold text-ink">
          {group.title} <span className="text-base font-semibold text-muted">{songs.length}</span>
        </h2>
        <p className="mt-1 text-sm text-muted">{group.hint}</p>
        {isOneVideo ? (
          <ol className="card mt-3 grid grid-cols-1 p-1.5 md:grid-cols-2">
            {songs.map((song, track) => (
              <li key={song.id}>
                <Link href={`/songs/${song.slug}`} className="pressable flex items-center gap-3 rounded-2xl p-2.5 hover:bg-cream active:bg-cream">
                  <SongMark isDone={done.has(song.id)}>{track + 1}</SongMark>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold text-ink">{song.title}</span>
                    <span className="block truncate text-sm text-muted">
                      {song.level} · {song.about}
                    </span>
                  </span>
                  <Icon name="chevronRight" className="size-5 shrink-0 text-muted" />
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <ul className="stagger mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {songs.map((song) => (
              <li key={song.id}>
                <Link href={`/songs/${song.slug}`} className="card pressable block h-full overflow-hidden">
                  <span className="relative block aspect-video bg-line">
                    <Image src={getThumbnailUrl(song.videoId)} alt="" fill sizes="(min-width: 768px) 260px, 50vw" className="object-cover" />
                    {done.has(song.id) && (
                      <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-brand text-on-brand">
                        <Icon name="check" className="size-4" />
                      </span>
                    )}
                  </span>
                  <span className="block p-3">
                    <span className="block font-bold leading-snug text-ink">{song.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">
                      {song.artist} · {song.level}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  });
}

function SongMark({ isDone, children }: { isDone: boolean; children: ReactNode }) {
  return (
    <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold ${isDone ? "bg-brand text-on-brand" : "bg-brand-soft text-brand"}`}>
      {isDone ? <Icon name="check" className="size-4" /> : children}
    </span>
  );
}
