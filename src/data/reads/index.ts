// Daily read: one deeper article a day, written for this app in A2–B1 English, mostly about philosophy, AI,
// programming and IT. Narrated with Kokoro like the daily stories: a new or changed read needs scripts/story-audio run,
// or the browser's own voice reads it. Audio, notes, saved words and favorites use the article's id.
import { READS_1 } from "./reads-1";
import { READS_2 } from "./reads-2";
import { READS_3 } from "./reads-3";
import { READS_4 } from "./reads-4";
import { READS_5 } from "./reads-5";
import { READS_6 } from "./reads-6";
import { READ_IMAGES, type ReadImage } from "./images";
import type { DailyRead } from "./types";

export * from "./types";
export type { ReadImage } from "./images";

export const READS: DailyRead[] = [...READS_1, ...READS_2, ...READS_3, ...READS_4, ...READS_5, ...READS_6];

export function getRead(id: string): DailyRead | undefined {
  return READS.find((read) => read.id === id);
}

export function getReadHref(id: string): string {
  return `/read/${id}`;
}

// About 130 words a minute: a learner reading carefully, looking some words up.
export function getReadMinutes(read: DailyRead): number {
  const words = read.blocks.reduce((total, block) => (block.type === "img" ? total : total + block.text.split(/\s+/).length), 0);
  return Math.max(1, Math.round(words / 130));
}

export function getReadImage(id: string): ReadImage {
  return READ_IMAGES[id];
}

// What is narrated for a read with Kokoro (scripts/story-audio): the headings and paragraphs, not the photo's caption.
export function getReadNarration(read: DailyRead): string[] {
  return read.blocks.filter((block) => block.type !== "img").map((block) => block.text);
}

// The photo placed inside the text, where the read has an "img" block.
export function getReadInlineImage(id: string): ReadImage | undefined {
  return READ_IMAGES[`${id}-2`];
}

export interface ReadListItem {
  id: string;
  day: number;
  title: string;
  topic: DailyRead["topic"];
  summary: string;
  minutes: number;
  image: ReadImage;
}

export function toReadListItem(read: DailyRead): ReadListItem {
  return {
    id: read.id,
    day: READS.indexOf(read) + 1,
    title: read.title,
    topic: read.topic,
    summary: read.summary,
    minutes: getReadMinutes(read),
    image: getReadImage(read.id),
  };
}
