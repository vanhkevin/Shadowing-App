"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { VocabReview, type ReviewWord } from "@/components/vocab/VocabReview";
import type { WordClip } from "@/lib/vocab-path";

interface ReviewButtonProps {
  words: ReviewWord[];
  clips: Record<string, WordClip>;
  // The main thing to do, when today's new words are done.
  isMain: boolean;
}

export function ReviewButton({ words, clips, isMain }: ReviewButtonProps) {
  const router = useRouter();
  // Kept while the review is open, though the page behind it may refresh.
  const [open, setOpen] = useState<ReviewWord[] | null>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(words)}
        className={`inline-flex min-h-11 items-center rounded-full px-5 font-bold ${isMain ? "bg-on-brand text-brand" : "border border-on-brand/50"}`}
      >
        Review {words.length}
      </button>
      {open && (
        <VocabReview
          words={open}
          clips={clips}
          onClose={() => {
            setOpen(null);
            router.refresh();
          }}
        />
      )}
    </>
  );
}
