"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { savePhrasesToReview, setCourseBlockDone } from "@/app/actions";
import { CourseVideoFrame } from "@/components/course/CourseVideo";
import { Icon } from "@/components/Icon";
import { CardDeck } from "@/components/lesson/CardDeck";
import { ChoiceQuiz, type ChoiceQuestion } from "@/components/lesson/ChoiceQuiz";
import { LessonPath, type LessonStage } from "@/components/lesson/LessonPath";
import { NoteTarget } from "@/components/notes/NoteTarget";
import { QuickAnswers } from "@/components/speak/LazyQuickAnswers";
import { SongLyrics } from "@/components/songs/SongLyrics";
import { SONG_STAGES, type Song, type SongStage } from "@/data/songs";
import { useAuth } from "@/hooks/useAuth";
import { useLinePlayer } from "@/hooks/useLinePlayer";
import { useUrlParam } from "@/hooks/useUrlParam";
import { useYouTubePlayer } from "@/hooks/useYouTubePlayer";
import { shuffle } from "@/lib/day-test";
import type { LineNarration } from "@/lib/story-audio";

const isSongStage = (value: string): value is SongStage => (SONG_STAGES as readonly string[]).includes(value);

interface SongViewProps {
  song: Song;
  courseId: string;
  narration: LineNarration | null;
  isSignedIn: boolean;
  // Stages already finished.
  passed: string[];
  nextHref: string | null;
}

// A song: listen, read the story behind it and what it says, then learn its phrases, check and talk about it.
export function SongView({ song, courseId, narration, isSignedIn, passed, nextHref }: SongViewProps) {
  const start = song.start ?? 0;
  const { containerRef, isPlaying, currentTime, play, pause, playSegment } = useYouTubePlayer(song.videoId, start, {
    hideCaptions: !song.hasSubtitles,
    showCaptions: song.hasSubtitles,
  });
  const { voice, audioProps } = useLinePlayer(narration);
  const { signInWithGoogle } = useAuth();
  const [done, setDone] = useState(passed);
  // The part on screen, in the URL (?step=phrases), so the back button closes it.
  const step = useUrlParam("step", isSongStage);
  const open = step.value;
  const [isSaving, startSaving] = useTransition();
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const words = useMemo(() => song.lyrics?.flat() ?? [], [song]);
  const questions = useMemo<ChoiceQuestion[]>(
    () =>
      song.quiz.map((item, i) => ({
        label: song.title,
        prompt: item.question,
        options: shuffle(item.options, song.id * 7 + i),
        answer: item.options[0],
      })),
    [song],
  );

  const playFrom = (seconds: number, to?: number) => {
    voice.stop();
    void playSegment(seconds, to ?? song.end ?? Number.MAX_SAFE_INTEGER);
  };

  const toggleSong = () => {
    if (isPlaying) {
      pause();
    } else if (song.end === undefined) {
      voice.stop();
      play();
    } else {
      // Goes on from where it was paused; past the end, the song starts again.
      playFrom(currentTime > start && currentTime < song.end - 1 ? currentTime : start);
    }
  };

  const say = (text: string) => {
    pause();
    voice.say(text);
  };

  const openStage = (id: string) => {
    pause();
    voice.stop();
    if (isSongStage(id)) step.open(id);
  };

  const close = () => {
    voice.stop();
    step.close();
  };

  const finishStage = (id: SongStage) => {
    setDone((list) => (list.includes(id) ? list : [...list, id]));
    if (isSignedIn) void setCourseBlockDone({ courseId, day: song.id, blockId: id, isDone: true });
  };

  const handleSave = () => {
    if (!isSignedIn) {
      signInWithGoogle();
      return;
    }
    setSaveMessage(null);
    startSaving(async () => {
      const result = await savePhrasesToReview({
        phrases: song.phrases.map((phrase) => ({ text: phrase.text, meaning: phrase.meaning, example: phrase.example })),
      }).catch(() => null);
      setSaveMessage(result?.ok ? "Added to Review." : "Couldn't save them. Please try again.");
    });
  };

  const saveButton = (
    <>
      <button type="button" onClick={handleSave} disabled={isSaving} className="btn-3d py-3">
        <Icon name="plus" className="size-4" />
        Add all to Review
      </button>
      {saveMessage && <p className="text-sm font-semibold text-brand">{saveMessage}</p>}
    </>
  );

  const stages: LessonStage[] = [
    { id: "phrases", title: "Phrases", detail: `${song.phrases.length} phrases to use`, icon: "book", isDone: done.includes("phrases") },
    { id: "check", title: "Did you understand?", detail: `${questions.length} questions`, icon: "check", isDone: done.includes("check") },
    { id: "talk", title: "Talk about it", detail: "Answer out loud and get feedback", icon: "mic", isDone: done.includes("talk") },
  ];

  return (
    <div className="space-y-8 pb-20 md:pb-0">
      <audio {...audioProps} />
      <section aria-label="Listen">
        <CourseVideoFrame videoId={song.videoId} imageUrl={null} containerRef={containerRef} />
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={toggleSong} className="btn-3d btn-brand flex-1 py-3">
            <Icon name={isPlaying ? "pause" : "play"} className="size-5" />
            {isPlaying ? "Pause" : "Play the song"}
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${song.videoId}${start ? `&t=${start}s` : ""}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d px-4 py-3"
          >
            YouTube
          </a>
        </div>
        {song.hasSubtitles && <p className="mt-2 text-sm text-muted">The subtitles in this video come from the artist&apos;s channel.</p>}
      </section>

      <SongLyrics
        slug={song.slug}
        videoId={song.videoId}
        start={start}
        words={words}
        currentTime={currentTime}
        isPlaying={isPlaying}
        onPlay={playFrom}
        onPause={pause}
        onSay={say}
      />

      <section>
        <h2 className="text-xl font-extrabold text-ink">The story behind it</h2>
        {song.story.map((text) => (
          <TextWithVoice key={text} text={text} onSay={() => say(text)} />
        ))}
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-ink">What it says</h2>
        <ol className="mt-3 space-y-3">
          {song.parts.map(({ at, meaning }, i) => (
            <li key={meaning} className="card p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wide text-accent">Part {i + 1}</p>
                {at !== undefined && (
                  <button type="button" onClick={() => playFrom(at)} className="flex items-center gap-1.5 text-sm font-semibold text-brand">
                    <Icon name="play" className="size-4" />
                    Hear this part
                  </button>
                )}
              </div>
              <TextWithVoice text={meaning} onSay={() => say(meaning)} />
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-extrabold text-ink">Make it yours</h2>
        <LessonPath stages={stages} onOpen={openStage} />
        <div className="mt-4 flex flex-col gap-2">{saveButton}</div>
      </section>

      <NoteTarget lessonKey={`song:${song.slug}`} title={`Song: ${song.title}`} href={`/songs/${song.slug}`} />

      {nextHref && (
        <div className="flex justify-end">
          <Link href={nextHref} className="btn-3d px-5 py-2.5">
            Next song
            <Icon name="chevronRight" className="size-4" />
          </Link>
        </div>
      )}

      {open === "phrases" && (
        <CardDeck
          title="Phrases"
          cards={song.phrases.map((phrase) => (
            <div key={phrase.text} lang="en" className="text-center">
              <button type="button" onClick={() => voice.say(phrase.text)} className="text-3xl font-extrabold text-ink">
                {phrase.text}
              </button>
              <p className="mt-3 text-muted">{phrase.meaning}</p>
              <button
                type="button"
                onClick={() => voice.say(phrase.example)}
                className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-left text-ink hover:border-brand"
              >
                <Icon name="volume" className="size-5 shrink-0 text-brand" />
                <span className="italic">“{phrase.example}”</span>
              </button>
              <p className="mt-3 text-sm text-muted">Hear it, then say your own sentence with it.</p>
            </div>
          ))}
          onClose={close}
          onDone={() => finishStage("phrases")}
          summaryTitle={`${song.phrases.length} phrases`}
          summaryDetail="Save them, and they come back in Review."
          finish={saveButton}
          backLabel="Back to the song"
        />
      )}
      {open === "check" && <ChoiceQuiz title="Did you understand?" questions={questions} onClose={close} onPass={() => finishStage("check")} voice={voice} />}
      {open === "talk" && (
        <QuickAnswers
          topic={{ topic: song.title, slug: `song-${song.slug}`, questions: song.talk }}
          narration={narration}
          onClose={close}
          onDone={() => finishStage("talk")}
        />
      )}
    </div>
  );
}

function TextWithVoice({ text, onSay }: { text: string; onSay: () => void }) {
  return (
    <div className="mt-2 flex items-start gap-3">
      <p lang="en" className="min-w-0 flex-1 text-lg leading-relaxed text-ink">
        {text}
      </p>
      <button type="button" onClick={onSay} aria-label="Hear it" className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
        <Icon name="volume" className="size-5" />
      </button>
    </div>
  );
}
