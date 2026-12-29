"use client";

import Link from "next/link";
import { useState } from "react";
import { CourseVideoFrame, useCourseVideo } from "@/components/course/CourseVideo";
import { Icon } from "@/components/Icon";
import { FocusScreen, FocusSummary } from "@/components/lesson/FocusScreen";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import type { CourseDayDoneState } from "@/hooks/useCourseDayDone";
import type { ShadowLine } from "@/lib/video-study";

interface ShadowSetProps {
  lines: ShadowLine[];
  continueHref: string;
  isInPlan: boolean;
  done: CourseDayDoneState;
  onClose: () => void;
}

// The course day's sentences to shadow, one tap each: hear it, say it, go on. Once all are recorded the video is done.
export function ShadowSet({ lines, continueHref, isInPlan, done, onClose }: ShadowSetProps) {
  // Positions in lines still to go through; the skipped ones can be taken up again at the end.
  const [queue, setQueue] = useState(() => lines.map((_, i) => i));
  const [step, setStep] = useState(0);
  const [recorded, setRecorded] = useState<ReadonlySet<number>>(new Set());
  const current = queue[step];
  const missing = lines.map((_, i) => i).filter((i) => !recorded.has(i));

  if (current === undefined) {
    const isComplete = missing.length === 0;
    return (
      <FocusScreen title="Shadowing" progress={1} onClose={onClose}>
        <FocusSummary
          title={isComplete ? "Well done!" : `${recorded.size} of ${lines.length} recorded`}
          detail={isComplete ? `You shadowed ${lines.length} sentences.` : "Record the ones you skipped to finish the video."}
          isPassed={isComplete}
        >
          {!isComplete && (
            <button
              type="button"
              onClick={() => {
                setQueue(missing);
                setStep(0);
              }}
              className="btn-3d btn-brand py-3"
            >
              {missing.length === 1 ? "Record the last one" : `Record the other ${missing.length}`}
            </button>
          )}
          {done.isDone === false && (
            <button type="button" onClick={done.markDone} disabled={done.isPending} className={`btn-3d py-3 ${isComplete ? "btn-brand" : ""}`}>
              {done.isPending ? "Saving..." : "Mark done"}
            </button>
          )}
          {done.isDone !== false && isComplete && (
            <Link href={continueHref} className="btn-3d btn-brand py-3">
              {isInPlan ? "Read today's article" : "Continue the course"}
            </Link>
          )}
        </FocusSummary>
      </FocusScreen>
    );
  }

  const isRecorded = recorded.has(current);
  const isLast = step === queue.length - 1;
  const handleRecorded = () => {
    const next = new Set(recorded).add(current);
    setRecorded(next);
    if (next.size === lines.length && done.isDone === false) done.markDone();
  };

  return (
    <FocusScreen
      title="Shadowing"
      progress={recorded.size / lines.length}
      onClose={onClose}
      footer={
        <button type="button" onClick={() => setStep(step + 1)} className={`btn-3d w-full py-3 ${isRecorded ? "btn-brand" : ""}`}>
          {!isRecorded ? "Skip" : isLast ? "Finish" : "Next sentence"}
          {isRecorded && <Icon name={isLast ? "check" : "chevronRight"} className="size-4" />}
        </button>
      }
    >
      {/* One player per video: sentences from the same one play on without loading it again. */}
      <ShadowLines key={lines[current].videoId} line={lines[current]} position={current} total={lines.length} onRecorded={handleRecorded} />
    </FocusScreen>
  );
}

interface ShadowLinesProps {
  line: ShadowLine;
  position: number;
  total: number;
  onRecorded: () => void;
}

function ShadowLines({ line, position, total, onRecorded }: ShadowLinesProps) {
  const { sentence } = line;
  const video = useCourseVideo(line.videoId, sentence.start);
  // Phones only let a video start from a tap on it or a button, so its first sentence waits for one.
  const [firstPosition] = useState(position);
  return (
    <>
      <CourseVideoFrame videoId={line.videoId} imageUrl={video.imageUrl} containerRef={video.containerRef} />
      <p className="mt-4 text-sm font-semibold text-muted">
        {position + 1} of {total}
        {line.reviewDay !== null && <span className="text-accent"> · Review from day {line.reviewDay}</span>}
      </p>
      <p lang="en" className="mb-4 mt-1 text-xl font-semibold leading-snug text-ink">
        {sentence.text}
      </p>
      <VoiceRecorder
        key={position}
        target={sentence.text}
        onPlayOriginal={() => video.playSentence(sentence)}
        originalDurationSec={sentence.end - sentence.start}
        onBeforeRecord={video.pause}
        onRecorded={onRecorded}
        recordLabel="Record yourself"
        hasAutoCycle
        isAutoStarted={position !== firstPosition}
      />
    </>
  );
}
