"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { finishVocabDay, setCourseBlockDone } from "@/app/actions";
import { LessonPath, type LessonStage } from "@/components/lesson/LessonPath";
import { QuickAnswers } from "@/components/speak/LazyQuickAnswers";
import { VocabReview, type ReviewWord } from "@/components/vocab/VocabReview";
import { WordDrill } from "@/components/vocab/WordDrill";
import type { PathDay } from "@/data/vocab-path";
import { VOCAB_PATH_ID, getUseQuestion } from "@/data/vocab-path-id";
import { useAuth } from "@/hooks/useAuth";
import { useClipVoice } from "@/hooks/useClipVoice";
import { useUrlParam } from "@/hooks/useUrlParam";
import { buildLearn, buildPractise } from "@/lib/vocab-drill";
import type { WordClip } from "@/lib/vocab-path";

interface VocabDayViewProps {
  day: PathDay;
  clips: Record<string, WordClip>;
  due: ReviewWord[];
  isSignedIn: boolean;
  initialDone: string[];
}

const STAGE_IDS = ["review", "learn", "practise", "use"] as const;
type StageId = (typeof STAGE_IDS)[number];
const isStageId = (value: string): value is StageId => (STAGE_IDS as readonly string[]).includes(value);

const USE_COUNT = 3;

// One day of the path: yesterday's words first, then the day's 12 met, practised and used.
export function VocabDayView({ day, clips, due, isSignedIn, initialDone }: VocabDayViewProps) {
  const router = useRouter();
  const { signInWithGoogle } = useAuth();
  const voice = useClipVoice(clips);
  // Kept as it was when the page opened, while answers change what is due.
  const [review] = useState(due);
  const [done, setDone] = useState(() => new Set<string>(initialDone));
  // The part on screen, in the URL (?step=learn), so the back button closes it.
  const step = useUrlParam("step", isStageId);
  const open = step.value;
  const [hasFailed, setHasFailed] = useState(false);
  const useWords = day.words.filter((word) => !word.isHeard).slice(0, USE_COUNT);

  const finish = async (id: StageId) => {
    setDone((before) => new Set(before).add(id));
    if (!isSignedIn || id === "review") return;
    const result =
      id === "practise"
        ? await finishVocabDay({ day: day.day }).catch(() => null)
        : await setCourseBlockDone({ courseId: VOCAB_PATH_ID, day: day.day, blockId: id, isDone: true }).catch(() => null);
    setHasFailed(!result?.ok);
  };

  const close = () => {
    voice.stop();
    step.close();
    router.refresh();
  };

  const stages: LessonStage[] = [
    ...(review.length > 0 ? [{ id: "review", title: "Review", detail: `${review.length} ${review.length === 1 ? "word" : "words"} from earlier days`, icon: "repeat" as const, isDone: done.has("review") }] : []),
    { id: "learn", title: "Learn", detail: `${day.words.length} new words`, icon: "cards", isDone: done.has("learn") },
    { id: "practise", title: "Practise", detail: "Choose them, then write them", icon: "note", isDone: done.has("practise") },
    { id: "use", title: "Use it", detail: `${useWords.length} sentences of your own, checked by AI`, icon: "mic", isDone: done.has("use"), isOptional: true },
  ];

  return (
    <div className="space-y-5">
      <LessonPath stages={stages} onOpen={(id) => isStageId(id) && step.open(id)} />
      {done.has("practise") && (
        <p className="rounded-2xl bg-brand-soft px-4 py-3 font-semibold text-ink">
          {isSignedIn ? "Day done! These words come back tomorrow, then after 3, 7, 14 and 30 days." : "Day done! Sign in, and these words come back for review."}
        </p>
      )}
      {hasFailed && <p role="alert" className="text-sm text-red-600">Couldn&apos;t save your progress. Open Practise again when you&apos;re online.</p>}
      {!isSignedIn && (
        <button type="button" onClick={signInWithGoogle} className="btn-3d w-full py-3">
          Sign in to keep your progress
        </button>
      )}
      <section aria-labelledby="day-words">
        <h2 id="day-words" className="text-lg font-extrabold text-ink">
          Today&apos;s words
        </h2>
        <ul lang="en" className="card mt-2 divide-y divide-line/60 px-4">
          {day.words.map((word) => (
            <li key={word.key}>
              <button type="button" onClick={() => voice.say(word.phrase)} className="w-full py-3 text-left">
                <span className="block font-bold text-ink">{word.phrase}</span>
                <span className="block text-sm text-muted">{word.meaning}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {open === "review" && <VocabReview words={review} clips={clips} onClose={close} onDone={() => void finish("review")} />}
      {open === "learn" && (
        <WordDrill
          title="Learn"
          items={buildLearn(day.words, day.day * 7)}
          voice={voice}
          onClose={close}
          onDone={() => void finish("learn")}
          doneDetail="You've met them all. Now practise them while they're fresh."
        />
      )}
      {open === "practise" && (
        <WordDrill
          title="Practise"
          items={buildPractise(day.words, day.day * 11)}
          voice={voice}
          onClose={close}
          onDone={() => void finish("practise")}
          doneDetail="The day's words are done. They come back tomorrow."
        />
      )}
      {open === "use" && (
        <QuickAnswers
          topic={{ topic: "Use it", slug: `vocab-day-${day.day}`, questions: useWords.map((word) => ({ question: getUseQuestion(word.key), answer: word.example })) }}
          narration={null}
          onClose={close}
          onDone={() => void finish("use")}
        />
      )}
    </div>
  );
}
