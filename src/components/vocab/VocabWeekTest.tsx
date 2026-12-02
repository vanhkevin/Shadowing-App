"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { gradeVocabWord, setCourseBlockDone } from "@/app/actions";
import { WordDrill } from "@/components/vocab/WordDrill";
import type { PathWord } from "@/data/vocab-path";
import { VOCAB_PATH_ID } from "@/data/vocab-path-id";
import { useClipVoice } from "@/hooks/useClipVoice";
import { useUrlParam } from "@/hooks/useUrlParam";
import { buildWeekTest } from "@/lib/vocab-drill";
import type { WordClip } from "@/lib/vocab-path";

interface VocabWeekTestProps {
  week: number;
  // The week's last day, which the result is stored under.
  lastDay: number;
  words: PathWord[];
  clips: Record<string, WordClip>;
  isSignedIn: boolean;
  isDone: boolean;
}

const TEST_SIZE = 20;
const isTestStep = (value: string): value is "test" => value === "test";

// 20 of the week's words. A missed one starts again from tomorrow; the others keep their place.
export function VocabWeekTest({ week, lastDay, words, clips, isSignedIn, isDone }: VocabWeekTestProps) {
  const router = useRouter();
  const voice = useClipVoice(clips);
  // In the URL (?step=test), so the back button closes it.
  const step = useUrlParam("step", isTestStep);
  const isOpen = step.value !== null;
  const [score, setScore] = useState<string | null>(null);
  // Other words each time.
  const [seed, setSeed] = useState(week * 17);

  const start = () => {
    setSeed(Math.floor(Math.random() * 100_000));
    step.open("test");
  };

  const finish = (right: number, total: number) => {
    setScore(`${right}/${total}`);
    if (isSignedIn) void setCourseBlockDone({ courseId: VOCAB_PATH_ID, day: lastDay, blockId: "test", isDone: true });
  };

  const close = () => {
    voice.stop();
    step.close();
    router.refresh();
  };

  return (
    <>
      <p className="text-muted">{Math.min(TEST_SIZE, words.length)} of the week&apos;s words: hear some and write some. The ones you miss come back tomorrow.</p>
      {score ? (
        <p className="mt-4 text-3xl font-extrabold text-ink">{score}</p>
      ) : (
        isDone && <p className="mt-4 font-semibold text-brand">You&apos;ve taken this test.</p>
      )}
      <button type="button" onClick={start} className="btn-3d btn-brand mt-5 w-full py-3.5 text-lg">
        {score || isDone ? "Take it again" : "Start the test"}
      </button>
      {isOpen && (
        <WordDrill
          title={`Week ${week} test`}
          items={buildWeekTest(words, TEST_SIZE, seed)}
          voice={voice}
          onClose={close}
          onDone={finish}
          onAnswer={(word, isRight) => {
            if (!isRight && isSignedIn) void gradeVocabWord({ word: word.key, isRight: false });
          }}
          doneDetail="The words you missed come back tomorrow."
        />
      )}
    </>
  );
}
