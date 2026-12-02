-- Quick-question sessions on the Speaking page, so one can be continued later and looked back at. state is where the
-- session stands (its questions, the place in them, answered and stuck); entries holds each question with what the
-- learner answered and the feedback on it.
-- Run once in Supabase Dashboard -> SQL Editor.

create table if not exists public.quick_sessions (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id uuid not null,
  topic text not null check (char_length(topic) between 1 and 60),
  state jsonb not null,
  entries jsonb not null check (jsonb_typeof(entries) = 'array' and octet_length(entries::text) <= 150000),
  answer_count smallint not null,
  stuck_count smallint not null,
  is_done boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create index if not exists quick_sessions_user_topic_idx on public.quick_sessions (user_id, topic, created_at desc);

alter table public.quick_sessions enable row level security;

drop policy if exists "quick_sessions_select_own" on public.quick_sessions;
drop policy if exists "quick_sessions_insert_own" on public.quick_sessions;
drop policy if exists "quick_sessions_update_own" on public.quick_sessions;
drop policy if exists "quick_sessions_delete_own" on public.quick_sessions;
create policy "quick_sessions_select_own" on public.quick_sessions for select to authenticated using (auth.uid() = user_id);
create policy "quick_sessions_insert_own" on public.quick_sessions for insert to authenticated with check (auth.uid() = user_id);
create policy "quick_sessions_update_own" on public.quick_sessions for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "quick_sessions_delete_own" on public.quick_sessions for delete to authenticated using (auth.uid() = user_id);
