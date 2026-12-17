"use client";

import { useEffect, useRef, useState } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Icon } from "@/components/Icon";
import { Words } from "@/components/TranscriptRow";
import { WordLookupSheet } from "@/components/WordLookupSheet";
import { splitSentences } from "@/data/stories";
import { READER_SIZES, READER_SPACINGS, useReaderPrefs } from "@/hooks/useReaderPrefs";
import { useWordLookup } from "@/hooks/useWordLookup";
import { getArticleHref, getTopicHref } from "@/lib/news";
import { speak } from "@/lib/speech";
import type { TechArticle } from "@/lib/tech-news";
import { NoteEditor } from "@/components/notes/NoteEditor";
import { useLessonNote } from "@/hooks/useLessonNote";

interface TechArticleReaderProps {
  article: TechArticle;
  dateLabel: string | null;
  initialSavedWords: string[];
  initialIsFavorite: boolean;
}

const RATES = [1, 0.9, 0.75];
const MAX_QUOTE_CHARS = 500;

// An article republished from The Conversation under CC BY-ND: its words stay as written, it credits the authors
// and the source at the top, and it shows their page counter. Listening uses the voice on the learner's device.
// The learner's note for the article sits beside it on wide screens (7/3) and behind a tab on phones.
export function TechArticleReader({ article, dateLabel, initialSavedWords, initialIsFavorite }: TechArticleReaderProps) {
  const { lookup, openWord, sheetProps } = useWordLookup(article.id, initialSavedWords);
  const { prefs } = useReaderPrefs();
  const [active, setActive] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [rateIndex, setRateIndex] = useState(0);
  const playingRef = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"article" | "notes">("article");
  const [quoteText, setQuoteText] = useState<string | null>(null);
  const note = useLessonNote({ lessonKey: `tech:${article.id}`, title: article.title, href: getArticleHref(article.id) });

  // The text selected in the article, for "Add quote". Kept while the learner moves to the note to use it.
  useEffect(() => {
    const handleSelection = () => {
      const selection = document.getSelection();
      if (!selection || !bodyRef.current?.contains(selection.anchorNode)) return;
      const text = selection.toString().replace(/\s+/g, " ").trim().slice(0, MAX_QUOTE_CHARS);
      setQuoteText(text || null);
    };
    document.addEventListener("selectionchange", handleSelection);
    return () => document.removeEventListener("selectionchange", handleSelection);
  }, []);

  const blocks = article.blocks.map((block) => ({ ...block, sentences: splitSentences(block.text) }));
  const sentences = blocks.flatMap((block) => block.sentences);

  useEffect(() => () => speechSynthesis.cancel(), []);

  const stop = () => {
    playingRef.current = false;
    setIsPlaying(false);
    speechSynthesis.cancel();
  };

  const playFrom = (index: number, rate = RATES[rateIndex]) => {
    if (index >= sentences.length) {
      stop();
      setActive(-1);
      return;
    }
    playingRef.current = true;
    setIsPlaying(true);
    setActive(index);
    speak(sentences[index], "us", rate, () => {
      if (playingRef.current) playFrom(index + 1, rate);
    });
  };

  const handleRate = () => {
    const next = (rateIndex + 1) % RATES.length;
    setRateIndex(next);
    if (playingRef.current) playFrom(Math.max(active, 0), RATES[next]);
  };

  const handleWordClick = (token: string, sentence: string) => {
    if (openWord(token, sentence)) stop();
  };

  let sentenceIndex = -1;
  const renderSentences = (block: (typeof blocks)[number]) =>
    block.sentences.map((sentence) => {
      const index = ++sentenceIndex;
      return (
        <span key={index}>
          <span onClick={() => playFrom(index)} className={`cursor-pointer rounded-md transition-colors ${index === active ? "bg-brand-soft" : ""}`}>
            <Words text={sentence} activeWord={-1} onWordClick={handleWordClick} />
          </span>{" "}
        </span>
      );
    });

  return (
    <div className="mx-auto w-full max-w-7xl lg:grid lg:grid-cols-10 lg:gap-8 lg:px-8">
      <article
        className={`mx-auto w-full max-w-2xl px-4 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:px-8 md:pt-8 lg:col-span-7 lg:max-w-3xl lg:px-0 lg:pb-32 ${
          view === "notes" ? "pb-4" : "pb-44 md:pb-32"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <Breadcrumbs
            items={[{ label: "News", href: "/news" }, { label: article.topic, href: getTopicHref(article.topic) }, { label: article.title }]}
            className="min-w-0"
          />
          <FavoriteButton videoId={article.id} title={article.title} initialIsFavorite={initialIsFavorite} />
        </div>
        <p className="mt-2 text-xs font-bold uppercase tracking-wide text-accent">
          Estimated level ≈{article.level}
          {dateLabel && <span className="text-muted"> · {dateLabel}</span>}
        </p>
        <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-ink md:text-3xl">{article.title}</h1>
        <p className="mt-2 text-sm text-ink">{article.authors.join("; ")}</p>
        <p className="mt-1 text-sm text-muted">
          Republished from{" "}
          <a href={article.source_url} target="_blank" rel="noopener" className="font-semibold text-brand">
            The Conversation
          </a>{" "}
          under{" "}
          <a href="https://creativecommons.org/licenses/by-nd/4.0/" target="_blank" rel="noopener license" className="font-semibold text-brand">
            CC BY-ND 4.0
          </a>
          . Read the original for its images and links.
        </p>
        <p className="mt-1 text-sm text-muted">Tap a word for its meaning. Tap a sentence to hear it. Select text to quote it in your notes.</p>

        <div
          role="tablist"
          aria-label="Article or notes"
          className="mt-4 grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1 lg:hidden"
        >
          {(["article", "notes"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={view === tab}
              onClick={() => setView(tab)}
              className={`rounded-xl py-2 text-sm font-bold ${view === tab ? "bg-ink text-cream" : "text-muted"}`}
            >
              {tab === "article" ? "Article" : note.hasNote ? "My notes •" : "My notes"}
            </button>
          ))}
        </div>

        <div
          ref={bodyRef}
          lang="en"
          className={`mt-5 space-y-[0.9em] text-ink ${view === "notes" ? "max-lg:hidden" : ""}`}
          style={{ fontSize: READER_SIZES[prefs.sizeIndex], lineHeight: READER_SPACINGS[prefs.spacing] }}
        >
          {blocks.map((block, i) => {
            if (block.type === "h") {
              return (
                <h2 key={i} className="pt-2 font-extrabold">
                  {renderSentences(block)}
                </h2>
              );
            }
            if (block.type === "li") {
              return (
                <p key={i} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span className="min-w-0">{renderSentences(block)}</span>
                </p>
              );
            }
            return <p key={i}>{renderSentences(block)}</p>;
          })}
        </div>

        {article.disclosure && <p className={`mt-8 text-xs italic text-muted ${view === "notes" ? "max-lg:hidden" : ""}`}>{article.disclosure}</p>}

        {/* The page counter The Conversation requires for republished articles. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- a 1x1 counter must load as they serve it */}
        <img src={article.counter_url} alt="" width={1} height={1} className="absolute size-px" />

        <div
          className={`fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] z-30 px-4 md:bottom-6 ${view === "notes" ? "max-lg:hidden" : ""}`}
        >
          <div className="mx-auto flex max-w-md items-center gap-2 card p-2 shadow-lg">
            <button
              type="button"
              onClick={() => playFrom(Math.max(active - 1, 0))}
              className="btn-3d size-11 rounded-full"
              aria-label="Previous sentence"
            >
              <Icon name="prev" className="size-5" />
            </button>
            <button
              type="button"
              onClick={isPlaying ? stop : () => playFrom(Math.max(active, 0))}
              className="btn-3d btn-brand size-12 rounded-full"
              aria-label={isPlaying ? "Pause" : "Listen"}
            >
              <Icon name={isPlaying ? "pause" : "play"} className="size-6" />
            </button>
            <button type="button" onClick={() => playFrom(active + 1)} className="btn-3d size-11 rounded-full" aria-label="Next sentence">
              <Icon name="next" className="size-5" />
            </button>
            <p className="min-w-0 flex-1 truncate px-1 text-sm text-muted">
              {active >= 0 ? `${active + 1} / ${sentences.length}` : `${sentences.length} sentences`}
            </p>
            <button type="button" onClick={handleRate} className="btn-3d px-3 py-2 text-sm font-bold" aria-label="Reading speed">
              {RATES[rateIndex]}×
            </button>
          </div>
        </div>

        {lookup && sheetProps && <WordLookupSheet {...sheetProps} />}
      </article>

      <aside
        aria-label="My notes"
        className={`flex flex-col px-4 pb-[calc(env(safe-area-inset-bottom)+6.5rem)] md:px-8 lg:sticky lg:top-0 lg:col-span-3 lg:h-dvh lg:px-0 lg:py-8 ${
          view === "article" ? "max-lg:hidden" : "min-h-[65dvh]"
        }`}
      >
        <h2 className="hidden font-extrabold text-ink lg:block">My notes</h2>
        <p className="hidden text-sm text-muted lg:block">Saved with this article.</p>
        <NoteEditor note={note} quoteText={quoteText} placeholder="The main idea, new words and phrases, what you think about it…" />
      </aside>
    </div>
  );
}
