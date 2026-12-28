// The course for a collection: one video a day, the hand-picked first videos, then the rest of the collection.
// A day is done when its video is marked done; progress is stored per video, so new videos never shift it.
import type { PlanDay, PlanStats } from "@/components/course/ThirtyDayPlan";
import { COLLECTION_IDS, type CollectionId } from "@/data/collections";
import { PLAN_VIDEOS_SINCE, SPEAK_TASKS, getPlanVideoIds } from "@/data/course-30-days";
import { MIN_LATER_WEEK_VIDEOS, OLD_STUDY_DAYS_PER_WEEK, pairLaterVideos } from "@/data/course-weeks";
import { getCourse, type Course } from "@/data/courses";
import { PLAN_COURSE_ID, PLAN_DAYS, PLAN_SPEAK_BLOCK } from "@/data/plan-ids";
import { PLAN_WORDS_ID, getPlanWords, getPlanWordsNarration } from "@/data/plan-talks";
import { READS, getReadHref } from "@/data/reads";
import { getCatalog, getVideoCollection } from "./catalog";
import { getLineNarration, type LineNarration } from "./story-audio";
import { getCourseProgress, getCoursesProgress, getDoneToday, getReadsDone, getStudyStats, getVideosDoneSince } from "./user-data";

export interface CourseLesson {
  day: number;
  videoId: string;
  title: string;
  topic: string;
}

export interface CoursePlan {
  course: Course;
  collection: CollectionId;
  lessons: CourseLesson[];
  // The lessons in the order they had before the 30-day plan picked its own videos.
  lessonsBefore: CourseLesson[];
  // Where the old week-based progress kept each week's main videos, to count them as done.
  oldWeeks: string[][];
}

// One row per finished video: course "<id>:done", day 1, block = the video id.
const DONE_DAY = 1;
export const getDoneCourseId = (plan: Pick<CoursePlan, "course" | "collection">) => `${plan.course.getId(plan.collection)}:done`;
export const getDoneProgressKey = (plan: Pick<CoursePlan, "course" | "collection">) => ({ courseId: getDoneCourseId(plan), day: DONE_DAY });

export async function getCoursePlan(collection: CollectionId): Promise<CoursePlan> {
  const course = getCourse(collection);
  const weekOne = course.days.map((day) => ({ day, videos: course.getVideos(day, collection) }));
  const usedIds = new Set(weekOne.flatMap(({ videos }) => videos.map((v) => v.id)));

  const catalog = await getCatalog().catch(() => []);
  const isUsable = (id: CollectionId) => catalog.filter((v) => getVideoCollection(v) === id && v.hasTranscript !== false && !v.category);
  const own = isUsable(collection).filter((v) => !usedIds.has(v.videoId));
  const source = own.length >= MIN_LATER_WEEK_VIDEOS ? own : isUsable(course.fallbackCollection);
  const pairs = pairLaterVideos(source, usedIds, course.startLevel);

  const lessons: CourseLesson[] = [];
  const seen = new Set<string>();
  const add = (videoId: string, title: string, topic: string) => {
    if (seen.has(videoId)) return;
    seen.add(videoId);
    lessons.push({ day: lessons.length + 1, videoId, title, topic });
  };
  for (const { day, videos } of weekOne) for (const v of videos) add(v.id, v.title, day.title);
  for (const pair of pairs) for (const v of pair) if (v) add(v.videoId, v.title, v.topic);

  const oldWeeks = [weekOne.map(({ videos }) => videos[0]?.id ?? "")];
  for (let start = 0; start < pairs.length; start += OLD_STUDY_DAYS_PER_WEEK) {
    oldWeeks.push(pairs.slice(start, start + OLD_STUDY_DAYS_PER_WEEK).map(([main]) => main.videoId));
  }
  // The plan's own videos come first, then the rest in the usual order.
  const planIds = getPlanVideoIds(collection);
  const picked = planIds.flatMap((id) => lessons.find((lesson) => lesson.videoId === id) ?? []);
  const ordered = [...picked, ...lessons.filter((lesson) => !planIds.includes(lesson.videoId))].map((lesson, i) => ({ ...lesson, day: i + 1 }));
  const byId = new Map(ordered.map((lesson) => [lesson.videoId, lesson]));
  const lessonsBefore = lessons.flatMap((lesson) => byId.get(lesson.videoId) ?? []);
  return { course, collection, lessons: ordered, lessonsBefore, oldWeeks };
}

export function getLesson(plan: CoursePlan, day: number): CourseLesson | undefined {
  return plan.lessons[day - 1];
}

// The ids of the finished videos. null when signed out.
export async function getPlanProgress(plan: CoursePlan): Promise<Set<string> | null> {
  const base = plan.course.getId(plan.collection);
  const oldIds = plan.oldWeeks.map((_, i) => (i === 0 ? base : `${base}:w${i + 1}`));
  const byCourse = await getCoursesProgress([getDoneCourseId(plan), ...oldIds]).catch(() => null);
  if (!byCourse) return null;
  const done = new Set(byCourse[getDoneCourseId(plan)]?.[DONE_DAY] ?? []);
  // Old progress: a week day whose video was watched ("listen-1") counts as done.
  plan.oldWeeks.forEach((videoIds, i) => {
    const days = byCourse[oldIds[i]] ?? {};
    videoIds.forEach((videoId, d) => {
      if (days[d + 1]?.includes("listen-1")) done.add(videoId);
    });
  });
  return done;
}

// The first video not finished yet: where a signed-in learner carries on.
export function getCurrentLesson(plan: CoursePlan, progress: Set<string> | null): CourseLesson {
  return plan.lessons.find((lesson) => !progress?.has(lesson.videoId)) ?? plan.lessons[plan.lessons.length - 1];
}

export function getLessonHref(lesson: CourseLesson): string {
  return `/watch/${lesson.videoId}?from=course-${lesson.day}`;
}

export interface ThirtyDayPlanData {
  days: PlanDay[];
  // null when signed out.
  accountReadsDone: string[] | null;
  accountSpeakDone: number[] | null;
  // Loaded once the plan is nearly done, for the summary at its end.
  stats: PlanStats | null;
}

// The video a day had before the plan picked its own, if it was finished back then.
function getLessonDoneBefore(plan: Pick<CoursePlan, "lessonsBefore">, i: number, done: ReadonlySet<string> | null, doneSince: ReadonlySet<string>) {
  const lesson = plan.lessonsBefore[i];
  return lesson && done?.has(lesson.videoId) && !doneSince.has(lesson.videoId) ? lesson : undefined;
}

// Days begun before the learner changed collection keep the video they watched, and its tick.
async function getLessonsWatchedElsewhere(
  collection: CollectionId,
): Promise<(Pick<CoursePlan, "lessons" | "lessonsBefore"> & { done: Set<string> })[]> {
  const plans = await Promise.all(COLLECTION_IDS.filter((id) => id !== collection).map(getCoursePlan));
  const byCourse = await getCoursesProgress(plans.map(getDoneCourseId)).catch(() => null);
  if (!byCourse) return [];
  return plans
    .map((plan) => ({ lessons: plan.lessons, lessonsBefore: plan.lessonsBefore, done: new Set(byCourse[getDoneCourseId(plan)]?.[DONE_DAY] ?? []) }))
    .filter(({ done }) => done.size > 0);
}

// The recording of only these words, out of the one that holds all the plan's words.
function pickNarration(all: LineNarration | null, texts: string[]): LineNarration | null {
  const lineTimes = texts.flatMap((text) => all?.lineTimes[all.texts.indexOf(text)] ?? []);
  return all && lineTimes.length === texts.length ? { url: all.url, texts, lineTimes } : null;
}

// The 30-day plan: each day one course video, one daily read and a talk with Emma about both.
export async function getThirtyDayPlan(collection: CollectionId): Promise<ThirtyDayPlanData> {
  const plan = await getCoursePlan(collection);
  const [videosDone, accountReadsDone, speakProgress, doneToday, elsewhere, doneSince, narration] = await Promise.all([
    getPlanProgress(plan),
    getReadsDone().catch(() => null),
    getCourseProgress(PLAN_COURSE_ID).catch(() => null),
    getDoneToday().catch(() => null),
    getLessonsWatchedElsewhere(collection),
    getVideosDoneSince(
      COLLECTION_IDS.map((id) => getDoneCourseId({ course: getCourse(id), collection: id })),
      PLAN_VIDEOS_SINCE,
    ).catch(() => new Set<string>()),
    getLineNarration(PLAN_WORDS_ID, getPlanWordsNarration()),
  ]);
  const accountSpeakDone = speakProgress
    ? Object.entries(speakProgress)
        .filter(([, blocks]) => blocks.includes(PLAN_SPEAK_BLOCK))
        .map(([day]) => Number(day))
    : null;
  const days: PlanDay[] = Array.from({ length: PLAN_DAYS }, (_, i) => {
    const own = plan.lessons[i];
    const read = READS[i];
    const isOwnDone = own !== undefined && (videosDone?.has(own.videoId) ?? false);
    const isDoneToday = (videoId: string) =>
      doneToday?.blocks.some((block) => block.courseId.endsWith(":done") && block.blockId === videoId) ?? false;
    const isBegun = (accountSpeakDone?.includes(i + 1) ?? false) || (accountReadsDone?.includes(read.id) ?? false);
    const before = isOwnDone ? undefined : getLessonDoneBefore(plan, i, videosDone, doneSince);
    const other =
      isOwnDone || before
        ? undefined
        : elsewhere
            .flatMap(({ lessons, lessonsBefore, done }) => [
              getLessonDoneBefore({ lessonsBefore }, i, done, doneSince),
              done.has(lessons[i]?.videoId) ? lessons[i] : undefined,
            ])
            .filter((l) => l !== undefined)
            .find((l) => isBegun || isDoneToday(l.videoId));
    const lesson = before ?? other ?? own;
    const words = getPlanWords(i + 1, lesson?.videoId ?? null);
    return {
      day: i + 1,
      // Another collection's video isn't this course's day, so it opens on its own.
      watch: lesson
        ? {
            videoId: lesson.videoId,
            title: lesson.title,
            href: other ? `/watch/${other.videoId}` : getLessonHref(lesson),
            isDone: isOwnDone || lesson !== own,
          }
        : null,
      speak: SPEAK_TASKS[i],
      read: { id: read.id, title: read.title, href: getReadHref(read.id) },
      words,
      wordsNarration: pickNarration(narration, words.map((item) => item.word)),
      hasTaskDoneToday:
        doneToday !== null &&
        (doneToday.reads.includes(read.id) ||
          (lesson !== undefined && isDoneToday(lesson.videoId)) ||
          doneToday.blocks.some((block) => block.courseId === PLAN_COURSE_ID && block.day === i + 1 && block.blockId === PLAN_SPEAK_BLOCK)),
    };
  });
  // From the last day on, so it is there when that day's last tick is made on this page.
  const unfinished = days.filter((day) => !day.watch?.isDone || !accountSpeakDone?.includes(day.day) || !accountReadsDone?.includes(day.read.id));
  const study = unfinished.length <= 1 ? await getStudyStats().catch(() => null) : null;
  const stats = study && { totalMinutes: study.totalMinutes, activeDays: study.activeDays, wordsSaved: study.wordsSaved };
  return { days, accountReadsDone, accountSpeakDone, stats };
}
