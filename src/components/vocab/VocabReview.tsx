"use client";

import { useState } from "react";
import { gradeVocabWord } from "@/app/actions";
import { WordDrill } from "@/components/vocab/WordDrill";
import type { PathWord } from "@/data/vocab-path";
import { useClipVoice } from "@/hooks/useClipVoice";
import { buildReview } from "@/lib/vocab-drill";
import type { WordClip } from "@/lib/vocab-path";

export interface ReviewWord {
  word: PathWord;
  intervalDays: number;
  like: PathWord[];
}

interface VocabReviewProps {
  words: ReviewWord[];
  clips: Record<string, WordClip>;
  onClose: () => void;
  onDone?: () => void;
}

// The words that are due: each answer sets when the word comes back.
export function VocabReview({ words, clips, onClose, onDone }: VocabReviewProps) {
  const voice = useClipVoice(clips);
  const [items] = useState(() => buildReview(words));
  const [unsaved, setUnsaved] = useState(0);

  const grade = async (word: PathWord, isRight: boolean) => {
    const result = await gradeVocabWord({ word: word.key, isRight }).catch(() => null);
    if (!result?.ok) setUnsaved((count) => count + 1);
  };

  return (
    <WordDrill
      title="Review"
      items={items}
      voice={voice}
      onClose={onClose}
      onDone={() => onDone?.()}
      onAnswer={(word, isRight) => void grade(word, isRight)}
      doneDetail={unsaved > 0 ? `${unsaved} of your answers couldn't be saved. Those words stay due.` : "The ones you missed come back tomorrow, the others later and later."}
    />
  );
}
