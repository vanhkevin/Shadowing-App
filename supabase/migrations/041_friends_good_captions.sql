-- Friends: only clips whose auto captions have punctuation make usable lessons. Hide the rest of the
-- collection until their captions have been checked, and drop the lessons that came out as one long
-- unpunctuated line. Clips that pass later are published again by a later migration.
update public.videos
set is_published = false
where collection_id = 'friends'
  and video_id not in ('eZ5zJvP9Ycg', 'pMuVm1Y669U', 'UPW3iSLPrPg', 'JLaQXxbsmMY');

delete from public.lessons
where video_id in ('TIK01MpwWGg', 'ZFXGxlqd9B0', 'P7TnA_8379E', '7h-8Dd4CRTY', 'hJTg6HqJZkM', 'LnyKGilEzys', '9dmeWE-qfMo');
