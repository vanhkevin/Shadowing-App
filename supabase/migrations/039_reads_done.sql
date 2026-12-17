-- Daily reads a learner has finished, so Today's read and the "X of 30 read" count follow them to other devices.
-- One row per read; marking it again does nothing.
-- Run once in Supabase Dashboard -> SQL Editor.
create table if not exists public.reads_done (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  read_id text not null check (read_id ~ '^read-[0-9]{6}$'),
  done_at timestamptz not null default now(),
  primary key (user_id, read_id)
);

alter table public.reads_done enable row level security;

create policy "reads_done_select_own" on public.reads_done for select to authenticated using (auth.uid() = user_id);
create policy "reads_done_insert_own" on public.reads_done for insert to authenticated with check (auth.uid() = user_id);
create policy "reads_done_delete_own" on public.reads_done for delete to authenticated using (auth.uid() = user_id);
