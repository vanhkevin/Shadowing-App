"use client";

import { useState, type ReactNode } from "react";
import { BottomSheet } from "@/components/BottomSheet";

interface InfoButtonProps {
  title: string;
  children: ReactNode;
}

// A "?" that opens what a page is about, so the page itself can start with its content.
export function InfoButton({ title, children }: InfoButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-label={`About ${title}`}
        className="grid size-11 shrink-0 place-items-center rounded-full"
      >
        <span aria-hidden className="grid size-8 place-items-center rounded-full bg-brand-soft font-extrabold text-brand">
          ?
        </span>
      </button>
      {isOpen && (
        <BottomSheet title={title} onClose={() => setIsOpen(false)}>
          <div className="space-y-3 pb-2 leading-relaxed text-ink">{children}</div>
        </BottomSheet>
      )}
    </>
  );
}
