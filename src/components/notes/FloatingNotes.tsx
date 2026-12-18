"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/Icon";
import { NoteEditor } from "@/components/notes/NoteEditor";
import { useLessonNote } from "@/hooks/useLessonNote";
import { GENERAL_NOTE, useNoteTarget, type NoteTarget } from "@/lib/note-target";

// Full-screen or staff pages where a floating button would only get in the way. Video lessons have notes of
// their own: a Notes tab and the Journal mode.
const HIDDEN_ON = ["/clips", "/admin", "/auth", "/placement", "/share-card", "/watch", "/news/article", "/read"];
const POSITION_KEY = "notes-button";
const DRAG_THRESHOLD_PX = 6;
const BUTTON_PX = 56;
const EDGE_GAP_PX = 16;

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
      <NoteEditor note={note} media={target.media} autoFocus onLeave={onClose} />
    </section>
  );
}
