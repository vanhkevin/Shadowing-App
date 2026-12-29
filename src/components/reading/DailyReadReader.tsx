"use client";

import Link from "next/link";
import { useState } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Icon } from "@/components/Icon";
import { ArticleLayout, type ArticleBlock, type ArticleNotes } from "@/components/reading/ArticleLayout";
import { PhotoFigure } from "@/components/reading/PhotoFigure";
import { getPlanTalkHref } from "@/data/course-30-days";
import { PLAN_DAYS, isRepeatDay } from "@/data/plan-ids";
import { getReadHref, getReadImage, getReadInlineImage, type DailyRead, type ReadListItem } from "@/data/reads";
import { shuffle } from "@/lib/day-test";
import { markReadDone, useReadsDone } from "@/lib/read-progress";
import type { StoryAudio } from "@/lib/story-audio";

interface DailyReadReaderProps {
  read: DailyRead;
  day: number;
  minutes: number;
  next: ReadListItem | null;
  initialSavedWords: string[];
  initialIsFavorite: boolean;
  accountDone: string[] | null;
  audio: StoryAudio | null;
}

// One daily read: the text with its note, then its key words, one grammar point, a short check and a question to
// answer in the note. Finishing the check marks the read as done.
export function DailyReadReader({ read, day, minutes, next, initialSavedWords, initialIsFavorite, accountDone, audio }: DailyReadReaderProps) {
  const inlineImage = getReadInlineImage(read.id);
  const blocks: ArticleBlock[] = read.blocks.flatMap((block): ArticleBlock[] => {
    if (block.type !== "img") return [block];
    return inlineImage ? [{ type: "figure", figure: <PhotoFigure image={inlineImage} caption={block.text} /> }] : [];
  });

  return (
    <ArticleLayout
      id={read.id}
      initialSavedWords={initialSavedWords}
      note={{ lessonKey: `read:${read.id}`, title: read.title, href: getReadHref(read.id) }}
      blocks={blocks}
      audio={audio}
      header={
        <>
          <div className="flex items-center justify-between gap-3">
            <Breadcrumbs items={[{ label: "Daily read", href: "/read" }, { label: read.title }]} className="min-w-0" />
            <FavoriteButton videoId={read.id} title={read.title} initialIsFavorite={initialIsFavorite} />
          </div>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-accent">
            Day {day} · {read.topic}
            <span className="text-muted"> · {minutes} min read</span>
          </p>
          <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">{read.title}</h1>
          <p className="mt-2 text-muted">{read.summary}</p>
          <PhotoFigure image={getReadImage(read.id)} isPriority className="mt-4" />
        </>
      }
      renderAfter={(notes) => <ReadExtras read={read} day={day} next={next} notes={notes} accountDone={accountDone} />}
    />
  );
}

interface ReadExtrasProps {
  read: DailyRead;
  day: number;
  next: ReadListItem | null;
  notes: ArticleNotes;
  accountDone: string[] | null;
}

function ReadExtras({ read, day, next, notes, accountDone }: ReadExtrasProps) {
  const done = useReadsDone(accountDone);
  const isSignedIn = accountDone !== null;
  const isDone = done.has(read.id);
  const [picks, setPicks] = useState<(number | null)[]>(() => read.questions.map(() => null));
  const isChecked = picks.every((pick) => pick !== null);

  const handlePick = (question: number, option: number) => {
    if (picks[question] !== null) return;
    const nextPicks = picks.map((pick, i) => (i === question ? option : pick));
    setPicks(nextPicks);
    if (nextPicks.every((pick) => pick !== null)) markReadDone(read.id, isSignedIn);
  };

  const handleThink = () => {
    const { note } = notes;
    if (note.loadState === "ready" && !note.content.includes(read.think)) {
      note.setContent(`${note.content.trimEnd()}${note.content.trim() ? "\n\n" : ""}Think about it: ${read.think}\n`);
    }
    notes.showNotes();
  };

  return (
    <div className="mt-10 space-y-6">
      <section aria-labelledby="try-this" className="rounded-3xl border-2 border-accent bg-accent-soft p-5">
        <h2 id="try-this" className="flex items-center gap-2 font-extrabold text-accent">
          <Icon name="check" className="size-5" />
          Try this
        </h2>
        <p className="mt-2 text-lg text-ink">{read.apply}</p>
      </section>

      <section aria-labelledby="read-more">
        <h2 id="read-more" className="font-extrabold text-ink">
          Read more
        </h2>
        <ul className="mt-2 space-y-1.5">
          {read.sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 font-semibold text-brand underline-offset-2 hover:underline"
              >
                <Icon name="chevronRight" className="mt-1 size-4 shrink-0" />
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="key-words" className="card p-5">
        <h2 id="key-words" className="font-extrabold text-ink">
          Key words
        </h2>
        <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {read.words.map((item) => (
            <div key={item.word}>
              <dt className="font-bold text-ink">{item.word}</dt>
              <dd className="text-sm text-muted">{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="grammar" className="card p-5">
        <h2 id="grammar" className="font-extrabold text-ink">
          Grammar: {read.grammar.point}
        </h2>
        <p className="mt-2 text-muted">{read.grammar.explanation}</p>
        <ul className="mt-3 space-y-1.5">
          {read.grammar.examples.map((example) => (
            <li key={example} className="border-l-4 border-brand-soft pl-3 text-ink">
              {example}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="check" className="card p-5">
        <h2 id="check" className="font-extrabold text-ink">
          Check your understanding
        </h2>
        <ol className="mt-3 space-y-5">
          {read.questions.map((question, q) => (
            <li key={question.question}>
              <p className="font-semibold text-ink">
                {q + 1}. {question.question}
              </p>
              <div className="mt-2 grid gap-2">
                {shuffle(
                  question.options.map((option, o) => ({ option, o })),
                  Number(read.id.replace(/\D/g, "")) * 31 + q * 10,
                ).map(({ option, o }) => {
                  const pick = picks[q];
                  const isRight = o === question.answer;
                  const state =
                    pick === null
                      ? ""
                      : isRight
                        ? "border-green-600 bg-green-50 text-green-800 dark:bg-green-500/15 dark:text-green-300"
                        : pick === o
                          ? "border-red-500 text-red-600 dark:text-red-400"
                          : "opacity-60";
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handlePick(q, o)}
                      disabled={pick !== null}
                      className={`flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-left text-ink ${state}`}
                    >
                      <span className="min-w-0 flex-1">{option}</span>
                      {pick !== null && isRight && <Icon name="check" className="size-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="think" className="card border-brand/40 p-5">
        <h2 id="think" className="font-extrabold text-ink">
          Think about it
        </h2>
        <p className="mt-2 text-lg text-ink">{read.think}</p>
        <button type="button" onClick={handleThink} className="btn-3d mt-4 gap-2 px-4 py-2.5 text-sm">
          <Icon name="note" className="size-4" />
          Answer in my notes
        </button>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        {isDone || isChecked ? (
          <span className="sk-review inline-flex items-center gap-1.5 font-bold text-sk">
            <Icon name="check" className="size-5" />
            Done
          </span>
        ) : (
          <button type="button" onClick={() => markReadDone(read.id, isSignedIn)} className="btn-3d px-4 py-2.5 text-sm">
            Mark as read
          </button>
        )}
        {/* The read is part of that day in the 30-day plan. */}
        {(isDone || isChecked) && day <= PLAN_DAYS && (
          <Link href={getPlanTalkHref(day)} className="btn-3d btn-brand px-4 py-2.5 text-sm">
            <Icon name="mic" className="size-4" />
            {isRepeatDay(day) ? "Talk with Emma" : "Talk about it with Emma"}
          </Link>
        )}
        {next && (
          <Link href={getReadHref(next.id)} className="ml-auto inline-flex items-center gap-1 font-bold text-brand">
            Next: {next.title}
            <Icon name="chevronRight" className="size-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
