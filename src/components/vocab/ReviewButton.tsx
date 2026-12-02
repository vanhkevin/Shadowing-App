"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { VocabReview, type ReviewWord } from "@/components/vocab/VocabReview";
import { useUrlParam } from "@/hooks/useUrlParam";
import type { WordClip } from "@/lib/vocab-path";

const isReviewStep = (value: string): value is "review" => value === "review";

interface ReviewButtonProps {
  words: ReviewWord[];
  clips: Record<string, WordClip>;
  // The main thing to do, when today's new words are done.
  isMain: boolean;
}

export function ReviewButton({ words, clips, isMain }: ReviewButtonProps) {
  const router = useRouter();
  // Kept while the review is open, though the page behind it may refresh.
  const [open, setOpen] = useState<ReviewWord[]>(words);
  // In the URL (?step=review), so the back button closes it.
  const step = useUrlParam("step", isReviewStep);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(words);
          step.open("review");
        }}
        className={`inline-flex min-h-11 items-center rounded-full px-5 font-bold ${isMain ? "bg-on-brand text-brand" : "border border-on-brand/50"}`}
      >
        Review {words.length}
      </button>
      {step.value && (
        <VocabReview
          words={open}
          clips={clips}
          onClose={() => {
            step.close();
            router.refresh();
          }}
        />
      )}
    </>
  );
}
