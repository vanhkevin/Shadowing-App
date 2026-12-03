import webpush, { WebPushError } from "web-push";
import { VOCAB_TOPICS } from "@/data/vocabulary";
import { createAdminClient } from "@/lib/supabase/admin";

interface SettingsRow {
  user_id: string;
  time_zone: string;
  // Minutes after local midnight.
  phrase_times: number[];
  phrase_sent_at: string | null;
}

interface SubscriptionRow {
  endpoint: string;
  user_id: string;
  p256dh: string;
  auth: string;
}

// Every phrase in the vocabulary topics; one is picked at random, so a phrase comes back now and then.
const PHRASES = VOCAB_TOPICS.flatMap((topic) => topic.phrases.map((phrase) => ({ ...phrase, slug: topic.slug })));

const MINUTE_MS = 60 * 1000;
const DAY_MINUTES = 24 * 60;
// A time is still sent this many minutes late, when a run was missed.
const LATE_MINUTES = 10;

function getLocalMinutes(timeZone: string, date: Date): number | null {
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(date);
    const read = (type: "hour" | "minute") => Number(parts.find((part) => part.type === type)?.value);
    const minutes = read("hour") * 60 + read("minute");
    return Number.isInteger(minutes) ? minutes : null;
  } catch {
    return null;
  }
}

// The moment the latest of the learner's times came round, if that was in the last few minutes.
function getDueMoment(times: number[], localMinutes: number, now: Date): Date | null {
  const minutesAgo = Math.min(...times.map((time) => (localMinutes - time + DAY_MINUTES) % DAY_MINUTES));
  if (minutesAgo >= LATE_MINUTES) return null;
  const minuteStart = Math.floor(now.getTime() / MINUTE_MS) * MINUTE_MS;
  return new Date(minuteStart - minutesAgo * MINUTE_MS);
}

// What the notification shows, most useful first (a folded notification shows only the first lines): what it
// means, the example to copy, then when you would say or hear it. A tap opens the phrase's card in the topic.
function getPhraseNotice(phrase: (typeof PHRASES)[number]) {
  const lines = [`Means: ${phrase.meaning}`, `${phrase.role === "hear" ? "You'll hear" : "Say"}: "${phrase.example}"`];
  if (phrase.situation) lines.push(`When: ${phrase.situation}`);
  return {
    title: phrase.phrase,
    body: lines.join("\n"),
    url: `/words/${phrase.slug}?step=learn&phrase=${encodeURIComponent(phrase.phrase)}`,
  };
}

const pickPhrase = () => PHRASES[Math.floor(Math.random() * PHRASES.length)];

// Called every minute by Supabase pg_cron (supabase/migrations/035_phrase_times.sql). Sends a phrase to learners
// whose picked time has come, once per time.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;
  const admin = createAdminClient();
  if (!publicKey || !privateKey || !subject || !admin) {
    return Response.json({ error: "not-configured" }, { status: 500 });
  }
  webpush.setVapidDetails(subject, publicKey, privateKey);

  const { data, error } = await admin
    .from("user_settings")
    .select("user_id, time_zone, phrase_times, phrase_sent_at")
    .eq("phrase_enabled", true)
    .limit(5000);
  if (error) return Response.json({ error: "failed" }, { status: 500 });
  const now = new Date();
  const dueUsers = ((data ?? []) as SettingsRow[])
    .filter((row) => {
      const localMinutes = getLocalMinutes(row.time_zone, now);
      const dueMoment = localMinutes === null ? null : getDueMoment(row.phrase_times, localMinutes, now);
      // Sent already since that time came round.
      const isSent = dueMoment !== null && row.phrase_sent_at !== null && new Date(row.phrase_sent_at) >= dueMoment;
      return dueMoment !== null && !isSent;
    })
    .map((row) => row.user_id);
  if (dueUsers.length === 0) return Response.json({ sent: 0 });

  const { data: subData } = await admin.from("push_subscriptions").select("endpoint, user_id, p256dh, auth").in("user_id", dueUsers);
  // The same phrase on all of a learner's devices.
  const phraseByUser = new Map(dueUsers.map((userId) => [userId, pickPhrase()]));

  let sent = 0;
  const expired: string[] = [];
  await Promise.all(
    ((subData ?? []) as SubscriptionRow[]).map(async (sub) => {
      const phrase = phraseByUser.get(sub.user_id);
      if (!phrase) return;
      const payload = JSON.stringify({ ...getPhraseNotice(phrase), tag: "phrase-reminder" });
      try {
        await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload, { TTL: 3600 });
        sent++;
      } catch (err) {
        if (err instanceof WebPushError && (err.statusCode === 404 || err.statusCode === 410)) expired.push(sub.endpoint);
        else console.error("Phrase push failed", err);
      }
    }),
  );
  await Promise.all([
    admin.from("user_settings").update({ phrase_sent_at: now.toISOString() }).in("user_id", dueUsers),
    expired.length > 0 ? admin.from("push_subscriptions").delete().in("endpoint", expired) : null,
  ]);
  return Response.json({ sent, expired: expired.length });
}
