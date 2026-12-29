"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { recordProgress } from "@/app/actions";
import { ClozePanel } from "@/components/ClozePanel";
import { DictationPanel } from "@/components/DictationPanel";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Icon } from "@/components/Icon";
import { LessonSettingsSheet } from "@/components/LessonSettingsSheet";
import { ShadowingPanel } from "@/components/ShadowingPanel";
import { StudyTimer } from "@/components/StudyTimer";
import { SummaryPanel } from "@/components/SummaryPanel";
import { TranscriptRow } from "@/components/TranscriptRow";
import { VideoFacade } from "@/components/VideoFacade";
import { WordLookupSheet } from "@/components/WordLookupSheet";
import { useAuth } from "@/hooks/useAuth";
import { useLessonPrefs, type TextSize } from "@/hooks/useLessonPrefs";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { useMediaSession } from "@/hooks/useMediaSession";
import { useWordLookup } from "@/hooks/useWordLookup";
import { useYouTubePlayer } from "@/hooks/useYouTubePlayer";
import { findActiveIndex, findActiveWord, type Lesson } from "@/lib/lesson";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getLessonTrail } from "@/lib/lesson-trail";
import { CourseDayDone, type CourseDayInfo } from "@/components/course/CourseDayDone";
import { ShadowSet } from "@/components/course/ShadowSet";
import { useCourseDayDone } from "@/hooks/useCourseDayDone";
import { useUrlParam } from "@/hooks/useUrlParam";
import { LessonFinishSheet } from "@/components/LessonFinishSheet";
import { NoteEditor } from "@/components/notes/NoteEditor";
import { useLessonNote } from "@/hooks/useLessonNote";
import { useKeyboardViewport } from "@/hooks/useKeyboardViewport";

const SPEEDS = [0.5, 0.75, 1, 1.25];
// Progress is saved at most this often while the learner moves through sentences.
const PROGRESS_INTERVAL_MS = 10000;

const TEXT_SIZE_CLASS: Record<TextSize, string> = {
  sm: "text-[15px]",
  md: "text-base",
  lg: "text-[20px] leading-relaxed",
};

const isShadowStep = (value: string): value is "shadow" => value === "shadow";

type Mode = "watch" | "shadow" | "dictation" | "cloze" | "journal";

// Each mode wears the colour of the skill it trains.
const MODES: { mode: Mode; label: string; skill: string }[] = [
  { mode: "watch", label: "Watch", skill: "sk-listen" },
  { mode: "shadow", label: "Shadowing", skill: "sk-speak" },
  { mode: "dictation", label: "Dictation", skill: "sk-write" },
  { mode: "cloze", label: "Cloze", skill: "sk-words" },
  { mode: "journal", label: "Journal", skill: "sk-review" },
];

interface LessonPlayerProps {
  lesson: Lesson;
  initialIsFavorite: boolean;
  initialSavedWords: string[];
  initialSentence: number;
  initialMode?: Mode;
  // Course "listen first" blocks hide the transcript for this visit without changing the saved preference.
  isListenFirst?: boolean;
  backHref?: string;
  // Links can open the lesson slower (?rate=0.75).
  initialRate?: number;
  courseDay?: CourseDayInfo | null;
}

export function LessonPlayer({
  lesson,
  initialIsFavorite,
  initialSavedWords,
  initialSentence,
  initialMode = "watch",
  isListenFirst = false,
  backHref = "/",
  initialRate = 1,
  courseDay = null,
}: LessonPlayerProps) {
  const { user } = useAuth();
  const courseDone = useCourseDayDone(courseDay);
  // The course day's shadowing, over the lesson; the back button closes it.
  const shadowStep = useUrlParam("step", isShadowStep);
  const shadowLines = courseDay?.shadowLines ?? [];
  const isShadowSetOpen = shadowStep.value !== null && shadowLines.length > 0;
  const { lookup, openWord, sheetProps } = useWordLookup(lesson.videoId, initialSavedWords);
  const { sentences } = lesson;
  const startSeconds = lesson.sentences[initialSentence]?.start ?? 0;
  // Both hooks are always called; only the one matching the lesson's media mounts a player.
  const youTube = useYouTubePlayer(lesson.media ? null : lesson.videoId, startSeconds);
  const audio = useAudioPlayer(lesson.media?.audioUrl ?? null, startSeconds);
  const { containerRef } = youTube;
  const { isReady, isPlaying, currentTime, play, pause, seekTo, playSegment, setRate } = lesson.media ? audio : youTube;
  const [mode, setMode] = useState<Mode>(initialMode);
  const [loopIndex, setLoopIndex] = useState<number | null>(null);
  const [practiceIndex, setPracticeIndex] = useState(initialSentence);
  const [isResumeVisible, setIsResumeVisible] = useState(initialSentence > 0);
  const hasInteractedRef = useRef(false);
  // True while one sentence is playing on purpose, so the stop-at-sentence-end guard stays out of the way.
  const isSegmentPlayingRef = useRef(false);
  const lastProgressAtRef = useRef(0);
  // In dictation and cloze the transcript stays hidden until the learner has answered that sentence.
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [speed, setSpeed] = useState(initialRate);
  const { prefs, updatePrefs } = useLessonPrefs();
  const showTranslation = lesson.hasTranslation && prefs.showTranslation;
  const [isSessionListenFirst, setIsSessionListenFirst] = useState(isListenFirst);
  const isHideText = prefs.hideText || isSessionListenFirst;
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  // The finish sheet: opened by the last sentence's finish button in a practice mode, or by the video
  // reaching its last sentence's end in Watch (once per visit).
  const [finishedMode, setFinishedMode] = useState<Mode | null>(null);
  const [isWatchEndDismissed, setIsWatchEndDismissed] = useState(false);
  const [panel, setPanel] = useState<"transcript" | "summary" | "notes">("transcript");
  const [isFollowPaused, setIsFollowPaused] = useState(false);
  const rowRefs = useRef(new Map<number, HTMLDivElement>());
  const transcriptRef = useRef<HTMLDivElement>(null);

  const activeIndex = findActiveIndex(sentences, currentTime);
  // Watch and Journal play the video freely; the practice modes stop at the end of each sentence.
  const isPractice = mode !== "watch" && mode !== "journal";
  const isPlayThrough = mode === "shadow" && prefs.shadowPlayThrough;
  const highlightIndex = isPractice ? practiceIndex : activeIndex;
  const currentIndex = isPractice ? practiceIndex : Math.max(activeIndex, 0);

  // The lesson's note, shared by the Notes tab and the Journal mode; it can quote the time and sentence on screen.
  const noteStateRef = useRef({ time: 0, sentence: null as string | null });
  useEffect(() => {
    noteStateRef.current = { time: currentTime, sentence: sentences[currentIndex]?.text ?? null };
  }, [currentTime, currentIndex, sentences]);
  const noteMedia = useMemo(
    () => ({
      getTime: () => noteStateRef.current.time,
      getSentence: () => noteStateRef.current.sentence,
      seekTo: (seconds: number) => {
        seekTo(seconds);
        play();
      },
    }),
    [seekTo, play],
  );
  const note = useLessonNote({ lessonKey: `watch:${lesson.videoId}`, title: lesson.title, href: `/watch/${lesson.videoId}` });
  const isNoteShown = mode === "journal" || panel === "notes";
  // Phones, while writing in the note: only the video, the note tools and the note fit above the keyboard.
  const [isTyping, setIsTyping] = useState(false);
  const typingArea = useKeyboardViewport(isTyping && isNoteShown);
  const isCompact = typingArea !== null;
  const isMasked = (i: number) =>
    (mode === "dictation" || mode === "cloze" || (mode === "watch" && isHideText)) && !revealed.has(i);

  useEffect(() => {
    if (loopIndex !== null && currentTime >= sentences[loopIndex].end) {
      seekTo(sentences[loopIndex].start);
    }
  }, [currentTime, loopIndex, sentences, seekTo]);

  useEffect(() => {
    if (initialRate !== 1) setRate(initialRate);
    // Only on open; the speed button changes it afterwards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isPlaying) hasInteractedRef.current = true;
  }, [isPlaying]);

  // Throttled save of where the learner is; skipped until they actually play or practise.
  useEffect(() => {
    if (!user || !hasInteractedRef.current) return;
    const wait = Math.max(0, PROGRESS_INTERVAL_MS - (Date.now() - lastProgressAtRef.current));
    const id = setTimeout(() => {
      lastProgressAtRef.current = Date.now();
      recordProgress({
        videoId: lesson.videoId,
        sentenceIndex: currentIndex,
        sentenceCount: sentences.length,
      });
    }, wait);
    return () => clearTimeout(id);
  }, [currentIndex, user, lesson.videoId, sentences.length]);

  // In shadow, dictation and cloze the video must stop where the practised sentence ends, even when playback
  // was started from the video itself (its play button or YouTube's own controls), so the learner can answer.
  const practiceEnd = isPractice ? sentences[practiceIndex]?.end : undefined;
  useEffect(() => {
    if (practiceEnd === undefined || !isPlaying || loopIndex !== null || isSegmentPlayingRef.current || isPlayThrough) return;
    if (currentTime >= practiceEnd) pause();
  }, [practiceEnd, currentTime, isPlaying, loopIndex, pause, isPlayThrough]);

  // Playing straight through, the sentence to shadow is whichever one is being spoken.
  useEffect(() => {
    if (!isPlayThrough || !isPlaying || activeIndex < 0 || isSegmentPlayingRef.current) return;
    setPracticeIndex(activeIndex);
  }, [isPlayThrough, isPlaying, activeIndex]);

  // Moves only the transcript; scrollIntoView could also move the page around it.
  const centerRow = useCallback((index: number) => {
    const view = transcriptRef.current;
    const row = rowRefs.current.get(index);
    if (!view || !row) return;
    const offset = row.getBoundingClientRect().top - view.getBoundingClientRect().top;
    const top = view.scrollTop + offset - (view.clientHeight - row.offsetHeight) / 2;
    // A long glide (e.g. back to sentence 1 from the end) just blurs past the whole transcript, so jump instead.
    const isFar = Math.abs(top - view.scrollTop) > view.clientHeight * 2;
    view.scrollTo({ top, behavior: isFar ? "instant" : "smooth" });
  }, []);

  useEffect(() => {
    if (highlightIndex < 0 || !prefs.autoScroll || isFollowPaused) return;
    centerRow(highlightIndex);
  }, [highlightIndex, prefs.autoScroll, isFollowPaused, centerRow]);

  // Once the learner scrolls, the transcript stays where they left it until they tap "Current" or choose a sentence.
  const handleManualScroll = () => {
    if (!isFollowPaused) setIsFollowPaused(true);
  };

  // A press on the transcript itself, not on a row inside it, is the scrollbar being dragged.
  const handleTranscriptPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) handleManualScroll();
  };

  const jumpToCurrent = () => {
    setIsFollowPaused(false);
    centerRow(Math.max(highlightIndex, 0));
  };

  const playOneSentence = async (index: number): Promise<void> => {
    isSegmentPlayingRef.current = true;
    try {
      await playSegment(sentences[index].start, sentences[index].end);
    } finally {
      isSegmentPlayingRef.current = false;
    }
  };

  const playSentence = (index: number): Promise<void> => {
    if (isPractice) return playOneSentence(index);
    seekTo(sentences[index].start);
    play();
    return Promise.resolve();
  };

  // Resumes where the learner paused; after moving to another sentence, starts from that sentence.
  const playThrough = () => {
    const sentence = sentences[practiceIndex];
    if (currentTime < sentence.start || currentTime > sentence.end + 0.5) seekTo(sentence.start);
    play();
  };

  const handlePlayThroughChange = (isOn: boolean) => {
    updatePrefs({ shadowPlayThrough: isOn });
    if (isOn) playThrough();
  };

  // Clicking a transcript row plays just that sentence once, in every mode.
  const replaySentence = (index: number) => {
    hasInteractedRef.current = true;
    setIsFollowPaused(false);
    setIsResumeVisible(false);
    if (mode === "watch" && isHideText) setRevealed((prev) => new Set(prev).add(index));
    if (isPractice) setPracticeIndex(index);
    void playOneSentence(index);
  };

  const goToSentence = (index: number) => {
    if (index < 0 || index >= sentences.length) return;
    hasInteractedRef.current = true;
    setIsFollowPaused(false);
    setIsResumeVisible(false);
    if (isPractice) {
      setPracticeIndex(index);
      playSentence(index);
      return;
    }
    if (loopIndex !== null) setLoopIndex(index);
    seekTo(sentences[index].start);
    play();
  };

  const lastEnd = sentences.at(-1)?.end;
  const isWatchEnded = mode === "watch" && lastEnd !== undefined && currentTime >= lastEnd - 0.25 && !isWatchEndDismissed;
  const shownFinish = finishedMode ?? (isWatchEnded ? "watch" : null);
  const shownModeIndex = MODES.findIndex((m) => m.mode === shownFinish);
  const nextMode = shownModeIndex >= 0 ? MODES[shownModeIndex + 1] : undefined;

  const handleFinish = () => {
    pause();
    setFinishedMode(mode);
    if (user) recordProgress({ videoId: lesson.videoId, sentenceIndex: sentences.length - 1, sentenceCount: sentences.length });
  };

  const closeFinish = () => {
    setFinishedMode(null);
    setIsWatchEndDismissed(true);
  };

  const openShadowSet = () => {
    pause();
    closeFinish();
    shadowStep.open("shadow");
  };

  const handleModeChange = (next: Mode) => {
    setMode(next);
    setLoopIndex(null);
    setRevealed(new Set());
    if (next !== "watch" && next !== "journal") {
      setPracticeIndex(Math.max(activeIndex, 0));
      pause();
    }
  };

  const revealCurrent = () => {
    hasInteractedRef.current = true;
    setRevealed((prev) => new Set(prev).add(practiceIndex));
  };

  const handleStartOver = () => {
    setIsResumeVisible(false);
    setPracticeIndex(0);
    seekTo(sentences[0]?.start ?? 0);
    pause();
  };

  const handleToggleLoop = () => {
    setLoopIndex(loopIndex === null ? Math.max(activeIndex, 0) : null);
  };

  const changeSpeed = (next: number) => {
    setSpeed(next);
    setRate(next);
  };
  const handleSpeedChange = () => changeSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]);
  const handleToggleSlow = () => changeSpeed(speed === 1 ? 0.75 : 1);

  const handleWordClick = (token: string, sentence: string) => {
    if (openWord(token, sentence)) pause();
  };

  // Stable callbacks for the memoised transcript rows; they call the latest handlers through a ref.
  const rowActionsRef = useRef({ replaySentence, goToSentence, handleWordClick });
  useEffect(() => {
    rowActionsRef.current = { replaySentence, goToSentence, handleWordClick };
  });
  const onReplayRow = useCallback((index: number) => rowActionsRef.current.replaySentence(index), []);
  const onPlayFromRow = useCallback((index: number) => rowActionsRef.current.goToSentence(index), []);
  const onWordClick = useCallback((token: string, text: string) => rowActionsRef.current.handleWordClick(token, text), []);
  const registerRow = useCallback((index: number, el: HTMLDivElement | null) => {
    if (el) rowRefs.current.set(index, el);
    else rowRefs.current.delete(index);
  }, []);

  // Desktop shortcuts. The handler is replaced every render so it always sees the current state.
  const shortcutRef = useRef<(event: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    shortcutRef.current = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.closest("input, textarea, select, [contenteditable='true']");
      if (isTyping || lookup || isShadowSetOpen || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === " ") {
        event.preventDefault();
        if (isPlaying && (isPlayThrough || !isPractice)) pause();
        else if (isPlayThrough) playThrough();
        else if (isPractice) playSentence(practiceIndex);
        else play();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToSentence(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToSentence(currentIndex + 1);
      } else if (event.key.toLowerCase() === "r" && !isPractice) {
        handleToggleLoop();
      }
    };
  });
  const panelTabs = (
    <div role="tablist" aria-label="Lesson panel" className="flex rounded-xl border border-line bg-surface p-0.5">
      {(["transcript", "summary", "notes"] as const).map((p) => (
        <button
          key={p}
          type="button"
          role="tab"
          aria-selected={panel === p}
          onClick={() => setPanel(p)}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition-colors ${
            panel === p ? "bg-brand text-on-brand" : "text-muted hover:text-ink"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );

  useMediaSession({
    title: lesson.media ? (isHideText ? lesson.title : (sentences[currentIndex]?.text ?? lesson.title)) : null,
    artist: lesson.title,
    artworkUrl: lesson.media?.imageUrl,
    isPlaying,
    onPlay: play,
    onPause: pause,
    onPrevious: () => goToSentence(currentIndex - 1),
    onNext: () => goToSentence(currentIndex + 1),
    onSeekBackward: () => seekTo(Math.max(0, currentTime - 5)),
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => shortcutRef.current(event);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      className={`${isCompact ? "pt-[env(safe-area-inset-top)]" : ""} mx-auto flex h-dvh w-full max-w-7xl flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_440px] lg:grid-rows-[auto_auto_1fr]`}
      style={typingArea ? { position: "fixed", insetInline: 0, top: typingArea.top, height: typingArea.height } : undefined}
    >
      <StudyTimer isBusy={isPlaying} />
      <header className={`${isCompact ? "hidden" : "flex"} relative items-center gap-2 border-b border-line bg-cream px-3 pb-2.5 pt-[calc(env(safe-area-inset-top)+0.625rem)] sm:px-4 lg:col-span-2 lg:flex-nowrap lg:gap-3 lg:px-6 lg:py-3`}>
        <Link href={backHref} aria-label={backHref === "/" ? "Back to home" : "Back to the course"} className="btn-3d size-10 shrink-0 rounded-full">
          <Icon name="back" />
        </Link>
        <div className="min-w-0 flex-1">
          {/* Desktop only: on phones the back button is enough and the video keeps the space. */}
          <Breadcrumbs items={getLessonTrail(backHref)} className="hidden lg:block" />
          <h1 className="truncate font-bold text-ink">{lesson.title}</h1>
          {courseDay ? (
            <CourseDayDone info={courseDay} done={courseDone} onShadow={shadowLines.length > 0 ? openShadowSet : undefined} />
          ) : <p className="truncate text-sm text-muted">{lesson.author}</p>}
        </div>
        {/* Phones get the modes as a compact menu so the header stays one row and the video sits higher. */}
        <select
          value={mode}
          onChange={(event) => handleModeChange(event.target.value as Mode)}
          aria-label="Lesson mode"
          className="h-10 shrink-0 rounded-full border border-line bg-surface px-3 text-sm font-bold text-ink outline-none focus:border-brand lg:hidden"
        >
          {MODES.map((m) => (
            <option key={m.mode} value={m.mode}>
              {m.label}
            </option>
          ))}
        </select>
        <FavoriteButton videoId={lesson.videoId} title={lesson.title} initialIsFavorite={initialIsFavorite} />
        <button
          type="button"
          onClick={() => setIsSettingsOpen(true)}
          aria-label="Display settings"
          className="btn-3d size-10 shrink-0 rounded-full text-sm font-extrabold"
        >
          Aa
        </button>
        <div className="no-scrollbar hidden gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-1 lg:flex lg:w-auto lg:shrink-0">
          {MODES.map((m) => (
            <button
              key={m.mode}
              type="button"
              onClick={() => handleModeChange(m.mode)}
              aria-pressed={mode === m.mode}
              className={`${m.skill} flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                mode === m.mode ? "bg-sk text-white dark:text-black" : "text-muted hover:bg-sk-soft hover:text-ink"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        {/* Lesson progress: how far through the sentences the learner is. */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-line" aria-hidden="true">
          <div
            className="h-full bg-accent transition-[width] duration-300"
            style={{ width: `${((currentIndex + 1) / sentences.length) * 100}%` }}
          />
        </div>
      </header>

      {/* Listening comes first: on phones, while watching, the video and the sentence being spoken
          take more of the screen than the transcript list; with the notes open, the notes get that room. */}
      <div className={`flex flex-col lg:flex-none lg:px-6 lg:pt-6 ${mode === "watch" && !isHideText && !isNoteShown ? "min-h-0 flex-[3]" : "shrink-0"}`}>
        {/* Desktop: the video is as wide as the column only while it still leaves room for the sentence and the
            controls, so on short wide windows the sentence never runs under the controls. */}
        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black lg:mx-auto lg:max-w-[calc((100dvh-23rem)*16/9)] lg:rounded-3xl lg:shadow-[0_4px_0_0_var(--color-line)]">
          {lesson.media ? (
            <button
              type="button"
              onClick={isPlaying ? pause : isPlayThrough ? playThrough : isPractice ? () => void playSentence(practiceIndex) : play}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="group absolute inset-0"
            >
              <Image src={lesson.media.imageUrl} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover opacity-80" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-16 place-items-center rounded-full bg-brand text-on-brand shadow-lg transition-transform group-active:scale-95">
                  <Icon name={isPlaying ? "pause" : "play"} className="size-7" />
                </span>
              </span>
            </button>
          ) : (
            <>
              <div ref={containerRef} className="absolute inset-0 [&_iframe]:h-full [&_iframe]:w-full" />
              {!youTube.isActivated && <VideoFacade videoId={lesson.videoId} onPlay={isPlayThrough ? playThrough : isPractice ? () => void playSentence(practiceIndex) : play} />}
            </>
          )}
          {!isReady && (
            <p className="absolute inset-0 grid place-items-center text-sm text-white/60">Loading video...</p>
          )}
        </div>
        {mode === "watch" && (
          <div
            className={`flex items-center justify-center overflow-hidden border-b border-line bg-surface px-5 text-center lg:mt-4 lg:min-h-24 lg:flex-none lg:rounded-3xl lg:border lg:px-8 ${
              isHideText ? "py-1.5" : "min-h-0 flex-1 py-3"
            }`}
          >
            {/* With nothing to read, the space goes to the transcript instead. */}
            {isHideText ? (
              <p className="text-xs font-semibold text-muted">Listen first. The text is hidden.</p>
            ) : (
              <p key={currentIndex} className="line-clamp-4 animate-fade-in text-xl font-bold leading-snug text-ink lg:text-2xl">
                {sentences[currentIndex]?.text}
              </p>
            )}
          </div>
        )}
      </div>

      <div
        onWheel={handleManualScroll}
        onTouchMove={handleManualScroll}
        onPointerDown={handleTranscriptPointerDown}
        ref={transcriptRef}
        data-testid="transcript"
        className={`${isNoteShown ? "hidden" : ""} relative min-h-0 flex-[2] overflow-y-auto overscroll-contain bg-cream px-3 py-3 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:border-l lg:border-line lg:bg-surface lg:px-4`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2">
          {panelTabs}
          {panel === "transcript" && (
            <p className="text-xs font-bold uppercase tracking-wide text-muted">
              Sentence {currentIndex + 1} / {sentences.length}
            </p>
          )}
          {panel === "transcript" && mode === "watch" && isHideText && (
            <button
              type="button"
              onClick={() => {
                setIsSessionListenFirst(false);
                if (prefs.hideText) updatePrefs({ hideText: false });
              }}
              className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand"
            >
              Listen first · tap a line · show all
            </button>
          )}
        </div>
        {panel === "summary" ? (
          <SummaryPanel lesson={lesson} onPlaySentence={replaySentence} />
        ) : (
          <>
          {isResumeVisible && (
            <div className="mb-3 flex animate-fade-in items-center justify-between gap-3 rounded-2xl border border-accent/30 bg-accent-soft px-3 py-2 text-sm">
              <span className="text-ink">
                Continuing from sentence <b>{initialSentence + 1}</b>
              </span>
              <button type="button" onClick={handleStartOver} className="shrink-0 font-semibold text-brand hover:text-brand-dark">
                Start over
              </button>
            </div>
          )}
          {sentences.map((sentence, i) => (
            <TranscriptRow
              key={i}
              sentence={sentence}
              index={i}
              isHighlighted={i === highlightIndex}
              activeWord={i === activeIndex ? findActiveWord(sentence, currentTime) : -1}
              isMasked={isMasked(i)}
              textSizeClass={TEXT_SIZE_CLASS[prefs.textSize]}
              showTranslation={showTranslation}
              registerRow={registerRow}
              onReplay={onReplayRow}
              onPlayFrom={onPlayFromRow}
              onWordClick={onWordClick}
            />
          ))}
          {/* No height of its own, so showing it never moves the sentences. */}
          {isFollowPaused && (
            <div className="sticky bottom-0 z-10 h-0">
              <button
                type="button"
                onClick={jumpToCurrent}
                aria-label="Back to current sentence"
                className="btn-3d btn-brand absolute bottom-1 right-0 animate-fade-in rounded-full px-3 py-1.5 text-xs"
              >
                Current
              </button>
            </div>
          )}
          </>
        )}
      </div>

      {isNoteShown && (
        <div className={`${isCompact ? "py-2" : "py-3"} flex min-h-0 flex-[2] flex-col bg-cream px-5 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:border-l lg:border-line lg:bg-surface lg:px-6`}>
          {isCompact ? null : mode === "journal" ? (
            <div>
              <h2 className="font-extrabold text-ink">Journal</h2>
              <p className="text-sm text-muted">The text is hidden. Write down what you hear; each day goes under its own date.</p>
            </div>
          ) : (
            <div className="flex">{panelTabs}</div>
          )}
          <NoteEditor
            note={note}
            media={noteMedia}
            isJournal={mode === "journal"}
            player={{
              isPlaying,
              play,
              pause,
              speed,
              onToggleSlow: handleToggleSlow,
              isPauseWhileTyping: prefs.pauseWhileTyping,
              onTogglePauseWhileTyping: () => updatePrefs({ pauseWhileTyping: !prefs.pauseWhileTyping }),
            }}
            onTypingChange={setIsTyping}
            isCompact={isCompact}
          />
        </div>
      )}

      <div className={`${isCompact ? "hidden" : ""} shrink-0 border-t border-line bg-surface px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-3.5 lg:col-start-1 lg:row-start-3 lg:self-start lg:border-0 lg:bg-transparent lg:px-6 lg:pt-5`}>
        {mode === "shadow" && (
          <ShadowingPanel
            key={practiceIndex}
            sentence={sentences[practiceIndex]}
            index={practiceIndex}
            total={sentences.length}
            showTranslation={showTranslation}
            onPlaySentence={() => playSentence(practiceIndex)}
            onPrev={() => goToSentence(practiceIndex - 1)}
            onNext={() => goToSentence(practiceIndex + 1)}
            onFinish={handleFinish}
            onBeforeRecord={pause}
            isPlayThrough={isPlayThrough}
            onPlayThroughChange={handlePlayThroughChange}
            isPlaying={isPlaying}
            onPlayPause={isPlaying ? pause : playThrough}
          />
        )}
        {mode === "dictation" && (
          <DictationPanel
            key={practiceIndex}
            videoId={lesson.videoId}
            sentence={sentences[practiceIndex]}
            index={practiceIndex}
            total={sentences.length}
            onListen={() => playSentence(practiceIndex)}
            onPrev={() => goToSentence(practiceIndex - 1)}
            onNext={() => goToSentence(practiceIndex + 1)}
            onFinish={handleFinish}
            onReveal={revealCurrent}
          />
        )}
        {mode === "cloze" && (
          <ClozePanel
            key={practiceIndex}
            sentence={sentences[practiceIndex]}
            index={practiceIndex}
            total={sentences.length}
            onListen={() => playSentence(practiceIndex)}
            onPrev={() => goToSentence(practiceIndex - 1)}
            onNext={() => goToSentence(practiceIndex + 1)}
            onFinish={handleFinish}
            onReveal={revealCurrent}
          />
        )}
        {(mode === "watch" || mode === "journal") && (
          <div className="grid grid-cols-5 gap-2 lg:max-w-xl">
            <button type="button" className="btn-3d py-3" onClick={() => goToSentence(currentIndex - 1)} aria-label="Previous sentence">
              <Icon name="prev" />
            </button>
            <button
              type="button"
              className="btn-3d btn-brand py-3"
              onClick={isPlaying ? pause : play}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              <Icon name={isPlaying ? "pause" : "play"} />
            </button>
            <button type="button" className="btn-3d py-3" onClick={() => goToSentence(currentIndex + 1)} aria-label="Next sentence">
              <Icon name="next" />
            </button>
            <button
              type="button"
              className={`btn-3d py-3 ${loopIndex !== null ? "btn-soft" : ""}`}
              onClick={handleToggleLoop}
              aria-label="Repeat sentence"
              aria-pressed={loopIndex !== null}
            >
              <Icon name="repeat" />
            </button>
            <button type="button" className="btn-3d py-3 text-sm" onClick={handleSpeedChange} aria-label="Playback speed">
              {speed}x
            </button>
          </div>
        )}
        <p className="mt-3 hidden text-xs text-muted lg:block">
          Shortcuts: <kbd className="font-semibold">Space</kbd> {isPractice ? "listen" : "play/pause"} ·{" "}
          <kbd className="font-semibold">← →</kbd> previous/next sentence
          {!isPractice && (
            <>
              {" "}
              · <kbd className="font-semibold">R</kbd> repeat sentence
            </>
          )}
        </p>
      </div>

      {isSettingsOpen && (
        <LessonSettingsSheet
          prefs={prefs}
          hasTranslation={lesson.hasTranslation}
          onChange={updatePrefs}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {sheetProps && <WordLookupSheet {...sheetProps} />}

      {courseDay && isShadowSetOpen && <ShadowSet lines={shadowLines} continueHref={courseDay.continueHref} isInPlan={courseDay.isInPlan} done={courseDone} onClose={shadowStep.close} />}

      {shownFinish && !isShadowSetOpen && (
        <LessonFinishSheet
          modeLabel={MODES[shownModeIndex]?.label ?? "Watch"}
          sentenceCount={sentences.length}
          backHref={backHref}
          onClose={closeFinish}
          course={
            shownFinish === "watch" && shadowLines.length > 0
              ? {
                  shadowCount: shadowLines.length,
                  onShadow: openShadowSet,
                  onMarkDone:
                    courseDone.isDone === false
                      ? () => {
                          courseDone.markDone();
                          closeFinish();
                        }
                      : null,
                }
              : undefined
          }
          nextMode={
            nextMode
              ? {
                  label: nextMode.label,
                  onStart: () => {
                    closeFinish();
                    handleModeChange(nextMode.mode);
                    setPracticeIndex(0);
                    seekTo(sentences[0]?.start ?? 0);
                  },
                }
              : null
          }
        />
      )}
    </div>
  );
}
