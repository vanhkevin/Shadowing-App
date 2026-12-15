"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getLessonNote, saveLessonNote } from "@/app/actions";
import type { NoteTarget } from "@/lib/note-target";

export type NoteLoadState = "loading" | "signed-out" | "failed" | "ready";

const AUTOSAVE_MS = 1500;

// The learner's note for one lesson: loads it, saves as they type, and flushes unsaved text when the
// lesson changes or the page goes.
export function useLessonNote({ lessonKey, title, href }: NoteTarget) {
  const [loadState, setLoadState] = useState<NoteLoadState>("loading");
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  // Mirrors of content and saved for the save callback, which also runs on cleanup.
  const contentRef = useRef("");
  const savedRef = useRef("");

  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  useEffect(() => {
    let isCurrent = true;
    void (async () => {
      const result = await getLessonNote({ lessonKey }).catch(() => null);
      if (!isCurrent) return;
      if (!result) return setLoadState("failed");
      if (!result.ok) return setLoadState(result.error === "signed-out" ? "signed-out" : "failed");
      contentRef.current = savedRef.current = result.content;
      setContent(result.content);
      setSaved(result.content);
      setLoadState("ready");
    })();
    return () => {
      isCurrent = false;
    };
  }, [lessonKey]);

  const save = useCallback(async () => {
    const snapshot = contentRef.current;
    if (snapshot === savedRef.current) return;
    setIsSaving(true);
    const result = await saveLessonNote({ lessonKey, title: title.slice(0, 200), href, content: snapshot }).catch(() => null);
    setIsSaving(false);
    setHasError(!result?.ok);
    if (!result?.ok) return;
    savedRef.current = snapshot;
    setSaved(snapshot);
  }, [lessonKey, title, href]);

  const isDirty = content !== saved;
  useEffect(() => {
    if (!isDirty) return;
    const timer = setTimeout(() => void save(), AUTOSAVE_MS);
    return () => clearTimeout(timer);
  }, [content, isDirty, save]);

  useEffect(() => () => void save(), [save]);

  const status = hasError ? "Couldn't save. Tap to retry" : isSaving ? "Saving…" : isDirty ? "Unsaved" : "Saved";

  return { loadState, content, setContent, save, status, hasError, hasNote: saved.trim().length > 0 };
}
