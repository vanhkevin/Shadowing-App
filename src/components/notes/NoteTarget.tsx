"use client";

import { useRegisterNoteTarget } from "@/lib/note-target";

interface NoteTargetProps {
  lessonKey: string;
  title: string;
  href: string;
}

// Tells the floating notes button which lesson this page is; renders nothing.
export function NoteTarget({ lessonKey, title, href }: NoteTargetProps) {
  useRegisterNoteTarget({ lessonKey, title, href });
  return null;
}
