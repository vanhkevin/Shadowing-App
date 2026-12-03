-- Phrase reminders at an exact hour and minute, sent by Supabase every minute instead of GitHub Actions every hour.

-- 1. Times as minutes after local midnight (9:30 = 570). The hours picked so far are kept.
alter table public.user_settings
  add column if not exists phrase_times smallint[] not null default '{540}'
    check (cardinality(phrase_times) between 1 and 6 and 0 <= all (phrase_times) and 1439 >= all (phrase_times));

update public.user_settings
set phrase_times = (select array_agg(hour * 60 order by hour) from unnest(phrase_hours) as hour)
where phrase_hours is distinct from '{9}';

-- 2. Every minute, ask the app to send the phrases that are due (src/app/api/cron/phrases).
-- The key is read from Vault, under the name cron_secret; it is stored there separately, never in a migration.
create extension if not exists pg_cron;
create extension if not exists pg_net;

select cron.schedule(
  'phrase-reminders',
  '* * * * *',
  $$
  select net.http_get(
    url := 'https://shadowing-app-liard.vercel.app/api/cron/phrases',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'cron_secret')
    ),
    timeout_milliseconds := 30000
  );
  $$
);

-- A run is logged every minute; keep one day of logs.
select cron.schedule(
  'phrase-reminders-log-cleanup',
  '17 3 * * *',
  $$ delete from cron.job_run_details where end_time < now() - interval '1 day' $$
);
