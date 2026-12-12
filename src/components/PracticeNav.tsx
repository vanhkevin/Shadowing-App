"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

interface PracticeNavProps {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onListen: () => void;
  // At the last sentence the next button finishes the lesson instead.
  onFinish?: () => void;
  children: ReactNode;
}

export function PracticeNav({ index, total, onPrev, onNext, onListen, onFinish, children }: PracticeNavProps) {
  return (
    <div className="mt-4 grid grid-cols-[1fr_1.4fr_1.4fr_1fr] gap-2">
      <button type="button" className="btn-3d py-3" onClick={onPrev} disabled={index === 0} aria-label="Previous sentence">
        <Icon name="prev" />
      </button>
      <button type="button" className="btn-3d py-3 text-sm" onClick={onListen}>
        <Icon name="play" className="size-4" />
        Listen
      </button>
      {children}
      <NextOrFinishButton index={index} total={total} onNext={onNext} onFinish={onFinish} />
    </div>
  );
}

interface NextOrFinishButtonProps {
  index: number;
  total: number;
  onNext: () => void;
  onFinish?: () => void;
}

export function NextOrFinishButton({ index, total, onNext, onFinish }: NextOrFinishButtonProps) {
  const isLast = index >= total - 1;
  if (isLast && onFinish) {
    return (
      <button type="button" className="sk-review btn-3d border-sk bg-sk py-3 text-white dark:text-black" onClick={onFinish} aria-label="Finish the lesson">
        <Icon name="check" />
      </button>
    );
  }
  return (
    <button type="button" className="btn-3d py-3" onClick={onNext} disabled={isLast} aria-label="Next sentence">
      <Icon name="next" />
    </button>
  );
}
