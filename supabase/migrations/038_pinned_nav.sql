-- Pages a learner pinned to the top of the sidebar and to the phone tab bar, in pin order, so they follow
-- them to other devices. Up to 4: the tab bar has four tabs beside More.
-- Run once in Supabase Dashboard -> SQL Editor.
alter table public.user_settings
  add column if not exists pinned_nav text[] not null default '{}' check (cardinality(pinned_nav) <= 4);
