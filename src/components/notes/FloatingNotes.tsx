"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/Icon";
import { useAuth } from "@/hooks/useAuth";
import { useLessonNote } from "@/hooks/useLessonNote";
import { formatTime } from "@/lib/lesson";
import { GENERAL_NOTE, useNoteTarget, type NoteTarget } from "@/lib/note-target";

// Full-screen or staff pages where a floating button would only get in the way.
const HIDDEN_ON = ["/clips", "/admin", "/auth", "/placement", "/share-card"];
const POSITION_KEY = "notes-button";
const DRAG_THRESHOLD_PX = 6;
const BUTTON_PX = 56;
const EDGE_GAP_PX = 16;
const TIMESTAMP = /\[(\d{1,2}):(\d{2})\]/g;

interface ButtonPosition {
  side: "left" | "right";
  // Distance from the top of the window as a share of its height, so it survives rotating the phone.
  top: number;
}

function readPosition(): ButtonPosition | null {
  try {
    const value = JSON.parse(localStorage.getItem(POSITION_KEY) ?? "null") as ButtonPosition | null;
    return value && (value.side === "left" || value.side === "right") && typeof value.top === "number" ? value : null;
  } catch {
    return null;
  }
}

function isTyping(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}

// A notes button that floats over every page, can be dragged to either edge, and opens a note for
// whatever is on screen: the lesson's own note, or General notes elsewhere.
export function FloatingNotes() {
  const pathname = usePathname();
  const target = useNoteTarget() ?? GENERAL_NOTE;
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<ButtonPosition | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    // localStorage only exists in the browser, so the saved spot is read after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPosition(readPosition());
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) setIsOpen(false);
      if (event.key.toLowerCase() === "n" && !event.ctrlKey && !event.metaKey && !event.altKey && !isTyping(event.target)) {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (!hasMounted || HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`))) return null;

  const handleMove = (next: ButtonPosition) => {
    setPosition(next);
    localStorage.setItem(POSITION_KEY, JSON.stringify(next));
  };

  return <NotesWidget key={target.lessonKey} target={target} isOpen={isOpen} onToggle={setIsOpen} position={position} onMove={handleMove} />;
}

interface NotesWidgetProps {
  target: NoteTarget;
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
  position: ButtonPosition | null;
  onMove: (position: ButtonPosition) => void;
}

function NotesWidget({ target, isOpen, onToggle, position, onMove }: NotesWidgetProps) {
  const note = useLessonNote(target);
  const side = position?.side ?? "right";
  const [dragTop, setDragTop] = useState<number | null>(null);
  const dragRef = useRef<{ startY: number; startX: number; isDragging: boolean } | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startX: event.clientX, startY: event.clientY, isDragging: false };
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (!drag.isDragging && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_THRESHOLD_PX) return;
    drag.isDragging = true;
    setDragTop(Math.min(Math.max(event.clientY - BUTTON_PX / 2, EDGE_GAP_PX), window.innerHeight - BUTTON_PX - EDGE_GAP_PX));
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.isDragging) return onToggle(!isOpen);
    const top = Math.min(Math.max(event.clientY - BUTTON_PX / 2, EDGE_GAP_PX), window.innerHeight - BUTTON_PX - EDGE_GAP_PX);
    setDragTop(null);
    onMove({ side: event.clientX < window.innerWidth / 2 ? "left" : "right", top: top / window.innerHeight });
  };

  const top = dragTop ?? (position ? position.top * window.innerHeight : null);

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close notes" : `Notes for ${target.title}`}
        aria-expanded={isOpen}
        title="Notes (N)"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onToggle(!isOpen);
          }
        }}
        // Moves under the finger while dragged, then the saved spot. By default it sits on the right edge, clear of
        // the audio bars and the tab bar at the bottom of phone screens.
        style={top === null ? undefined : { top }}
        className={`fixed z-[45] grid size-14 touch-none select-none place-items-center rounded-full bg-ink text-cream shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] transition-[transform,background-color] active:scale-95 ${
          side === "left" ? "left-4" : "right-4"
        } ${top === null ? "top-[58dvh] md:bottom-6 md:top-auto" : ""} ${isOpen ? "bg-brand text-on-brand" : ""}`}
      >
        <Icon name={isOpen ? "close" : "note"} className="size-6" />
        {note.hasNote && !isOpen && <span aria-hidden="true" className="absolute right-1 top-1 size-3 rounded-full border-2 border-ink bg-accent" />}
      </button>

      {isOpen && <NotesPanel target={target} note={note} side={side} onClose={() => onToggle(false)} />}
    </>
  );
}

interface NotesPanelProps {
  target: NoteTarget;
  note: ReturnType<typeof useLessonNote>;
  side: "left" | "right";
  onClose: () => void;
}

function NotesPanel({ target, note, side, onClose }: NotesPanelProps) {
  const { signInWithGoogle } = useAuth();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { media } = target;

  // Puts text where the cursor is and keeps typing after it.
  const insert = (text: string) => {
    const box = textareaRef.current;
    const value = note.content;
    const at = box ? box.selectionStart : value.length;
    const before = value.slice(0, at);
    const after = value.slice(at);
    // A new line, unless the current one is empty or holds only a time, so "[3:24] "sentence"" stays together.
    const lastLine = before.split("\n").pop() ?? "";
    const needsBreak = lastLine.trim() !== "" && !/^\[\d{1,2}:\d{2}\]\s*$/.test(lastLine);
    const piece = `${needsBreak ? "\n" : ""}${text} `;
    note.setContent(before + piece + after);
    requestAnimationFrame(() => {
      box?.focus();
      box?.setSelectionRange(at + piece.length, at + piece.length);
    });
  };

  const stamps = media ? [...new Set([...note.content.matchAll(TIMESTAMP)].map((m) => Number(m[1]) * 60 + Number(m[2])))].slice(0, 8) : [];

  return (
    <section
      role="dialog"
      aria-label="Notes"
      className={`fixed inset-x-0 bottom-0 z-[65] flex h-[55dvh] animate-fade-up flex-col rounded-t-3xl border border-line bg-surface p-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.35)] md:inset-x-auto md:bottom-24 md:h-[28rem] md:w-[23rem] md:rounded-3xl md:pb-4 ${
        side === "left" ? "md:left-4" : "md:right-4"
      }`}
    >
      <header className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Notes for</p>
          <p className="truncate font-extrabold text-ink">{target.title}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notes"
          className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-cream"
        >
          <Icon name="close" className="size-5" />
        </button>
      </header>

      {note.loadState === "loading" && <div className="mt-3 flex-1 animate-pulse rounded-2xl bg-cream" />}
      {note.loadState === "failed" && <p className="mt-3 text-sm text-red-600">Couldn&apos;t load your note. Please try again later.</p>}
      {note.loadState === "signed-out" && (
        <div className="mt-3 rounded-2xl bg-cream p-3">
          <p className="text-sm text-muted">Sign in to keep notes for every lesson, on all your devices.</p>
          <button type="button" onClick={signInWithGoogle} className="btn-3d btn-brand mt-3 px-4 py-2 text-sm">
            Sign in
          </button>
        </div>
      )}

      {note.loadState === "ready" && (
        <>
          {media && (
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => insert(`[${formatTime(media.getTime())}]`)}
                className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-ink hover:bg-cream"
              >
                <Icon name="clock" className="size-3.5" />
                Add time
              </button>
              <button
                type="button"
                onClick={() => {
                  const sentence = media.getSentence();
                  if (sentence) insert(`"${sentence}"`);
                }}
                className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-ink hover:bg-cream"
              >
                <Icon name="chat" className="size-3.5" />
                Add sentence
              </button>
            </div>
          )}
          <textarea
            ref={textareaRef}
            value={note.content}
            onChange={(event) => note.setContent(event.target.value)}
            onBlur={() => void note.save()}
            aria-label="Note"
            lang="en"
            maxLength={20000}
            autoFocus
            placeholder="New words, useful phrases, anything you want to remember…"
            className="mt-3 block min-h-0 w-full flex-1 resize-none rounded-2xl border border-line bg-cream px-4 py-3 text-base leading-relaxed text-ink outline-none placeholder:text-muted focus:border-brand"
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
            <Link href="/notes" onClick={onClose} className="text-sm font-semibold text-brand hover:text-brand-dark">
              All my notes →
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
