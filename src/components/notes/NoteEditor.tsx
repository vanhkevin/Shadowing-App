"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/Icon";
import { useAuth } from "@/hooks/useAuth";
import type { useLessonNote } from "@/hooks/useLessonNote";
import { formatTime } from "@/lib/lesson";
import type { NoteTarget } from "@/lib/note-target";

const TIMESTAMP = /\[(\d{1,2}):(\d{2})\]/g;
const BACK_SECONDS = 5;

function getTodayHeading(): string {
  const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  return `--- ${date} ---`;
}

interface NoteEditorProps {
  note: ReturnType<typeof useLessonNote>;
  media?: NoteTarget["media"];
  // Journal: writing down what was heard, with the text hidden. Each day's writing starts under that day's date.
  isJournal?: boolean;
  autoFocus?: boolean;
  onLeave?: () => void;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  onTypingChange?: (isTyping: boolean) => void;
}

// The note itself: tools to quote the video, the text, links to the times in it, and whether it is saved.
export function NoteEditor({
  note,
  media,
  isJournal = false,
  autoFocus = false,
  onLeave,
  isPlaying = false,
  onTogglePlay,
  onTypingChange,
}: NoteEditorProps) {
  const { signInWithGoogle } = useAuth();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // The date heading added when the journal was opened today, removed again if nothing is written under it.
  const addedHeadingRef = useRef<string | null>(null);

  if (note.loadState === "loading") return <div className="mt-3 min-h-24 flex-1 animate-pulse rounded-2xl bg-cream" />;
  if (note.loadState === "failed") return <p className="mt-3 text-sm text-red-600">Couldn&apos;t load your note. Please try again later.</p>;
  if (note.loadState === "signed-out") {
    return (
      <div className="mt-3 rounded-2xl bg-cream p-3">
        <p className="text-sm text-muted">
          {isJournal
            ? "Sign in to keep a dated journal of what you hear in every video."
            : "Sign in to keep notes for every lesson, on all your devices."}
        </p>
        <button type="button" onClick={signInWithGoogle} className="btn-3d btn-brand mt-3 px-4 py-2 text-sm">
          Sign in
        </button>
      </div>
    );
  }

  const moveCursor = (at: number) =>
    requestAnimationFrame(() => {
      const box = textareaRef.current;
      box?.focus();
      box?.setSelectionRange(at, at);
    });

  // The journal's text with today's date heading at the end, if today has none yet.
  const withTodayHeading = (value: string): string => {
    const heading = getTodayHeading();
    if (!isJournal || value.includes(heading)) return value;
    addedHeadingRef.current = heading;
    return `${value.trimEnd()}${value.trim() ? "\n\n" : ""}${heading}\n`;
  };

  // Puts text where the cursor is (at the end when the note isn't being edited) and keeps typing after it.
  const insert = (text: string) => {
    const box = textareaRef.current;
    const isEditing = box !== null && document.activeElement === box;
    const value = isEditing ? note.content : withTodayHeading(note.content);
    const at = isEditing ? box.selectionStart : value.length;
    const before = value.slice(0, at);
    const after = value.slice(at);
    // A new line, unless the current one is empty or holds only a time, so "[3:24] "sentence"" stays together.
    const lastLine = before.split("\n").pop() ?? "";
    const needsBreak = lastLine.trim() !== "" && !/^\[\d{1,2}:\d{2}\]\s*$/.test(lastLine);
    const piece = `${needsBreak ? "\n" : ""}${text} `;
    note.setContent(before + piece + after);
    moveCursor(at + piece.length);
  };

  const handleFocus = () => {
    onTypingChange?.(true);
    const next = withTodayHeading(note.content);
    if (next === note.content) return;
    note.setContent(next);
    moveCursor(next.length);
  };

  const handleBlur = () => {
    onTypingChange?.(false);
    const heading = addedHeadingRef.current;
    if (heading && note.content.trimEnd().endsWith(heading)) {
      note.setContent(note.content.trimEnd().slice(0, -heading.length).trimEnd());
      addedHeadingRef.current = null;
      return;
    }
    void note.save();
  };

  const stamps = media ? [...new Set([...note.content.matchAll(TIMESTAMP)].map((m) => Number(m[1]) * 60 + Number(m[2])))].slice(0, 8) : [];
  // Tools keep the cursor in the note, so tapping one while writing doesn't end the edit.
  const keepFocus = (event: { preventDefault: () => void }) => event.preventDefault();
  const toolClass = "flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:bg-cream";

  return (
    <>
      {media && (
        <div className="mt-3 flex flex-wrap gap-2">
          {isJournal && (
            <button
              type="button"
              onPointerDown={keepFocus}
              onClick={() => media.seekTo(Math.max(0, media.getTime() - BACK_SECONDS))}
              className={toolClass}
            >
              <Icon name="chevronLeft" className="size-3.5" />
              Back {BACK_SECONDS}s
            </button>
          )}
          <button type="button" onPointerDown={keepFocus} onClick={() => insert(`[${formatTime(media.getTime())}]`)} className={toolClass}>
            <Icon name="clock" className="size-3.5" />
            Add time
          </button>
          {onTogglePlay && (
            <button type="button" onPointerDown={keepFocus} onClick={onTogglePlay} className={toolClass}>
              <Icon name={isPlaying ? "pause" : "play"} className="size-3.5" />
              {isPlaying ? "Pause" : "Play"}
            </button>
          )}
          {!isJournal && (
            <button
              type="button"
              onPointerDown={keepFocus}
              onClick={() => {
                const sentence = media.getSentence();
                if (sentence) insert(`"${sentence}"`);
              }}
              className={toolClass}
            >
              <Icon name="chat" className="size-3.5" />
              Add sentence
            </button>
          )}
        </div>
      )}
      <textarea
        ref={textareaRef}
        value={note.content}
        onChange={(event) => note.setContent(event.target.value)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label={isJournal ? "What you heard" : "Note"}
        lang="en"
        maxLength={20000}
        autoFocus={autoFocus}
        placeholder={
          isJournal
            ? "Write down what you hear, word for word or just the idea. Each day starts under its own date."
            : "New words, useful phrases, anything you want to remember…"
        }
        className="mt-3 block min-h-24 w-full flex-1 resize-none rounded-2xl border border-line bg-cream px-4 py-3 text-base leading-relaxed text-ink outline-none placeholder:text-muted focus:border-brand"
      />
      {stamps.length > 0 && media && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-muted">Jump to</span>
          {stamps.map((seconds) => (
            <button
              key={seconds}
              type="button"
              onClick={() => media.seekTo(seconds)}
              className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-bold tabular-nums text-brand hover:bg-brand hover:text-on-brand"
            >
              {formatTime(seconds)}
            </button>
          ))}
        </div>
      )}
      <div className="mt-2 flex items-center justify-between gap-2 text-xs">
        <button type="button" onClick={() => void note.save()} className={note.hasError ? "font-semibold text-red-600" : "text-muted"}>
          {note.status}
        </button>
        <Link href="/notes" onClick={onLeave} className="text-sm font-semibold text-brand hover:text-brand-dark">
          All my notes →
        </Link>
      </div>
    </>
  );
}
