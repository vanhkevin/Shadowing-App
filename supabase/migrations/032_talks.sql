-- Conversations with the AI, so one can be continued later and looked back at. line is the AI's line waiting for an
-- answer (or its goodbye); turns holds each earlier line with what the learner answered and the feedback on it.
-- Run once in Supabase Dashboard -> SQL Editor.

create table if not exists public.talks (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id uuid not null,
  scene text not null check (char_length(scene) between 1 and 60),
  line jsonb not null,
  turns jsonb not null check (jsonb_typeof(turns) = 'array' and octet_length(turns::text) <= 120000),
  answer_count smallint not null,
  mistake_count smallint not null,
  is_done boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create index if not exists talks_user_scene_idx on public.talks (user_id, scene, created_at desc);

alter table public.talks enable row level security;

drop policy if exists "talks_select_own" on public.talks;
drop policy if exists "talks_insert_own" on public.talks;
drop policy if exists "talks_update_own" on public.talks;
drop policy if exists "talks_delete_own" on public.talks;
create policy "talks_select_own" on public.talks for select to authenticated using (auth.uid() = user_id);
create policy "talks_insert_own" on public.talks for insert to authenticated with check (auth.uid() = user_id);
create policy "talks_update_own" on public.talks for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "talks_delete_own" on public.talks for delete to authenticated using (auth.uid() = user_id);
