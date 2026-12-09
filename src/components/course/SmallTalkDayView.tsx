"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { savePhrasesToReview, setCourseBlockDone } from "@/app/actions";
import { Icon } from "@/components/Icon";
import { ChoiceQuiz, type ChoiceQuestion } from "@/components/lesson/ChoiceQuiz";
import { FocusScreen, FocusSummary } from "@/components/lesson/FocusScreen";
import { LessonPath, type LessonStage } from "@/components/lesson/LessonPath";
import type { SceneCard } from "@/components/speak/AiTalk";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { LEARNER_NAME, SMALL_TALK_COURSE_ID, SMALL_TALK_PARTS, getSmallTalkPartner, type SmallTalkDay } from "@/data/course-small-talk";
import type { StoryLine } from "@/data/stories";
import { useAuth } from "@/hooks/useAuth";
import { useLinePlayer, type Voice } from "@/hooks/useLinePlayer";
import { useUrlParam } from "@/hooks/useUrlParam";
import { shuffle } from "@/lib/day-test";
import type { LineNarration } from "@/lib/story-audio";

// Focus screens draw on document.body, so only in the browser.
const AiTalk = dynamic(() => import("@/components/speak/AiTalk").then((mod) => mod.AiTalk), { ssr: false });

interface SmallTalkDayViewProps {
  day: SmallTalkDay;
  // The small talk with Emma that ends the day.
  scene: SceneCard;
  // Kokoro recording of the dialogue, the phrases and their examples.
  narration: LineNarration | null;
  isSignedIn: boolean;
  // Parts already finished.
  passed: string[];
  nextHref: string | null;
}

type StageId = (typeof SMALL_TALK_PARTS)[number];
const isStageId = (value: string): value is StageId => (SMALL_TALK_PARTS as readonly string[]).includes(value);

// A day of the Small talk course as a path of parts, each on its own focus screen: hear the dialogue with the
// text hidden, learn its phrases, hear it again and shadow each line, answer questions, then talk with Emma.
export function SmallTalkDayView({ day, scene, narration, isSignedIn, passed, nextHref }: SmallTalkDayViewProps) {
  const { voice, audioProps } = useLinePlayer(narration);
  const [done, setDone] = useState(passed);
  // The part on screen, in the URL (?step=listen), so the back button closes it.
  const step = useUrlParam("step", isStageId);
  const open = step.value;
  const close = step.close;

  const questions = useMemo<ChoiceQuestion[]>(
    () =>
      day.questions.map((question, i) => ({
        label: "About the conversation",
        prompt: question.prompt,
        answer: question.answer,
        options: shuffle([question.answer, ...question.wrong], day.day * 31 + i),
      })),
    [day],
  );

  const finishStage = (id: StageId) => {
    setDone((list) => (list.includes(id) ? list : [...list, id]));
    if (isSignedIn) void setCourseBlockDone({ courseId: SMALL_TALK_COURSE_ID, day: day.day, blockId: id, isDone: true });
  };

  const stages: LessonStage[] = [
    { id: "listen", title: "Listen", detail: "The conversation, text hidden", icon: "headphones", isDone: done.includes("listen") },
    { id: "phrases", title: "Phrases", detail: `${day.phrases.length} phrases to keep it going`, icon: "book", isDone: done.includes("phrases") },
    { id: "shadow", title: "Listen and shadow", detail: "Say each line after it", icon: "mic", isDone: done.includes("shadow") },
    { id: "quiz", title: "Check what you heard", detail: `${questions.length} questions`, icon: "check", isDone: done.includes("quiz") },
    { id: "talk", title: "Talk with Emma", detail: day.skill, icon: "chat", isDone: done.includes("talk") },
  ];
  const isComplete = stages.every((stage) => stage.isDone);
  // Emma's scene, with the day's skill to practise in it.
  const talkScene = { ...scene, intro: `${scene.intro} Today's skill: ${day.tip}` };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="rounded-2xl border border-brand/30 bg-brand-soft p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-brand">Today&apos;s skill</p>
        <p className="mt-1 font-extrabold text-ink">{day.skill}</p>
        <p className="mt-1 text-sm text-ink">{day.tip}</p>
      </div>

      <LessonPath stages={stages} onOpen={(id) => isStageId(id) && step.open(id)} />

      {isComplete && <p className="rounded-2xl border border-brand/30 bg-brand-soft px-4 py-3 font-semibold text-brand">Day done. Well done!</p>}

      <div className="flex justify-between gap-3">
        <Link href="/course/small-talk" className="btn-3d px-5 py-2.5">
          All days
        </Link>
        {nextHref && (
          <Link href={nextHref} className="btn-3d px-5 py-2.5">
            Next day
            <Icon name="chevronRight" className="size-4" />
          </Link>
        )}
      </div>

      <audio {...audioProps} />
      {open === "listen" && (
        <DialogueScreen title="Listen" lines={day.lines} voice={voice} isTextHidden onClose={close} onDone={() => finishStage("listen")} />
      )}
      {open === "phrases" && <PhraseCards day={day} voice={voice} isSignedIn={isSignedIn} onClose={close} onDone={() => finishStage("phrases")} />}
      {open === "shadow" && <ShadowScreen lines={day.lines} voice={voice} onClose={close} onDone={() => finishStage("shadow")} />}
      {open === "quiz" && (
        <ChoiceQuiz title="Check what you heard" questions={questions} onClose={close} onPass={() => finishStage("quiz")} voice={voice} />
      )}
      {open === "talk" && <AiTalk scene={talkScene} onClose={close} onFinish={() => finishStage("talk")} />}
    </div>
  );
}

interface DialogueScreenProps {
  title: string;
  lines: StoryLine[];
  voice: Voice;
  isTextHidden: boolean;
  onClose: () => void;
  onDone: () => void;
}

// The whole conversation, read line after line. With the text hidden, only who speaks is shown until the learner
// asks for the words.
function DialogueScreen({ title, lines, voice, isTextHidden, onClose, onDone }: DialogueScreenProps) {
  const [current, setCurrent] = useState<number | null>(null);
  const [hasHeardAll, setHasHeardAll] = useState(false);
  const [isShown, setIsShown] = useState(!isTextHidden);
  // Each play gets a number, so a stopped play never moves on.
  const runRef = useRef(0);

  const playFrom = (index: number) => {
    const run = ++runRef.current;
    setCurrent(index);
    voice.say(lines[index].text, () => {
      if (run !== runRef.current) return;
      if (index + 1 < lines.length) {
        playFrom(index + 1);
        return;
      }
      setCurrent(null);
      setHasHeardAll(true);
      onDone();
    });
  };

  const stop = () => {
    runRef.current++;
    voice.stop();
    setCurrent(null);
  };

  const isPlaying = current !== null;
  const footer = (
    <div className="flex gap-3">
      <button type="button" onClick={() => setIsShown(!isShown)} className="btn-3d px-5 py-3">
        {isShown ? "Hide the text" : "Show the text"}
      </button>
      <button type="button" onClick={() => (isPlaying ? stop() : playFrom(0))} className="btn-3d btn-brand flex-1 py-3">
        <Icon name={isPlaying ? "stop" : "play"} className="size-5" />
        {isPlaying ? "Stop" : hasHeardAll ? "Listen again" : "Listen"}
      </button>
    </div>
  );

  return (
    <FocusScreen
      title={title}
      progress={current === null ? (hasHeardAll ? 1 : 0) : current / lines.length}
      onClose={() => {
        stop();
        onClose();
      }}
      footer={footer}
    >
      {isTextHidden && !hasHeardAll && (
        <p className="mb-4 text-muted">Listen first, without reading. What are they talking about? Show the text only if you need it.</p>
      )}
      {hasHeardAll && <p className="mb-4 font-semibold text-brand">You heard the whole conversation. Listen again, or close to go on.</p>}
      <ol className="space-y-3">
        {lines.map((line, i) => (
          <DialogueLine key={i} line={line} isActive={current === i} isTextShown={isShown} onPlay={() => playFrom(i)} />
        ))}
      </ol>
    </FocusScreen>
  );
}

interface DialogueLineProps {
  line: StoryLine;
  isActive: boolean;
  isTextShown: boolean;
  onPlay?: () => void;
}

// One line of the dialogue as a chat bubble: Lucia on the right, the other person on the left.
function DialogueLine({ line, isActive, isTextShown, onPlay }: DialogueLineProps) {
  const isLearner = line.speaker === LEARNER_NAME;
  return (
    <li className={`flex ${isLearner ? "justify-end" : "justify-start"}`}>
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play ${line.speaker}'s line`}
        className={`max-w-[85%] rounded-3xl px-4 py-2.5 text-left transition-shadow ${isLearner ? "rounded-br-md bg-brand text-on-brand" : "rounded-bl-md bg-surface text-ink"} ${
          isActive ? "ring-4 ring-accent/50" : ""
        }`}
      >
        <span className={`block text-xs font-bold ${isLearner ? "text-on-brand/80" : "text-muted"}`}>{line.speaker}</span>
        {isTextShown ? (
          <span lang="en" className="block text-lg">
            {line.text}
          </span>
        ) : (
          <span aria-hidden className="block text-lg tracking-widest">
            · · ·
          </span>
        )}
      </button>
    </li>
  );
}

interface PhraseCardsProps {
  day: SmallTalkDay;
  voice: Voice;
  isSignedIn: boolean;
  onClose: () => void;
  onDone: () => void;
}

// The day's phrases one card at a time: the phrase, what it means and the example from the conversation.
function PhraseCards({ day, voice, isSignedIn, onClose, onDone }: PhraseCardsProps) {
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [saveError, setSaveError] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const { signInWithGoogle } = useAuth();

  // Saved phrases become Review flashcards, with how and when to use them on the back.
  const save = (phrases: SmallTalkDay["phrases"]) => {
    if (!isSignedIn) {
      signInWithGoogle();
      return;
    }
    setSaveError(false);
    startSaving(async () => {
      const result = await savePhrasesToReview({ phrases });
      if (!result.ok) {
        setSaveError(true);
        return;
      }
      setSaved((s) => new Set([...s, ...phrases.map((p) => p.text)]));
    });
  };
  const isAllSaved = day.phrases.every((p) => saved.has(p.text));
  const saveMessage = saveError ? <p className="text-sm font-semibold text-red-600">Couldn&apos;t save. Please try again.</p> : null;
  const isFinished = index >= day.phrases.length;
  const phrase = day.phrases[index];

  const hear = () => voice.say(phrase.text, () => voice.say(phrase.example));
  const next = () => {
    voice.stop();
    if (index + 1 >= day.phrases.length) onDone();
    setIndex(index + 1);
  };
  const leave = () => {
    voice.stop();
    onClose();
  };

  return (
    <FocusScreen
      title="Phrases"
      progress={index / day.phrases.length}
      onClose={leave}
      footer={
        !isFinished && (
          <div className="flex gap-3">
            {index > 0 && (
              <button type="button" onClick={() => setIndex(index - 1)} className="btn-3d px-5 py-3">
                Back
              </button>
            )}
            <button type="button" onClick={next} className="btn-3d btn-brand flex-1 py-3">
              {index + 1 >= day.phrases.length ? "Finish" : "Next"}
            </button>
          </div>
        )
      }
    >
      {isFinished ? (
        <FocusSummary title="Phrases learned" detail={`Listen for them in the conversation: ${getSmallTalkPartner(day)} and Lucia use them all.`}>
          <button type="button" onClick={() => save(day.phrases)} disabled={isSaving || isAllSaved} className="btn-3d btn-brand py-3">
            <Icon name={isAllSaved ? "check" : "plus"} className="size-4" />
            {isAllSaved ? "Added to Review" : "Add all to Review"}
          </button>
          {isAllSaved && <p className="text-sm font-semibold text-brand">You&apos;ll see them as flashcards in Review.</p>}
          {saveMessage}
          <button type="button" onClick={onClose} className="btn-3d py-3">
            Done
          </button>
        </FocusSummary>
      ) : (
        <div key={index} className="card animate-fade-in p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">
            Phrase {index + 1} of {day.phrases.length}
          </p>
          <p lang="en" className="mt-2 text-2xl font-extrabold text-ink">
            {phrase.text}
          </p>
          <p className="mt-2 text-muted">{phrase.meaning}</p>
          <p lang="en" className="mt-4 rounded-2xl bg-cream p-3 text-lg text-ink">
            {phrase.example}
          </p>
          {phrase.usage && (
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">How to use it</dt>
                <dd className="mt-1 text-ink">{phrase.usage}</dd>
              </div>
              {phrase.when && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">When to use it</dt>
                  <dd className="mt-1 text-ink">{phrase.when}</dd>
                </div>
              )}
            </dl>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={hear} className="btn-3d px-4 py-2 text-sm">
              <Icon name="volume" className="size-4" />
              Hear it
            </button>
            <button type="button" onClick={() => save([phrase])} disabled={isSaving || saved.has(phrase.text)} className="btn-3d px-4 py-2 text-sm">
              <Icon name={saved.has(phrase.text) ? "check" : "plus"} className="size-4" />
              {saved.has(phrase.text) ? "Saved to Review" : "Save to Review"}
            </button>
          </div>
          {saveMessage}
        </div>
      )}
    </FocusScreen>
  );
}

interface ShadowScreenProps {
  lines: StoryLine[];
  voice: Voice;
  onClose: () => void;
  onDone: () => void;
}

// The conversation again, one line at a time with its text: hear it, then say it with the same rhythm.
function ShadowScreen({ lines, voice, onClose, onDone }: ShadowScreenProps) {
  const [index, setIndex] = useState(0);
  const isFinished = index >= lines.length;
  const line = lines[index];

  const goTo = (next: number) => {
    voice.stop();
    if (next >= lines.length) onDone();
    setIndex(next);
  };
  const leave = () => {
    voice.stop();
    onClose();
  };

  return (
    <FocusScreen
      title="Listen and shadow"
      progress={index / lines.length}
      onClose={leave}
      footer={
        !isFinished && (
          <div className="flex gap-3">
            {index > 0 && (
              <button type="button" onClick={() => goTo(index - 1)} className="btn-3d px-5 py-3">
                Back
              </button>
            )}
            <button type="button" onClick={() => goTo(index + 1)} className="btn-3d btn-brand flex-1 py-3">
              {index + 1 >= lines.length ? "Finish" : "Next line"}
            </button>
          </div>
        )
      }
    >
      {isFinished ? (
        <FocusSummary title="Well shadowed" detail="You said the whole conversation. Next, check what you heard.">
          <button type="button" onClick={onClose} className="btn-3d btn-brand py-3">
            Done
          </button>
        </FocusSummary>
      ) : (
        <div key={index} className="animate-fade-in space-y-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">
            Line {index + 1} of {lines.length}
          </p>
          <ol>
            <DialogueLine line={line} isActive={false} isTextShown onPlay={() => voice.say(line.text)} />
          </ol>
          <div className="flex gap-2">
            <button type="button" onClick={() => voice.say(line.text)} className="btn-3d px-4 py-2 text-sm">
              <Icon name="volume" className="size-4" />
              Hear it
            </button>
            <button type="button" onClick={() => voice.say(line.text, undefined, 0.75)} className="btn-3d px-4 py-2 text-sm">
              Slowly
            </button>
          </div>
          <VoiceRecorder
            key={index}
            target={line.text}
            onBeforeRecord={voice.stop}
            onPlayOriginal={() => new Promise<void>((resolve) => voice.say(line.text, resolve))}
            recordLabel="Say it"
          />
        </div>
      )}
    </FocusScreen>
  );
}
