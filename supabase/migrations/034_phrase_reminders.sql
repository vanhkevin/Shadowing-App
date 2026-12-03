-- Phrase reminders: a random phrase as a push notification at the hours the learner picks (their time zone).
-- Sent by /api/cron/phrases, which a GitHub Actions workflow calls every hour.

alter table public.user_settings
  add column if not exists phrase_enabled boolean not null default false,
  add column if not exists phrase_hours smallint[] not null default '{9}'
    check (cardinality(phrase_hours) between 1 and 6 and 0 <= all (phrase_hours) and 23 >= all (phrase_hours)),
  -- When the last phrase went out, so a second run in the same hour sends nothing.
  add column if not exists phrase_sent_at timestamptz;
