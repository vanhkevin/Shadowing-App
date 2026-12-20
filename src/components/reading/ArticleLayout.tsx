"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { NoteEditor } from "@/components/notes/NoteEditor";
import { Words } from "@/components/TranscriptRow";
import { WordLookupSheet } from "@/components/WordLookupSheet";
import { splitSentences } from "@/data/stories";
import { useLessonNote } from "@/hooks/useLessonNote";
import { READER_SIZES, READER_SPACINGS, useReaderPrefs } from "@/hooks/useReaderPrefs";
import { useSentenceSpeech } from "@/hooks/useSentenceSpeech";
import { useWordLookup } from "@/hooks/useWordLookup";
import type { StoryAudio } from "@/lib/story-audio";

const MAX_QUOTE_CHARS = 500;

// A figure sits between paragraphs; it is not read aloud.
export type ArticleBlock = { type: "p" | "h" | "li"; text: string } | { type: "figure"; figure: ReactNode };

export interface ArticleNotes {
  note: ReturnType<typeof useLessonNote>;
  // Moves the learner to the note: the tab on phones; on wide screens it is already beside the text.
  showNotes: () => void;
}

interface ArticleLayoutProps {
  // Saved words are kept under this id.
  id: string;
  initialSavedWords: string[];
  note: { lessonKey: string; title: string; href: string };
  // Above the Article / My notes switch: breadcrumbs, title, credits.
  header: ReactNode;
  blocks: ArticleBlock[];
  // The recording of the blocks' text; the browser's own voice reads it otherwise.
  audio?: StoryAudio | null;
  // Under the text, hidden with it on the phone's notes tab: exercises, credits.
  renderAfter?: (notes: ArticleNotes) => ReactNode;
}

// A text to read with its note: the text in 7 columns and the note in 3 on wide screens, a tab switch on phones.
// Words open their meaning, sentences are read aloud, and selected text can be quoted into the note.
export function ArticleLayout({ id, initialSavedWords, note: noteTarget, header, blocks, audio = null, renderAfter }: ArticleLayoutProps) {
  const { lookup, openWord, sheetProps } = useWordLookup(id, initialSavedWords);
  const { prefs } = useReaderPrefs();
  const bodyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"article" | "notes">("article");
  const [quoteText, setQuoteText] = useState<string | null>(null);
  const note = useLessonNote(noteTarget);

  const shownBlocks = blocks.map((block) => ({ ...block, sentences: block.type === "figure" ? [] : splitSentences(block.text) }));
  const sentences = shownBlocks.flatMap((block) => block.sentences);
  const { active, isPlaying, rate, playFrom, stop, cycleRate } = useSentenceSpeech(sentences, audio);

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

  const handleWordClick = (token: string, sentence: string) => {
    if (openWord(token, sentence)) stop();
  };

  let sentenceIndex = -1;
  const renderSentences = (block: (typeof shownBlocks)[number]) =>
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

  const hiddenOnNotes = view === "notes" ? "max-lg:hidden" : "";
  const showNotes = () => {
    setView("notes");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto w-full max-w-7xl lg:grid lg:grid-cols-10 lg:gap-8 lg:px-8">
      <article
        className={`mx-auto w-full max-w-2xl px-4 pt-[calc(env(safe-area-inset-top)+0.25rem)] md:px-8 md:pt-8 lg:col-span-7 lg:max-w-3xl lg:px-0 lg:pb-32 ${
          view === "notes" ? "pb-4" : "pb-44 md:pb-32"
        }`}
      >
        {header}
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
          className={`mt-5 space-y-[0.9em] text-ink ${hiddenOnNotes}`}
          style={{ fontSize: READER_SIZES[prefs.sizeIndex], lineHeight: READER_SPACINGS[prefs.spacing] }}
        >
          {shownBlocks.map((block, i) => {
            if (block.type === "figure") {
              return (
                <div key={i} className="py-2">
                  {block.figure}
                </div>
              );
            }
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

        {renderAfter && <div className={hiddenOnNotes}>{renderAfter({ note, showNotes })}</div>}

        <div className={`fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] z-30 px-4 md:bottom-6 ${hiddenOnNotes}`}>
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
            <button type="button" onClick={cycleRate} className="btn-3d px-3 py-2 text-sm font-bold" aria-label="Reading speed">
              {rate}×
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
