import { z } from "zod";
import { getQuickTopic } from "@/data/quick-answers";
import type { QuickSessionSummary, SavedQuickSession } from "@/lib/quick-history";
import { WRITES_PER_MINUTE, checkRateLimits } from "@/lib/rate-limit";
import { FeedbackSchema } from "@/lib/speaking-coach";
import { MAX_SAID_LENGTH } from "@/lib/talk";
import { getUserContext } from "@/lib/user-data";
import { getSentenceStress } from "@/lib/word-stress";

const MAX_BODY_LENGTH = 120_000;
const LIST_LENGTH = 20;
// A session's questions, with the stuck ones asked again.
const MAX_QUEUE = 30;

const Index = z.number().int().min(0).max(200);
const Feedback = FeedbackSchema.extend({ sayUrl: z.string().startsWith("/api/speak/say?").max(3000).nullable() });
const Entry = z.object({
  index: Index,
  question: z.string().min(1).max(300),
  said: z.string().max(MAX_SAID_LENGTH),
  isTyped: z.boolean(),
  isStuck: z.boolean(),
  feedback: Feedback.nullable(),
});
const State = z.object({ queue: z.array(Index).min(1).max(MAX_QUEUE), position: z.number().int().min(0).max(MAX_QUEUE), answered: z.number().int().min(0).max(MAX_QUEUE), stuck: z.array(Index).max(MAX_QUEUE) });
const SessionSchema = z.object({ id: z.uuid(), topic: z.string().max(60), state: State, entries: z.array(Entry).max(MAX_QUEUE), isDone: z.boolean() });

const badRequest = () => Response.json({ error: "Bad request" }, { status: 400 });
const signedOut = () => Response.json({ error: "Sign in to keep your sessions." }, { status: 401 });
// Also when migration 033 hasn't run: sessions work, they just aren't kept.
const unavailable = () => Response.json({ error: "Couldn't reach your sessions." }, { status: 503 });

interface SummaryRow {
  id: string;
  answer_count: number;
  stuck_count: number;
  is_done: boolean;
  created_at: string;
}

// The learner's quick-question sessions on a topic (?topic=), or one of them in full (?id=).
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return signedOut();

  const topic = params.get("topic");
  if (topic !== null) {
    const { data, error } = await ctx.supabase
      .from("quick_sessions")
      .select("id, answer_count, stuck_count, is_done, created_at")
      .eq("topic", topic)
      .order("created_at", { ascending: false })
      .limit(LIST_LENGTH);
    if (error) return unavailable();
    const sessions = ((data ?? []) as SummaryRow[]).map(
      (row): QuickSessionSummary => ({ id: row.id, answered: row.answer_count, stuck: row.stuck_count, isDone: row.is_done, createdAt: row.created_at }),
    );
    return Response.json({ sessions });
  }

  const id = z.uuid().safeParse(params.get("id"));
  if (!id.success) return badRequest();
  const { data, error } = await ctx.supabase.from("quick_sessions").select("id, topic, state, entries, is_done").eq("id", id.data).maybeSingle();
  if (error) return unavailable();
  const row = data as { id: string; topic: string; state: unknown; entries: unknown; is_done: boolean } | null;
  const parsed = row ? SessionSchema.safeParse({ id: row.id, topic: row.topic, state: row.state, entries: row.entries, isDone: row.is_done }) : null;
  if (!parsed?.success) return Response.json({ error: "That session isn't there any more." }, { status: 404 });

  const { state, entries, isDone } = parsed.data;
  const questions = getQuickTopic(parsed.data.topic)?.questions ?? [];
  const session: SavedQuickSession = {
    id: id.data,
    ...state,
    entries: entries.map((entry) => ({ ...entry, feedback: entry.feedback && { ...entry.feedback, stress: getSentenceStress(entry.feedback.corrected) } })),
    isDone,
    // Not when the topic's questions have changed since.
    canContinue:
      !isDone &&
      state.position < state.queue.length &&
      [...state.queue, ...state.stuck].every((i) => i < questions.length) &&
      entries.every((entry) => questions[entry.index]?.question === entry.question),
  };
  return Response.json({ session });
}

// Keeps a session as it is now, in place of how it was.
export async function POST(request: Request) {
  const text = await request.text().catch(() => "");
  if (text.length > MAX_BODY_LENGTH) return badRequest();
  let body: unknown = null;
  try {
    body = JSON.parse(text);
  } catch {
    return badRequest();
  }
  const parsed = SessionSchema.safeParse(body);
  if (!parsed.success || !getQuickTopic(parsed.data.topic)) return badRequest();

  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return signedOut();
  if (!(await checkRateLimits(`user:${ctx.user.id}`, [WRITES_PER_MINUTE]))) {
    return Response.json({ error: "Too many changes. Please wait a minute." }, { status: 429, headers: { "Retry-After": "60" } });
  }

  const { id, topic, state, entries, isDone } = parsed.data;
  const { error } = await ctx.supabase.from("quick_sessions").upsert(
    { user_id: ctx.user.id, id, topic, state, entries, answer_count: state.answered, stuck_count: state.stuck.length, is_done: isDone },
    { onConflict: "user_id,id" },
  );
  return error ? unavailable() : Response.json({ ok: true });
}

// Removes one of the learner's quick sessions for good.
export async function DELETE(request: Request) {
  const id = z.uuid().safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return badRequest();
  const ctx = await getUserContext().catch(() => null);
  if (!ctx) return signedOut();
  if (!(await checkRateLimits(`user:${ctx.user.id}`, [WRITES_PER_MINUTE]))) {
    return Response.json({ error: "Too many changes. Please wait a minute." }, { status: 429, headers: { "Retry-After": "60" } });
  }
  const { error } = await ctx.supabase.from("quick_sessions").delete().eq("user_id", ctx.user.id).eq("id", id.data);
  return error ? unavailable() : Response.json({ ok: true });
}
