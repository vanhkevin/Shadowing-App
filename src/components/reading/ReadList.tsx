"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { READ_TOPICS, getReadHref, type ReadListItem, type ReadTopic } from "@/data/reads";
import { pickTodayRead, useReadsDone } from "@/lib/read-progress";

// Today's read at the top (the first one not finished), then every read, filterable by topic.
export function ReadList({ reads, accountDone }: { reads: ReadListItem[]; accountDone: string[] | null }) {
  const done = useReadsDone(accountDone);
  const [topic, setTopic] = useState<ReadTopic | null>(null);
  const today = pickTodayRead(reads, done);
  const doneCount = reads.filter((read) => done.has(read.id)).length;
  const shown = topic ? reads.filter((read) => read.topic === topic) : reads;

  return (
    <>
      {today ? (
        <Link href={getReadHref(today.id)} className="card pressable mt-4 grid gap-4 p-4 md:grid-cols-[2fr_3fr] md:items-center md:gap-6 md:p-5">
          <Image
            src={today.image.src}
            alt={today.image.alt}
            width={today.image.width}
            height={today.image.height}
            priority
            sizes="(min-width: 768px) 360px, 100vw"
            className="aspect-[16/9] w-full rounded-2xl bg-line object-cover"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide text-accent">
              Today&rsquo;s read · Day {today.day} · {today.topic}
            </p>
            <p className="mt-1 text-2xl font-extrabold leading-tight text-ink">{today.title}</p>
            <p className="mt-2 text-muted">{today.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="btn-3d btn-brand px-5 py-2.5">
                {done.size > 0 ? "Continue" : "Start reading"}
                <Icon name="chevronRight" className="size-4" />
              </span>
              <span className="text-sm text-muted">
                {today.minutes} min · {doneCount} of {reads.length} read
              </span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div className="h-full rounded-full bg-brand" style={{ width: `${(doneCount / reads.length) * 100}%` }} />
            </div>
          </div>
        </Link>
      ) : (
        <div className="card mt-4 p-5">
          <p className="font-extrabold text-ink">You have read them all.</p>
          <p className="mt-1 text-muted">New reads are on the way. Pick any one below to read it again.</p>
        </div>
      )}

      <nav aria-label="Topics" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        {[null, ...READ_TOPICS].map((item) => (
          <button
            key={item ?? "all"}
            type="button"
            onClick={() => setTopic(item)}
            aria-current={topic === item ? "page" : undefined}
            className="chip"
          >
            {item ?? "All"}
          </button>
        ))}
      </nav>

      <ul className="stagger mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {shown.map((read) => {
          const isDone = done.has(read.id);
          return (
            <li key={read.id}>
              <Link href={getReadHref(read.id)} className={`card pressable flex h-full items-center gap-4 p-4 ${isDone ? "opacity-70" : ""}`}>
                <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-line">
                  <Image src={read.image.src} alt="" fill sizes="64px" className="object-cover" />
                  {isDone && (
                    <span className="absolute inset-0 grid place-items-center bg-black/50 text-white">
                      <Icon name="check" className="size-7" />
                      <span className="sr-only">Done</span>
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-muted">
                    Day {read.day} · {read.topic} · {read.minutes} min
                  </span>
                  <span className="block font-bold leading-snug text-ink">{read.title}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
