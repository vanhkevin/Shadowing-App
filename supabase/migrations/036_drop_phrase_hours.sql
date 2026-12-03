-- Phrase reminder times are kept as minutes (phrase_times, 035); the hour-only column is no longer read.

alter table public.user_settings drop column if exists phrase_hours;
