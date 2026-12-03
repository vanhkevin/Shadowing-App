import webpush, { WebPushError } from "web-push";
import { VOCAB_TOPICS } from "@/data/vocabulary";
import { createAdminClient } from "@/lib/supabase/admin";

interface SettingsRow {
  user_id: string;
  time_zone: string;
  phrase_hours: number[];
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

// A run soon after another (a retried or late hourly run) sends nothing twice.
const MIN_GAP_MS = 50 * 60 * 1000;

function getLocalHour(timeZone: string, date: Date): number | null {
  try {
    const hour = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).formatToParts(date).find((part) => part.type === "hour");
    return hour ? Number(hour.value) : null;
  } catch {
    return null;
  }
}

const pickPhrase = () => PHRASES[Math.floor(Math.random() * PHRASES.length)];

// Called every hour by .github/workflows/phrase-reminders.yml. Sends a phrase to learners whose picked hour it is.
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
    .select("user_id, time_zone, phrase_hours, phrase_sent_at")
    .eq("phrase_enabled", true)
    .limit(5000);
  if (error) return Response.json({ error: "failed" }, { status: 500 });
  const now = new Date();
  const dueUsers = ((data ?? []) as SettingsRow[])
    .filter((row) => {
      const hour = getLocalHour(row.time_zone, now);
      const isRecent = row.phrase_sent_at !== null && now.getTime() - new Date(row.phrase_sent_at).getTime() < MIN_GAP_MS;
      return hour !== null && row.phrase_hours.includes(hour) && !isRecent;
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
      const payload = JSON.stringify({
        title: phrase.phrase,
        body: `${phrase.meaning}\n"${phrase.example}"`,
        url: `/words/${phrase.slug}`,
        tag: "phrase-reminder",
      });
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
