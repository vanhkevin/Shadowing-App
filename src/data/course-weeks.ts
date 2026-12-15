// The course has no last day: after the hand-picked first videos, it takes the rest of the collection's videos
// with transcripts, from the course's own level up, then the easier ones, two on the same topic in a row.
import { LEVELS, type CuratedVideo, type Level } from "./curated";

// The course used to run in weeks of five video days (plus a review day and a free day), with each week's
// progress stored under its own id. Old progress is read with this.
export const OLD_STUDY_DAYS_PER_WEEK = 5;

// Pairs of videos on the same topic, in course order. The first of each pair was the main video of an old week day.
export function pairLaterVideos(videos: CuratedVideo[], usedIds: ReadonlySet<string>, startLevel: Level): [CuratedVideo, CuratedVideo | undefined][] {
  // A2 course: A2, then B1, then A1 last; B1 course: B1, A2, A1.
  const start = LEVELS.indexOf(startLevel);
  const levelRank = (video: CuratedVideo) => {
    const index = LEVELS.indexOf(video.level);
    return index >= start ? index - start : LEVELS.length + start - index;
  };
  // Catalog order breaks ties, so new videos go to the end of their level.
  const pool = videos
    .map((video, order) => ({ video, order }))
    .filter(({ video }) => video.hasTranscript !== false && !video.category && !usedIds.has(video.videoId))
    .sort((a, b) => levelRank(a.video) - levelRank(b.video) || a.order - b.order)
    .map(({ video }) => video);

  const pairs: [CuratedVideo, CuratedVideo | undefined][] = [];
  const taken = new Set<string>();
  for (const main of pool) {
    if (taken.has(main.videoId)) continue;
    taken.add(main.videoId);
    const second =
      pool.find((v) => !taken.has(v.videoId) && v.topic === main.topic && v.level === main.level) ??
      pool.find((v) => !taken.has(v.videoId) && v.topic === main.topic);
    if (second) taken.add(second.videoId);
    pairs.push([main, second]);
  }
  return pairs;
}

// Collections with fewer videos than this (or none with transcripts) borrow the course's main collection.
export const MIN_LATER_WEEK_VIDEOS = 2 * OLD_STUDY_DAYS_PER_WEEK;
