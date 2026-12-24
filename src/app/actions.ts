"use server";

import { revalidatePath, updateTag } from "next/cache";
import { cookies, headers } from "next/headers";
import { z } from "zod";
import { COLLECTION_IDS } from "@/data/collections";
import { MAX_PINS, PINNABLE_HREFS } from "@/data/nav-items";
import { COLLECTION_COOKIE } from "@/lib/collection";
import { getPathDay, getPathWord } from "@/data/vocab-path";
import { VOCAB_PATH_ID } from "@/data/vocab-path-id";
import { VOCAB_STEPS, getNextVocabStep, schedule } from "@/lib/srs";
import type { WordInfo } from "@/lib/dictionary";
import { writeUsageNote, writeWordQuiz } from "@/lib/lookup";
import type { WordQuiz } from "@/lib/quiz";
import {
  LOOKUP_PER_DAY,
  LOOKUP_PER_MINUTE,
  SPEAK_FEEDBACK_PER_DAY,
  SPEAK_FEEDBACK_PER_MINUTE,
  WRITES_PER_MINUTE,
  checkRateLimits,
  getRateLimitSubject,
} from "@/lib/rate-limit";
import { recordSignInEvent } from "@/lib/sign-in-log";
import { SPEAK_TASKS } from "@/data/course-30-days";
import { PLAN_COURSE_ID, PLAN_SPEAK_BLOCK } from "@/data/plan-ids";
import { getDayStart, getLocalToday, getTimeZone } from "@/lib/study-day";
import { getUserContext } from "@/lib/user-data";
import { isSpeakingCoachConfigured } from "@/lib/speaking-coach";
import { reviewWriting, type WritingFeedback } from "@/lib/writing-coach";
import { WRITING_PROMPTS } from "@/data/writing-prompts";
import type { LessonSummary, Sentence } from "@/lib/lesson";
import { lessonTag } from "@/lib/lessons";
import { createAdminClient } from "@/lib/supabase/admin";
import { writeSummaryWithWorkersAI } from "@/lib/summarize";

type UserContext = NonNullable<Awaited<ReturnType<typeof getUserContext>>>;

export type ActionResult = { ok: true } | { ok: false; error: "signed-out" | "invalid" | "failed" | "rate-limited" };

const videoId = z.string().regex(/^[A-Za-z0-9_-]{11}$/);

// Shared cap on writes per signed-in learner (src/lib/rate-limit.ts).
async function isWriteAllowed(userId: string): Promise<boolean> {
  return checkRateLimits(`user:${userId}`, [WRITES_PER_MINUTE]);
}

const FavoriteSchema = z.object({ videoId, title: z.string().min(1).max(300), isFavorite: z.boolean() });

const SavedWordSchema = z.object({
  word: z.string().min(1).max(60),
  sentence: z.string().max(500),
  videoId: videoId.nullable(),
  entry: z.record(z.string(), z.unknown()).nullable(),
  isSaved: z.boolean(),
});

export async function setFavorite(input: z.input<typeof FavoriteSchema>): Promise<ActionResult> {
  const parsed = FavoriteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const { videoId: id, title, isFavorite } = parsed.data;
  const { error } = isFavorite
    ? await ctx.supabase.from("favorites").upsert({ user_id: ctx.user.id, video_id: id, title })
    : await ctx.supabase.from("favorites").delete().eq("video_id", id);
  if (error) return { ok: false, error: "failed" };

  revalidatePath("/favorites");
  return { ok: true };
}

export async function setSavedWord(input: z.input<typeof SavedWordSchema>): Promise<ActionResult> {
  const parsed = SavedWordSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const { word, sentence, videoId: id, entry, isSaved } = parsed.data;
  const { error } = isSaved
    ? await ctx.supabase
        .from("saved_words")
        .upsert({ user_id: ctx.user.id, word, sentence, video_id: id, entry }, { onConflict: "user_id,word" })
    : await ctx.supabase.from("saved_words").delete().eq("word", word);
  if (error) return { ok: false, error: "failed" };

  revalidatePath("/vocabulary");
  return { ok: true };
}

// Marks today as a study day for the streak.
async function recordStudyDay(ctx: UserContext) {
  const day = await getLocalToday();
  const { data } = await ctx.supabase.from("study_days").select("activity").eq("day", day).maybeSingle();
  const activity = ((data as { activity: number } | null)?.activity ?? 0) + 1;
  await ctx.supabase.from("study_days").upsert({ user_id: ctx.user.id, day, activity });
}

const ProgressSchema = z
  .object({ videoId, sentenceIndex: z.number().int().min(0), sentenceCount: z.number().int().min(1).max(5000) })
  .refine((p) => p.sentenceIndex < p.sentenceCount);

export async function recordProgress(input: z.input<typeof ProgressSchema>): Promise<ActionResult> {
  const parsed = ProgressSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };

  const { videoId: id, sentenceIndex, sentenceCount } = parsed.data;
  const { data } = await ctx.supabase
    .from("lesson_progress")
    .select("max_sentence, completed_at")
    .eq("video_id", id)
    .maybeSingle();
  const existing = data as { max_sentence: number; completed_at: string | null } | null;
  const maxSentence = Math.max(existing?.max_sentence ?? 0, sentenceIndex);
  const isComplete = maxSentence >= sentenceCount - 1;

  const { error } = await ctx.supabase.from("lesson_progress").upsert({
    user_id: ctx.user.id,
    video_id: id,
    last_sentence: sentenceIndex,
    max_sentence: maxSentence,
    sentence_count: sentenceCount,
    completed_at: existing?.completed_at ?? (isComplete ? new Date().toISOString() : null),
    updated_at: new Date().toISOString(),
  });
  if (error) return { ok: false, error: "failed" };

  await recordStudyDay(ctx);
  return { ok: true };
}

const GradeSchema = z.object({ word: z.string().min(1).max(60), grade: z.enum(["again", "hard", "good", "easy"]) });

export async function gradeWord(input: z.input<typeof GradeSchema>): Promise<ActionResult> {
  const parsed = GradeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const { word, grade } = parsed.data;
  const { data, error: readError } = await ctx.supabase
    .from("saved_words")
    .select("interval_days, ease, reps, lapses")
    .eq("word", word)
    .maybeSingle();
  if (readError || !data) return { ok: false, error: "failed" };

  // The schedule is recomputed here from the stored state, never taken from the client.
  const row = data as { interval_days: number; ease: number; reps: number; lapses: number };
  const now = new Date();
  const next = schedule(
    { intervalDays: row.interval_days, ease: row.ease, reps: row.reps, lapses: row.lapses },
    grade,
    now,
  );
  const { error } = await ctx.supabase
    .from("saved_words")
    .update({
      interval_days: next.intervalDays,
      ease: next.ease,
      reps: next.reps,
      lapses: next.lapses,
      due_at: next.dueAt.toISOString(),
      last_reviewed_at: now.toISOString(),
    })
    .eq("word", word);
  if (error) return { ok: false, error: "failed" };

  await recordStudyDay(ctx);
  revalidatePath("/review");
  return { ok: true };
}

const CourseBlockSchema = z.object({
  courseId: z.string().min(1).max(40),
  day: z.number().int().min(1).max(60),
  blockId: z.string().min(1).max(40),
  isDone: z.boolean(),
});

export async function setCourseBlockDone(input: z.input<typeof CourseBlockSchema>): Promise<ActionResult> {
  const parsed = CourseBlockSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };

  const { courseId, day, blockId, isDone } = parsed.data;
  const { error } = isDone
    ? await ctx.supabase
        .from("course_progress")
        .upsert({ user_id: ctx.user.id, course_id: courseId, day, block_id: blockId })
    : await ctx.supabase.from("course_progress").delete().match({ course_id: courseId, day, block_id: blockId });
  if (error) return { ok: false, error: "failed" };

  if (isDone) await recordStudyDay(ctx);
  revalidatePath("/course");
  return { ok: true };
}

const PlanSpeakingSchema = z.object({ href: z.string().startsWith("/speak/").max(120) });

// Ticks the 30-day plan's day whose speaking task is this page. day is null when no day has it; isSaved is false when
// signed out or it failed, so the tick is kept on the device instead.
export async function tickPlanSpeaking(input: z.input<typeof PlanSpeakingSchema>): Promise<{ day: number | null; isSaved: boolean }> {
  const parsed = PlanSpeakingSchema.safeParse(input);
  const day = parsed.success ? SPEAK_TASKS.findIndex((task) => task.href === parsed.data.href) + 1 : 0;
  if (day === 0) return { day: null, isSaved: false };
  const ctx = await getUserContext();
  if (!ctx) return { day, isSaved: false };
  const { error } = await ctx.supabase
    .from("course_progress")
    .upsert({ user_id: ctx.user.id, course_id: PLAN_COURSE_ID, day, block_id: PLAN_SPEAK_BLOCK });
  if (error) return { day, isSaved: false };
  await recordStudyDay(ctx);
  return { day, isSaved: true };
}

const CourseBlocksSchema = z.object({
  courseId: z.string().min(1).max(40),
  day: z.number().int().min(1).max(60),
  blockIds: z.array(z.string().min(1).max(40)).min(1).max(30),
});

// Ticks several blocks of one course day at once ("Mark day as done").
export async function setCourseBlocksDone(input: z.input<typeof CourseBlocksSchema>): Promise<ActionResult> {
  const parsed = CourseBlocksSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };

  const { courseId, day, blockIds } = parsed.data;
  const rows = blockIds.map((blockId) => ({ user_id: ctx.user.id, course_id: courseId, day, block_id: blockId }));
  const { error } = await ctx.supabase.from("course_progress").upsert(rows);
  if (error) return { ok: false, error: "failed" };

  await recordStudyDay(ctx);
  revalidatePath("/course");
  return { ok: true };
}

const VideoNoteSchema = z.object({ videoId, atSec: z.number().min(0).max(86400), text: z.string().trim().min(1).max(500) });

export async function addVideoNote(
  input: z.input<typeof VideoNoteSchema>,
): Promise<{ ok: true; id: string } | { ok: false; error: "signed-out" | "invalid" | "failed" | "rate-limited" }> {
  const parsed = VideoNoteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const { videoId: id, atSec, text } = parsed.data;
  const { data, error } = await ctx.supabase
    .from("video_notes")
    .insert({ user_id: ctx.user.id, video_id: id, at_sec: Math.round(atSec * 10) / 10, text })
    .select("id")
    .single();
  if (error || !data) return { ok: false, error: "failed" };
  return { ok: true, id: (data as { id: string }).id };
}

export async function deleteVideoNote(input: { id: string }): Promise<ActionResult> {
  const parsed = z.object({ id: z.string().uuid() }).safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { error } = await ctx.supabase.from("video_notes").delete().eq("id", parsed.data.id);
  return error ? { ok: false, error: "failed" } : { ok: true };
}

const PhraseListSchema = z.object({
  phrases: z
    .array(
      z.object({
        text: z.string().min(1).max(60),
        meaning: z.string().max(200),
        example: z.string().max(300),
        image: z
          .string()
          .regex(/^\/(grammar|words)\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/)
          .optional(),
        // Where it was heard: a phrase missed in a dictation links back to its sentence in the video.
        videoId: z
          .string()
          .regex(/^[A-Za-z0-9_-]{11}$/)
          .optional(),
        sentenceIndex: z.number().int().min(0).max(5000).optional(),
        usage: z.string().max(400).optional(),
        when: z.string().max(400).optional(),
      }),
    )
    .max(30),
});

// Adds a course day's phrases, or a vocabulary topic's phrases, to the learner's word list so they show up in Review.
export async function savePhrasesToReview(input: z.input<typeof PhraseListSchema>): Promise<ActionResult> {
  const parsed = PhraseListSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const rows = parsed.data.phrases.map((p) => ({
    user_id: ctx.user.id,
    word: p.text,
    sentence: p.example,
    video_id: p.videoId ?? null,
    entry: {
      word: p.text,
      meanings: [{ partOfSpeech: "phrase", definition: p.meaning, example: p.example }],
      phrases: [],
      source: "free",
      ...(p.image ? { image: p.image } : {}),
      ...(p.sentenceIndex !== undefined ? { sentenceIndex: p.sentenceIndex } : {}),
      ...(p.usage ? { usage: p.usage } : {}),
      ...(p.when ? { whenToUse: p.when } : {}),
    },
  }));
  // ignoreDuplicates keeps the review schedule of phrases the learner already saved.
  const { error } = await ctx.supabase.from("saved_words").upsert(rows, { onConflict: "user_id,word", ignoreDuplicates: true });
  if (error) return { ok: false, error: "failed" };
  revalidatePath("/vocabulary");
  revalidatePath("/review");
  return { ok: true };
}

// The usage notes and the quiz of one card are written at the same time, each after seconds of AI: the entry is read
// again right before the write, so neither one drops the other.
async function addToEntry(ctx: UserContext, word: string, fields: Partial<WordInfo>): Promise<void> {
  const { data } = await ctx.supabase.from("saved_words").select("entry").eq("word", word).maybeSingle();
  const entry: WordInfo = (data as { entry: WordInfo | null } | null)?.entry ?? { word, meanings: [], phrases: [], source: "ai" };
  await ctx.supabase
    .from("saved_words")
    .update({ entry: { ...entry, ...fields } })
    .eq("word", word);
}

const ExplainSchema = z.object({ word: z.string().min(1).max(60) });

export type ExplainResult =
  { ok: true; usage: string; whenToUse: string } | { ok: false; error: "signed-out" | "invalid" | "failed" | "rate-limited" };

// The first time a Review card without usage notes is turned, AI writes how and when to use it; the notes are kept
// in the card, so later turns show them at once.
export async function explainSavedWord(input: z.input<typeof ExplainSchema>): Promise<ExplainResult> {
  const parsed = ExplainSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await checkRateLimits(`user:${ctx.user.id}`, [LOOKUP_PER_MINUTE, LOOKUP_PER_DAY]))) return { ok: false, error: "rate-limited" };

  const { data, error } = await ctx.supabase.from("saved_words").select("sentence, entry").eq("word", parsed.data.word).maybeSingle();
  if (error || !data) return { ok: false, error: "failed" };
  const row = data as { sentence: string; entry: WordInfo | null };
  if (row.entry?.usage && row.entry.whenToUse) return { ok: true, usage: row.entry.usage, whenToUse: row.entry.whenToUse };

  const meaning = row.entry?.contextMeaning ?? row.entry?.meanings[0]?.definition ?? "";
  const note = await writeUsageNote(parsed.data.word, row.sentence, meaning);
  if (!note) return { ok: false, error: "failed" };

  await addToEntry(ctx, parsed.data.word, { usage: note.usage, whenToUse: note.whenToUse });
  return { ok: true, ...note };
}

export type QuizResult = { ok: true; quiz: WordQuiz } | { ok: false; error: "signed-out" | "invalid" | "failed" | "rate-limited" };

// From a card's second review on, it asks a question instead of only being turned. AI writes the questions once and
// they are kept in the card.
export async function getWordQuiz(input: z.input<typeof ExplainSchema>): Promise<QuizResult> {
  const parsed = ExplainSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };

  const { data, error } = await ctx.supabase.from("saved_words").select("sentence, entry").eq("word", parsed.data.word).maybeSingle();
  if (error || !data) return { ok: false, error: "failed" };
  const row = data as { sentence: string; entry: WordInfo | null };
  if (row.entry?.quiz) return { ok: true, quiz: row.entry.quiz };
  if (!(await checkRateLimits(`user:${ctx.user.id}`, [LOOKUP_PER_MINUTE, LOOKUP_PER_DAY]))) return { ok: false, error: "rate-limited" };

  const meaning = row.entry?.contextMeaning ?? row.entry?.meanings[0]?.definition ?? "";
  const quiz = await writeWordQuiz(parsed.data.word, row.sentence, meaning);
  if (!quiz) return { ok: false, error: "failed" };

  await addToEntry(ctx, parsed.data.word, { quiz });
  return { ok: true, quiz };
}

const WritingSchema = z.object({
  topic: z
    .number()
    .int()
    .min(0)
    .max(WRITING_PROMPTS.length - 1),
  text: z.string().trim().min(20).max(1200),
  words: z.array(z.string().trim().min(1).max(60)).max(3),
});

export type WritingResult =
  | { ok: true; feedback: WritingFeedback }
  | { ok: false; error: "invalid" | "failed" | "rate-limited" | "not-set-up" };

// Checks a short text from the writing practice. Open to visitors too, so it is capped per user or per IP, together
// with the speaking feedback (both run on the free Workers AI allowance).
export async function checkWriting(input: z.input<typeof WritingSchema>): Promise<WritingResult> {
  const parsed = WritingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  if (!isSpeakingCoachConfigured()) return { ok: false, error: "not-set-up" };
  const ctx = await getUserContext().catch(() => null);
  const subject = await getRateLimitSubject(ctx?.user.id ?? null);
  if (!(await checkRateLimits(subject, [SPEAK_FEEDBACK_PER_MINUTE, SPEAK_FEEDBACK_PER_DAY]))) return { ok: false, error: "rate-limited" };

  const { topic, text, words } = parsed.data;
  const prompt = WRITING_PROMPTS[topic];
  const feedback = await reviewWriting(`${prompt.title} (${prompt.questions.join(" ")})`, text, words).catch(() => null);
  return feedback ? { ok: true, feedback } : { ok: false, error: "failed" };
}

export type LessonSummaryResult = { ok: true; summary: LessonSummary } | { ok: false; error: "invalid" | "failed" | "rate-limited" | "not-set-up" };

// A video without an AI summary (most pasted links) gets one from Workers AI the first time its Summary tab is
// opened. It is stored with the lesson, so the model is asked once per video, for every learner.
export async function summarizeLesson(input: { videoId: string }): Promise<LessonSummaryResult> {
  const parsed = z.object({ videoId }).safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const admin = createAdminClient();
  if (!admin || !isSpeakingCoachConfigured()) return { ok: false, error: "not-set-up" };

  const { data, error } = await admin.from("lessons").select("title, sentences, summary").eq("video_id", parsed.data.videoId).maybeSingle();
  if (error || !data) return { ok: false, error: "failed" };
  const row = data as { title: string; sentences: Sentence[]; summary: LessonSummary | null };
  if (row.summary?.source === "ai") return { ok: true, summary: row.summary };

  const ctx = await getUserContext().catch(() => null);
  const subject = await getRateLimitSubject(ctx?.user.id ?? null);
  if (!(await checkRateLimits(subject, [LOOKUP_PER_MINUTE, LOOKUP_PER_DAY]))) return { ok: false, error: "rate-limited" };

  const summary = await writeSummaryWithWorkersAI(row.title, row.sentences).catch(() => null);
  if (!summary) return { ok: false, error: "failed" };
  const { error: saveError } = await admin.from("lessons").update({ summary }).eq("video_id", parsed.data.videoId);
  if (!saveError) updateTag(lessonTag(parsed.data.videoId));
  return { ok: true, summary };
}

const VocabDaySchema = z.object({ day: z.number().int().min(1).max(60) });

// A day of the vocabulary path is learned and practised: its words are due again tomorrow.
export async function finishVocabDay(input: z.input<typeof VocabDaySchema>): Promise<ActionResult> {
  const parsed = VocabDaySchema.safeParse(input);
  const day = parsed.success ? getPathDay(parsed.data.day) : undefined;
  if (!day) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const dueAt = getDayStart(await getTimeZone(), await getLocalToday(), VOCAB_STEPS[0]).toISOString();
  const now = new Date().toISOString();
  const rows = day.words.map((word) => ({
    user_id: ctx.user.id,
    word: word.key,
    sentence: word.example,
    video_id: null,
    entry: {
      word: word.key,
      meanings: [{ partOfSpeech: "phrase", definition: word.meaning, example: word.example }],
      phrases: [],
      source: "free",
      ...(word.picture ? { image: word.picture } : {}),
    },
    interval_days: VOCAB_STEPS[0],
    reps: 1,
    due_at: dueAt,
    last_reviewed_at: now,
  }));
  // ignoreDuplicates keeps the review schedule of words the learner already saved.
  const { error: wordsError } = await ctx.supabase.from("saved_words").upsert(rows, { onConflict: "user_id,word", ignoreDuplicates: true });
  if (wordsError) return { ok: false, error: "failed" };
  const { error } = await ctx.supabase
    .from("course_progress")
    .upsert(["learn", "practise"].map((blockId) => ({ user_id: ctx.user.id, course_id: VOCAB_PATH_ID, day: day.day, block_id: blockId })), { ignoreDuplicates: true });
  if (error) return { ok: false, error: "failed" };

  await recordStudyDay(ctx);
  revalidatePath("/words");
  revalidatePath("/vocabulary");
  return { ok: true };
}

const VocabGradeSchema = z.object({ word: z.string().min(1).max(60), isRight: z.boolean() });

// An answer in the vocabulary path's review. The page refreshes when the review closes, not after every answer.
export async function gradeVocabWord(input: z.input<typeof VocabGradeSchema>): Promise<ActionResult> {
  const parsed = VocabGradeSchema.safeParse(input);
  if (!parsed.success || !getPathWord(parsed.data.word)) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const { word, isRight } = parsed.data;
  const { data, error: readError } = await ctx.supabase.from("saved_words").select("interval_days, reps, lapses").eq("word", word).maybeSingle();
  if (readError || !data) return { ok: false, error: "failed" };
  const row = data as { interval_days: number; reps: number; lapses: number };
  const intervalDays = getNextVocabStep(row.interval_days, isRight);
  const { error } = await ctx.supabase
    .from("saved_words")
    .update({
      interval_days: intervalDays,
      reps: isRight ? row.reps + 1 : 0,
      lapses: isRight ? row.lapses : row.lapses + 1,
      due_at: getDayStart(await getTimeZone(), await getLocalToday(), intervalDays).toISOString(),
      last_reviewed_at: new Date().toISOString(),
    })
    .eq("word", word);
  if (error) return { ok: false, error: "failed" };
  await recordStudyDay(ctx);
  return { ok: true };
}

const StudyTimeSchema = z.object({ seconds: z.number().int().min(1).max(300) });

// Called every minute or so while the learner is actively studying.
export async function addStudyTime(input: z.input<typeof StudyTimeSchema>): Promise<ActionResult> {
  const parsed = StudyTimeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { error } = await ctx.supabase.rpc("add_study_seconds", { p_day: await getLocalToday(), p_seconds: parsed.data.seconds });
  return error ? { ok: false, error: "failed" } : { ok: true };
}

const SettingsSchema = z.object({
  dailyGoalMinutes: z.union([5, 10, 15, 20, 30, 45, 60].map((m) => z.literal(m))).optional(),
  remindersEnabled: z.boolean().optional(),
  phraseEnabled: z.boolean().optional(),
  phraseTimes: z
    .array(z.int().min(0).max(1439))
    .min(1)
    .max(6)
    .refine((hours) => new Set(hours).size === hours.length)
    .optional(),
});

export async function updateSettings(input: z.input<typeof SettingsSchema>): Promise<ActionResult> {
  const parsed = SettingsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { dailyGoalMinutes, remindersEnabled, phraseEnabled, phraseTimes } = parsed.data;
  const { error } = await ctx.supabase.from("user_settings").upsert({
    user_id: ctx.user.id,
    ...(dailyGoalMinutes !== undefined && { daily_goal_minutes: dailyGoalMinutes }),
    ...(remindersEnabled !== undefined && { reminders_enabled: remindersEnabled }),
    ...(phraseEnabled !== undefined && { phrase_enabled: phraseEnabled }),
    ...(phraseTimes !== undefined && { phrase_times: phraseTimes.toSorted((a, b) => a - b) }),
    time_zone: await getTimeZone(),
    updated_at: new Date().toISOString(),
  });
  if (error) return { ok: false, error: "failed" };
  revalidatePath("/");
  revalidatePath("/account");
  return { ok: true };
}

const PinnedNavSchema = z.object({
  hrefs: z
    .array(z.enum(PINNABLE_HREFS))
    .max(MAX_PINS)
    .refine((hrefs) => new Set(hrefs).size === hrefs.length),
});

// The pages pinned to the top of the sidebar and to the phone tab bar.
export async function setPinnedNav(input: z.input<typeof PinnedNavSchema>): Promise<ActionResult> {
  const parsed = PinnedNavSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { error } = await ctx.supabase
    .from("user_settings")
    .upsert({ user_id: ctx.user.id, pinned_nav: parsed.data.hrefs, updated_at: new Date().toISOString() });
  return error ? { ok: false, error: "failed" } : { ok: true };
}

const ReadsDoneSchema = z.object({ ids: z.array(z.string().regex(/^read-\d{6}$/)).min(1).max(500) });

export async function markReadsDone(input: z.input<typeof ReadsDoneSchema>): Promise<ActionResult> {
  const parsed = ReadsDoneSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const rows = [...new Set(parsed.data.ids)].map((readId) => ({ user_id: ctx.user.id, read_id: readId }));
  const { error } = await ctx.supabase.from("reads_done").upsert(rows, { onConflict: "user_id,read_id", ignoreDuplicates: true });
  return error ? { ok: false, error: "failed" } : { ok: true };
}

const PushSubscriptionSchema = z.object({
  endpoint: z.url().max(1000).startsWith("https://"),
  keys: z.object({ p256dh: z.string().min(1).max(200), auth: z.string().min(1).max(100) }),
});

export async function savePushSubscription(input: z.input<typeof PushSubscriptionSchema>): Promise<ActionResult> {
  const parsed = PushSubscriptionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { endpoint, keys } = parsed.data;
  const { error } = await ctx.supabase
    .from("push_subscriptions")
    .upsert({ endpoint, user_id: ctx.user.id, p256dh: keys.p256dh, auth: keys.auth });
  return error ? { ok: false, error: "failed" } : { ok: true };
}

export async function deletePushSubscription(input: { endpoint: string }): Promise<ActionResult> {
  const parsed = z.object({ endpoint: z.string().max(1000) }).safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { error } = await ctx.supabase.from("push_subscriptions").delete().eq("endpoint", parsed.data.endpoint);
  return error ? { ok: false, error: "failed" } : { ok: true };
}

const CollectionSchema = z.object({ collection: z.enum(COLLECTION_IDS) });

// Remembers the chosen collection on this device (cookie) and, when signed in, on the account.
export async function selectCollection(input: z.input<typeof CollectionSchema>): Promise<ActionResult> {
  const parsed = CollectionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const { collection } = parsed.data;
  const cookieStore = await cookies();
  cookieStore.set(COLLECTION_COOKIE, collection, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });

  const ctx = await getUserContext();
  if (ctx) {
    await ctx.supabase.from("user_settings").upsert({
      user_id: ctx.user.id,
      collection_id: collection,
      time_zone: await getTimeZone(),
      updated_at: new Date().toISOString(),
    });
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

// Called just before the browser ends the session, so the sign-out shows in Admin -> Sign-ins.
export async function recordSignOut(): Promise<void> {
  const ctx = await getUserContext();
  if (!ctx) return;
  await recordSignInEvent({ event: "sign_out", userId: ctx.user.id, email: ctx.user.email, headers: await headers() });
}

const LessonKeySchema = z.string().regex(/^(watch|news|course|grammar|vocab|story|tech|song|read|general):[A-Za-z0-9_:.-]{1,70}$/);

export async function getLessonNote(input: { lessonKey: string }): Promise<{ ok: true; content: string } | { ok: false; error: "signed-out" | "invalid" | "failed" }> {
  const parsed = LessonKeySchema.safeParse(input.lessonKey);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  const { data, error } = await ctx.supabase.from("lesson_notes").select("content").eq("lesson_key", parsed.data).maybeSingle();
  if (error) return { ok: false, error: "failed" };
  return { ok: true, content: (data as { content: string } | null)?.content ?? "" };
}

const LessonNoteSchema = z.object({
  lessonKey: LessonKeySchema,
  title: z.string().trim().min(1).max(200),
  href: z.string().regex(/^\/[A-Za-z0-9_/?=&.:-]{0,199}$/),
  content: z.string().max(20000),
});

// Saves the learner's note on a lesson; an empty note is deleted.
export async function saveLessonNote(input: z.input<typeof LessonNoteSchema>): Promise<ActionResult> {
  const parsed = LessonNoteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const ctx = await getUserContext();
  if (!ctx) return { ok: false, error: "signed-out" };
  if (!(await isWriteAllowed(ctx.user.id))) return { ok: false, error: "rate-limited" };

  const { lessonKey, title, href, content } = parsed.data;
  const { error } = content.trim()
    ? await ctx.supabase
        .from("lesson_notes")
        .upsert({ user_id: ctx.user.id, lesson_key: lessonKey, title, href, content, updated_at: new Date().toISOString() })
    : await ctx.supabase.from("lesson_notes").delete().eq("lesson_key", lessonKey);
  if (error) return { ok: false, error: "failed" };
  revalidatePath("/notes");
  return { ok: true };
}
