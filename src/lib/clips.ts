import { PHRASES, PHRASE_THEMES, getPhraseAudioUrl, getPhraseSegments, type Phrase, type PhraseSegment } from "@/data/phrases";
import { getCatalog } from "./catalog";
import { shuffle } from "./day-test";
import { getStoredLesson } from "./lessons";
import { isHostedLesson } from "./media";

export interface Clip {
  kind: "clip";
  id: string;
  videoId: string;
  title: string;
  channel?: string;
  level: string;
  sentenceIndex: number;
  start: number;
  end: number;
  text: string;
  translation?: string;
}

// A self-made clip: a phrase said on its own and then in a short chat, over a photo of its theme.
export interface PhraseClip {
  kind: "phrase";
  id: string;
  phrase: Phrase;
  themeTitle: string;
  image: string;
  imageAlt: string;
  credit: string;
  audioUrl: string;
  segments: PhraseSegment[];
}

// A quick "which word did you hear?" card about a clip shown a few cards earlier.
export interface GapCard {
  kind: "gap";
  id: string;
  // The question above the sentence; "Which word did you hear?" when not set.
  prompt?: string;
  before: string;
  after: string;
  answer: string;
  options: string[];
}

export type FeedItem = Clip | GapCard | PhraseClip;

const VIDEOS_PER_FEED = 20;
const CLIPS_PER_VIDEO = 2;
const GAP_EVERY = 5;
const CLIP_LEVELS = new Set(["A2", "B1"]);
const COMMON_WORDS = new Set([
  "about",
  "after",
  "because",
  "before",
  "could",
  "every",
  "going",
  "really",
  "should",
  "their",
  "there",
  "these",
  "thing",
  "things",
  "think",
  "those",
  "would",
  "where",
  "which",
  "while",
]);

// Hosts open and close with talk about the video itself (welcome, subscribe, see you next time), which means
// nothing out of context: the first and last stretch of a lesson is skipped, and such lines anywhere else too.
const EDGE_SHARE = 0.1;
const HOST_TALK =
  /\b(subscribe|episode|channel|video|lesson|playlist|comments?|members?|patreon|italki|sponsor\w*|podcast|welcome|hello|hi everyone|bye|goodbye|see you|thanks? (you )?for (watching|listening)|let['’]s get started|let['’]s begin|today we|in this (video|lesson)|that['’]s it for|next time|bell)\b/i;

// Messy speech reads badly as a stand-alone line: speaker changes (">>", " - "), sound notes "(laughs)",
// trailing off "...", fillers, and false starts like "they're they're".
const MESSY_SPEECH = />>| - |[()]|\.\.\.|…|\b(uh|um|erm|er)\b|\b(\w+)\s+\2\b/i;

function isInBody(index: number, count: number): boolean {
  const edge = Math.max(2, Math.round(count * EDGE_SHARE));
  return index >= edge && index < count - edge;
}

// Clips stand alone, so only whole sentences (capital to full stop), a few seconds long, with no [Music] tags.
function isGoodClip(text: string, start: number, end: number): boolean {
  const words = text.split(/\s+/).length;
  const seconds = end - start;
  const isWholeSentence = /^["']?[A-Z]/.test(text) && /[.!?]["']?$/.test(text);
  return (
    seconds >= 2 &&
    seconds <= 12 &&
    words >= 5 &&
    words <= 20 &&
    isWholeSentence &&
    !text.includes("[") &&
    !HOST_TALK.test(text) &&
    !MESSY_SPEECH.test(text)
  );
}

function pickGapWord(text: string): string | null {
  const candidates = text
    .split(/\s+/)
    .map((token) => token.replace(/[^A-Za-z']/g, ""))
    .filter((word) => /^[a-z]/.test(word) && word.length >= 5 && !COMMON_WORDS.has(word.toLowerCase()) && !word.includes("'"));
  return candidates.sort((a, b) => b.length - a.length)[0] ?? null;
}

function buildGap(clip: Clip, pool: string[], seed: number): GapCard | null {
  const answer = pickGapWord(clip.text);
  if (!answer) return null;
  const at = clip.text.indexOf(answer);
  const distractors = shuffle(
    // A word that is elsewhere in the sentence would be a second right answer.
    pool.filter((word) => !clip.text.toLowerCase().includes(word) && Math.abs(word.length - answer.length) <= 3),
    seed,
  ).slice(0, 2);
  if (distractors.length < 2) return null;
  return {
    kind: "gap",
    id: `gap-${clip.id}`,
    before: clip.text.slice(0, at),
    after: clip.text.slice(at + answer.length),
    answer,
    options: shuffle([answer, ...distractors], seed + 1),
  };
}

// A random mix of single sentences from stored A2–B1 lessons, with a gap card after every few clips.
// Uses transcripts only, so a feed costs no Workers AI.
export async function getClipFeed(seed = Math.floor(Math.random() * 100000)): Promise<FeedItem[]> {
  const catalog = await getCatalog();
  const videos = shuffle(
    catalog.filter((v) => CLIP_LEVELS.has(v.level) && v.hasTranscript !== false && !v.category && !isHostedLesson(v.videoId)),
    seed,
  ).slice(0, VIDEOS_PER_FEED);
  const lessons = await Promise.all(videos.map((v) => getStoredLesson(v.videoId)));

  const clips: Clip[] = [];
  lessons.forEach((lesson, i) => {
    if (!lesson) return;
    const video = videos[i];
    const picks = shuffle(
      lesson.sentences
        .map((s, index) => ({ ...s, index }))
        .filter((s) => isInBody(s.index, lesson.sentences.length) && isGoodClip(s.text, s.start, s.end)),
      seed + i,
    ).slice(0, CLIPS_PER_VIDEO);
    for (const s of picks) {
      clips.push({
        kind: "clip",
        id: `${lesson.videoId}-${s.index}`,
        videoId: lesson.videoId,
        title: video.title,
        channel: video.channel,
        level: video.level,
        sentenceIndex: s.index,
        start: s.start,
        end: s.end,
        text: s.text,
        translation: s.translation,
      });
    }
  });

  const ordered = shuffle(clips, seed + 99);
  const pool = [
    ...new Set(
      ordered.flatMap((c) =>
        c.text
          .split(/\s+/)
          .map((t) => t.replace(/[^A-Za-z]/g, "").toLowerCase())
          .filter((w) => w.length >= 4),
      ),
    ),
  ];
  const feed: FeedItem[] = [];
  ordered.forEach((clip, i) => {
    feed.push(clip);
    if ((i + 1) % GAP_EVERY !== 0) return;
    // Asks about a clip from the middle of the last few, not the one just heard.
    const gap = buildGap(ordered[i - 2], pool, seed + i);
    if (gap) feed.push(gap);
  });
  return feed;
}

const PHRASES_PER_FEED = 30;

// Which phrase fits the gap in a chat line heard a few cards earlier; the other choices are phrases from the feed.
function buildPhraseGap(clip: PhraseClip, others: PhraseClip[], seed: number): GapCard | null {
  const target = clip.phrase.phrase.toLowerCase();
  const line = clip.phrase.lines.find((l) => l.text.toLowerCase().includes(target));
  if (!line) return null;
  const at = line.text.toLowerCase().indexOf(target);
  const answer = line.text.slice(at, at + target.length);
  const distractors = shuffle(
    others.filter((o) => o.id !== clip.id && o.phrase.theme !== clip.phrase.theme),
    seed,
  )
    .slice(0, 2)
    .map((o) => o.phrase.phrase);
  if (distractors.length < 2) return null;
  return {
    kind: "gap",
    id: `gap-${clip.id}`,
    prompt: "Which phrase fits?",
    before: line.text.slice(0, at),
    after: line.text.slice(at + target.length),
    answer,
    options: shuffle([answer, ...distractors], seed + 1),
  };
}

// A random mix of the phrase clips, with a "which phrase fits?" card after every few. Static data: no AI, no database.
export function getPhraseFeed(seed = Math.floor(Math.random() * 100000)): FeedItem[] {
  const clips: PhraseClip[] = shuffle(
    PHRASES.filter((phrase) => getPhraseSegments(phrase.id).length > 0),
    seed,
  )
    .slice(0, PHRASES_PER_FEED)
    .map((phrase) => {
      const theme = PHRASE_THEMES.find((t) => t.id === phrase.theme) ?? PHRASE_THEMES[0];
      return {
        kind: "phrase",
        id: phrase.id,
        phrase,
        themeTitle: theme.title,
        image: theme.image,
        imageAlt: theme.imageAlt,
        credit: theme.credit,
        audioUrl: getPhraseAudioUrl(phrase.id),
        segments: getPhraseSegments(phrase.id),
      };
    });
  const feed: FeedItem[] = [];
  clips.forEach((clip, i) => {
    feed.push(clip);
    if ((i + 1) % GAP_EVERY !== 0) return;
    const gap = buildPhraseGap(clips[i - 2], clips, seed + i);
    if (gap) feed.push(gap);
  });
  return feed;
}
