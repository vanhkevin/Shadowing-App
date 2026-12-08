import { Fragment, useState } from "react";
import { Icon } from "@/components/Icon";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { NaturalVoice } from "@/components/speak/NaturalVoice";
import { StressedText, WordStressList } from "@/components/speak/StressedText";
import type { AnswerCheck } from "@/hooks/useAnswerFeedback";
import { diffWords } from "@/lib/word-diff";

interface FeedbackCardProps {
  feedback: NonNullable<AnswerCheck["feedback"]>;
  // What the learner wrote; null when they spoke.
  typedText: string | null;
  onPlay: () => void;
  onFallback: (text: string, rate: number) => void;
}

// The coach's feedback on one answer: what was meant, the mistakes, and the answer said naturally with its stress.
export function FeedbackCard({ feedback, typedText, onPlay, onFallback }: FeedbackCardProps) {
  // The recorder asks for the microphone, so it only appears when the learner wants to try.
  const [isTrying, setIsTrying] = useState(false);
  return (
    <div className="card p-4 text-left">
      <p className="text-xs font-bold uppercase tracking-wide text-muted">Feedback</p>
      <p className="mt-1 text-sm text-muted">{feedback.meaning}</p>
      {!feedback.answersQuestion && (
        <p className="mt-1 font-semibold text-ink">That doesn&apos;t seem to answer the question. Listen again, then try the answer below.</p>
      )}
      {typedText !== null && feedback.fixed && (
        <p lang="en" aria-label="Your answer, corrected" className="mt-3 text-lg text-ink">
          {diffWords(typedText, feedback.fixed).map((part, i) => (
            <Fragment key={i}>
              {part.kind === "removed" ? (
                <s className="text-red-600">{part.text}</s>
              ) : part.kind === "added" ? (
                <b className="text-green-700 dark:text-green-400">{part.text}</b>
              ) : (
                part.text
              )}{" "}
            </Fragment>
          ))}
        </p>
      )}
      {feedback.mistakes.length === 0 && (typedText === null || typedText === feedback.fixed) ? (
        feedback.answersQuestion && <p className="mt-1 font-semibold text-ink">No mistakes. Well done!</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {feedback.mistakes.map((mistake, i) => (
            <li key={i}>
              <p className="text-xs font-bold uppercase tracking-wide text-muted">{mistake.kind}</p>
              <p lang="en" className="text-ink">
                <s className="text-red-600">{mistake.said}</s> {"→"} <b className="text-green-700 dark:text-green-400">{mistake.better}</b>
              </p>
              {mistake.kind !== "spelling" && <p className="text-sm text-muted">{mistake.why}</p>}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 border-t border-line pt-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">Say it like this</p>
        <p lang="en" className="mt-1 text-lg text-ink">
          <StressedText sentence={feedback.stress} />
        </p>
        <WordStressList sentence={feedback.stress} />
        <NaturalVoice key={feedback.corrected} url={feedback.sayUrl} onPlay={onPlay} onFallback={(rate) => onFallback(feedback.corrected, rate)} />
        <p className="mt-2 text-sm text-muted">Listen to how it flows, then say it with the same rhythm.</p>
        {isTrying ? (
          <div className="mt-3">
            <VoiceRecorder key={feedback.corrected} target={feedback.corrected} onBeforeRecord={onPlay} recordLabel="Say it again" />
          </div>
        ) : (
          <button type="button" onClick={() => setIsTrying(true)} className="btn-3d btn-soft mt-3 w-full py-2.5 text-sm">
            <Icon name="mic" className="size-4" />
            Try it again
          </button>
        )}
      </div>
    </div>
  );
}
