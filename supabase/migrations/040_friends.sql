-- Friends (the sitcom): natural speed, B1. The most popular single scenes of 1-10 minutes on the show's
-- official YouTube channel, without compilations, music videos and Shorts. Run once in Supabase Dashboard ->
-- SQL Editor, then npm run seed:lessons stores their transcripts.

insert into public.collections (id, name, sort_order) values
  ('friends', 'Friends', 8)
on conflict (id) do nothing;

insert into public.videos (video_id, title, level, topic, duration, channel, collection_id, sort_order) values
  ('eZ5zJvP9Ycg', 'Spin the Bottle', 'B1', 'Free Time', '2:48', 'Friends', 'friends', 1801),
  ('pMuVm1Y669U', 'What Does the Switch Do?', 'B1', 'Home & Routine', '3:39', 'Friends', 'friends', 1802),
  ('TIK01MpwWGg', 'Ross Gets His Teeth Whitened', 'B1', 'Health', '4:53', 'Friends', 'friends', 1803),
  ('ZFXGxlqd9B0', 'Ross Can''t Remember All 50 States', 'B1', 'Free Time', '4:05', 'Friends', 'friends', 1804),
  ('P7TnA_8379E', 'Ross Is "Fine" When He Finds Out About Rachel & Joey', 'B1', 'Dating & Love', '3:36', 'Friends', 'friends', 1805),
  ('7h-8Dd4CRTY', 'Ross Wears Rachel''s New Shirt', 'B1', 'Shopping & Services', '4:48', 'Friends', 'friends', 1806),
  ('hJTg6HqJZkM', '"You Said She Was Bald!"', 'B1', 'Dating & Love', '4:32', 'Friends', 'friends', 1807),
  ('UPW3iSLPrPg', 'Unagi', 'B1', 'Free Time', '5:00', 'Friends', 'friends', 1808),
  ('LnyKGilEzys', 'Ross Breaks Into Mona''s Apartment to Get His Pink Shirt', 'B1', 'Dating & Love', '2:07', 'Friends', 'friends', 1809),
  ('JLaQXxbsmMY', 'Rachel Refuses To Take Eye Drops', 'B1', 'Health', '3:48', 'Friends', 'friends', 1810),
  ('9dmeWE-qfMo', 'Monica''s Secret Closet', 'B1', 'Home & Routine', '4:07', 'Friends', 'friends', 1811),
  ('u2QM-Y5VuW0', 'The Secret Nap Partners', 'B1', 'Family & Friends', '3:41', 'Friends', 'friends', 1812),
  ('fWs2dWcNGu0', 'The Cheesecake Bandits', 'B1', 'Food & Drink', '5:10', 'Friends', 'friends', 1813),
  ('hc1C0I6x3lI', 'Ross Gets a Spray Tan', 'B1', 'Shopping & Services', '4:44', 'Friends', 'friends', 1814),
  ('ZldM7TMS02g', 'Joey Accidentally Kisses Phoebe', 'B1', 'Family & Friends', '2:25', 'Friends', 'friends', 1815),
  ('93N7PRkXmac', 'Ross Finds Out About Chandler & Monica', 'B1', 'Family & Friends', '3:10', 'Friends', 'friends', 1816),
  ('KtEgQxNFHJ4', 'Ross Gets Too Comfortable in the Library', 'B1', 'Work & School', '4:01', 'Friends', 'friends', 1817),
  ('C18yBBjnGr8', 'Chandler Accidentally Agrees To Move to Oklahoma', 'B1', 'Work & School', '4:34', 'Friends', 'friends', 1818),
  ('ZcOqEKdipeA', 'Ross Is Allergic to Kiwi', 'B1', 'Health', '4:44', 'Friends', 'friends', 1819),
  ('lkbr5qnYSUU', 'When Half the Friends Can''t Afford Dinner', 'B1', 'Food & Drink', '5:10', 'Friends', 'friends', 1820),
  ('NdSrtHJUXbs', 'Chandler & Ross Load Up on Hotel Amenities', 'B1', 'Travel', '4:49', 'Friends', 'friends', 1821),
  ('H_VWSVkTNEw', 'Who''s the Father of Rachel''s Baby?', 'B1', 'Family & Friends', '3:37', 'Friends', 'friends', 1822),
  ('RzsFmxx4rVM', 'Never Speak of the Jellyfish Incident', 'B1', 'Travel', '4:46', 'Friends', 'friends', 1823),
  ('VK3uw8ntINU', 'Planning a Wedding with Monica Geller', 'B1', 'Dating & Love', '3:07', 'Friends', 'friends', 1824),
  ('Y8K2TsyFj7Q', 'Ross Loves Divorce', 'B1', 'Dating & Love', '2:22', 'Friends', 'friends', 1825),
  ('QXG6NvBRcrI', 'Ross Can''t Get His Leather Pants Back On', 'B1', 'Dating & Love', '5:07', 'Friends', 'friends', 1826),
  ('v3ctF5rrWbs', 'Chandler & Monica Work Out Together', 'B1', 'Health', '2:42', 'Friends', 'friends', 1827),
  ('mzbWQ9BPcdg', 'The Baby Is Late', 'B1', 'Health', '1:32', 'Friends', 'friends', 1828),
  ('cyNq6Ic3EVQ', 'The WORST Thing Joey Ever Did', 'B1', 'Family & Friends', '2:39', 'Friends', 'friends', 1829),
  ('tGlX74DANF0', 'Joey Finds Out About Chandler & Monica', 'B1', 'Family & Friends', '4:15', 'Friends', 'friends', 1830),
  ('R0upazEwINc', 'When Monica & Joey First Met', 'B1', 'Family & Friends', '2:47', 'Friends', 'friends', 1831),
  ('rcS22nPxNCE', 'Monica''s New Hair Style', 'B1', 'Shopping & Services', '3:25', 'Friends', 'friends', 1832),
  ('iU90e53blS4', 'Baby Proofing or Joey Proofing?', 'B1', 'Home & Routine', '2:22', 'Friends', 'friends', 1833),
  ('KGtnNI2_aBs', 'Did You Go with Her to Bloomingdales?', 'B1', 'Dating & Love', '4:18', 'Friends', 'friends', 1834),
  ('zqLQm1rSmwg', 'Joey''s Lipstick Commercial', 'B1', 'Work & School', '2:37', 'Friends', 'friends', 1835),
  ('JWCXLVZblS8', 'Rachel Takes Chandler''s Cigarettes Away', 'B1', 'Health', '1:20', 'Friends', 'friends', 1836),
  ('UfdFfETBs3w', 'My Apothecary Table!', 'B1', 'Shopping & Services', '2:59', 'Friends', 'friends', 1837),
  ('6NQEQUcJF44', '"He Called to Ask Out Monica!"', 'B1', 'Dating & Love', '2:34', 'Friends', 'friends', 1838),
  ('u876y5CLpsw', 'Rachel Finds Out That Ross Is in Love with Her', 'B1', 'Dating & Love', '2:38', 'Friends', 'friends', 1839),
  ('NKsCkliwm9U', 'Ross & Rachel''s Fake Wedding', 'B1', 'Dating & Love', '4:17', 'Friends', 'friends', 1840)
on conflict (video_id) do nothing;
