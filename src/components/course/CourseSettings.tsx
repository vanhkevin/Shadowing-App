"use client";

import { useState, type ReactNode } from "react";
import { BottomSheet } from "@/components/BottomSheet";
import { Icon } from "@/components/Icon";

// The course's choices (its videos and its plan), out of the way until they are needed.
export function CourseSettings({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-label="Course settings"
        className="grid size-11 shrink-0 place-items-center rounded-full text-ink active:bg-line"
      >
        <Icon name="settings" className="size-6" />
      </button>
      {isOpen && (
        <BottomSheet title="Course settings" onClose={() => setIsOpen(false)}>
          <div className="pb-2">{children}</div>
        </BottomSheet>
      )}
    </>
  );
}
