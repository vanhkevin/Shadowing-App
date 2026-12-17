// Daily read: one deeper article a day, written for this app in A2–B1 English, mostly about philosophy, AI,
// programming and IT. Read in the browser's own voice; notes, saved words and favorites use the article's id.
import { READS_1 } from "./reads-1";
import { READS_2 } from "./reads-2";
import { READS_3 } from "./reads-3";
import type { DailyRead } from "./types";

export * from "./types";

export const READS: DailyRead[] = [...READS_1, ...READS_2, ...READS_3];

export function getRead(id: string): DailyRead | undefined {
  return READS.find((read) => read.id === id);
}

export function getReadHref(id: string): string {
  return `/read/${id}`;
}

// About 130 words a minute: a learner reading carefully, looking some words up.
export function getReadMinutes(read: DailyRead): number {
  const words = read.blocks.reduce((total, block) => total + block.text.split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 130));
}

export interface ReadListItem {
  id: string;
  day: number;
  title: string;
  topic: DailyRead["topic"];
  summary: string;
  minutes: number;
}

export function toReadListItem(read: DailyRead): ReadListItem {
  return { id: read.id, day: READS.indexOf(read) + 1, title: read.title, topic: read.topic, summary: read.summary, minutes: getReadMinutes(read) };
}
