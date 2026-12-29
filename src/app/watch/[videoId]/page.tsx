import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonPlayer } from "@/components/LessonPlayer";
import { ListenNotesPlayer } from "@/components/ListenNotesPlayer";
import type { CourseDayInfo } from "@/components/course/CourseDayDone";
import { DEFAULT_COLLECTION } from "@/data/collections";
import { PLAN_DAYS } from "@/data/plan-ids";
import { READS, getReadHref } from "@/data/reads";
import { LessonSkeleton } from "@/components/Skeleton";
import { getCatalogVideo } from "@/lib/catalog";
import { NO_SUBTITLES_ERROR } from "@/lib/captions";
import { getSelectedCollection } from "@/lib/collection";
import { getCoursePlan, getDoneProgressKey, getLesson as getCourseLesson, getLessonHref, getPlanProgress, type CourseLesson } from "@/lib/course-plan";
import { getLesson, getStoredLesson, type LessonResult } from "@/lib/lessons";
import { getLessonUserState, getVideoNotes } from "@/lib/user-data";
import { SHADOW_REVIEWS, buildShadowSet, type ShadowLine } from "@/lib/video-study";
import { isValidVideoId } from "@/lib/youtube-url";

const MODES = ["watch", "shadow", "dictation", "cloze", "journal"] as const;
type StartMode = (typeof MODES)[number];

interface LessonOptions {
  mode: StartMode;
  isListenFirst: boolean;
  backHref: string;
  // The course day the lesson was opened from (?from=course-3).
  courseDay: number | null;
  playbackRate: number;
  // Opens at this sentence (from phrase search) instead of where the learner left off.
  sentence: number | null;
}

const RATES = [0.5, 0.75, 1, 1.25];

// Links can open a lesson in a given mode (?mode=shadow, ?listen=1); course links (?from=course-3) return to the course.
function parseOptions(sp: Record<string, string | string[] | undefined>): LessonOptions {
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const mode = first(sp.mode);
  const courseDay = first(sp.from)?.match(/^course-(\d{1,3})$/)?.[1];
  return {
    mode: (MODES as readonly string[]).includes(mode ?? "") ? (mode as StartMode) : "watch",
    isListenFirst: first(sp.listen) === "1",
    backHref: courseDay ? "/course" : "/",
    courseDay: courseDay ? Number(courseDay) : null,
    playbackRate: RATES.includes(Number(first(sp.rate))) ? Number(first(sp.rate)) : 1,
    sentence: /^\d{1,5}$/.test(first(sp.s) ?? "") ? Number(first(sp.s)) : null,
  };
}

export default function WatchPage({ params, searchParams }: PageProps<"/watch/[videoId]">) {
  return (
    <Suspense fallback={<LessonSkeleton />}>
      {Promise.all([params, searchParams]).then(([{ videoId }, sp]) => (
        <LessonLoader videoId={videoId} options={parseOptions(sp)} />
      ))}
    </Suspense>
  );
}

// The day's sentences to shadow, with a few from the videos finished before it, nearest first.
async function getShadowLines(lesson: CourseLesson, finished: CourseLesson[]): Promise<ShadowLine[]> {
  const toSource = async (item: CourseLesson | undefined) => {
    const stored = item && (await getStoredLesson(item.videoId).catch(() => null));
    return stored ? { day: item.day, videoId: item.videoId, sentences: stored.sentences } : undefined;
  };
  const [today, ...earlier] = await Promise.all([lesson, ...SHADOW_REVIEWS.map(({ back }) => finished[back - 1])].map(toSource));
  return today ? buildShadowSet(today, earlier) : [];
}

// The course line for a lesson opened from the course, if it is still that day's video.
async function getCourseDayInfo(videoId: string, day: number | null): Promise<CourseDayInfo | null> {
  if (day === null) return null;
  const collection = (await getSelectedCollection().catch(() => null)) ?? DEFAULT_COLLECTION;
  const plan = await getCoursePlan(collection);
  const lesson = getCourseLesson(plan, day);
  if (lesson?.videoId !== videoId) return null;
  const progress = await getPlanProgress(plan);
  const next = getCourseLesson(plan, day + 1);
  const previous = getCourseLesson(plan, day - 1);
  const finished = plan.lessons.slice(0, day - 1).filter((item) => progress?.has(item.videoId)).reverse();
  const { courseId, day: progressDay } = getDoneProgressKey(plan);
  return {
    day,
    courseId,
    progressDay,
    videoId,
    isDone: progress ? progress.has(videoId) : null,
    nextHref: next ? getLessonHref(next) : null,
    previousHref: previous ? getLessonHref(previous) : null,
    days: plan.lessons.map((item) => ({
      day: item.day,
      title: item.title,
      topic: item.topic,
      href: getLessonHref(item),
      isDone: progress?.has(item.videoId) ?? false,
    })),
    continueHref: day <= PLAN_DAYS ? getReadHref(READS[day - 1].id) : "/course",
    isInPlan: day <= PLAN_DAYS,
    shadowLines: await getShadowLines(lesson, finished),
  };
}

async function LessonLoader({ videoId, options }: { videoId: string; options: LessonOptions }) {
  if (!isValidVideoId(videoId)) notFound();
  const courseDayPromise = getCourseDayInfo(videoId, options.courseDay).catch(() => null);

  // Catalog videos without a stored transcript skip getLesson: the server can't fetch YouTube captions,
  // and a cached failure would outlive the transcript being stored later.
  const catalogVideo = await getCatalogVideo(videoId).catch(() => undefined);
  if (catalogVideo?.hasTranscript === false) {
    return (
      <NotesLoader videoId={videoId} title={catalogVideo.title} backHref={options.backHref} courseDay={await courseDayPromise} />
    );
  }

  const userStatePromise = getLessonUserState(videoId).catch(() => ({ isFavorite: false, savedWords: [], lastSentence: 0 }));
  let result: LessonResult;
  try {
    result = await getLesson(videoId);
  } catch {
    result = { error: "Couldn't load this lesson. Please try again later." };
  }

  if (result.error === NO_SUBTITLES_ERROR) {
    return <NotesLoader videoId={videoId} title="YouTube video" backHref={options.backHref} courseDay={await courseDayPromise} />;
  }
  if (result.error !== undefined) {
    return (
      <div className="grid h-dvh place-items-center px-6 text-center">
        <div>
          <p className="text-lg font-semibold text-ink">{result.error}</p>
          <Link href="/" className="btn-3d btn-brand mt-4 px-5 py-2.5">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const [userState, courseDay] = await Promise.all([userStatePromise, courseDayPromise]);
  const lastSentence = Math.min(options.sentence ?? userState.lastSentence, result.lesson.sentences.length - 1);
  return (
    <LessonPlayer
      lesson={result.lesson}
      initialIsFavorite={userState.isFavorite}
      initialSavedWords={userState.savedWords}
      initialSentence={Math.max(lastSentence, 0)}
      initialMode={options.mode}
      isListenFirst={options.isListenFirst}
      backHref={options.backHref}
      initialRate={options.playbackRate}
      courseDay={courseDay}
    />
  );
}

interface NotesLoaderProps {
  videoId: string;
  title: string;
  backHref: string;
  courseDay: CourseDayInfo | null;
}

async function NotesLoader({ videoId, title, backHref, courseDay }: NotesLoaderProps) {
  const notes = await getVideoNotes(videoId).catch(() => null);
  return <ListenNotesPlayer videoId={videoId} title={title} initialNotes={notes} backHref={backHref} courseDay={courseDay} />;
}
