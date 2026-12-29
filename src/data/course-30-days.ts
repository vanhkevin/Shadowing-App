// The 30-day plan: each day one course video, one daily read and a small talk with Emma about both.
import type { CollectionId } from "./collections";
import { PLAN_DAYS, isRepeatDay } from "./plan-ids";

export interface SpeakTask {
  kind: string;
  title: string;
  href: string;
}

export const getPlanTalkHref = (day: number) => `/course/30-days/talk/${day}`;

export const SPEAK_TASKS: SpeakTask[] = Array.from({ length: PLAN_DAYS }, (_, i) => ({
  kind: "Small talk with Emma",
  title: isRepeatDay(i + 1) ? "Have your first talk again" : "Talk about today's video and article",
  href: getPlanTalkHref(i + 1),
}));

// The first 30 videos of a course, picked by situation: meeting people, eating out, work, travel. A collection without a list keeps the
// course's usual order.
const PLAN_VIDEOS: Partial<Record<CollectionId, string[]>> = {
  bob: [
    "ovl9kM46r10", // Talking about yourself: How to Describe Yourself
    "amxeGGNwwzE", // Meeting someone new: English Greetings
    "uUMPULuwdLI", // At a restaurant: How to Order Food at a Restaurant
    "8Ed5fcX_Yws", // Family & friends: Talking About Gifts
    "jciRPDMJ_ao", // In the lift with a neighbour: Common Small Talk Questions
    "fx4Db7QD8yU", // Ordering coffee: English You Will Hear at a Restaurant
    "ecF1y2bI2T4", // Home & routine: How to Talk About Your Daily Routine
    "cZcwcRgKK-o", // Monday morning at work: Small Talk for Fridays and Mondays
    "MYX7RVOf3Yc", // Checking in at a hotel: At a Hotel
    "NDwGlzf2B9s", // Food & drink: Canadian Snacks
    "zsYrrKKmMZ0", // Waiting for the bus: How and When to Talk to Strangers
    "43xsHPFMMOU", // At the airport: At the Airport
    "HQUW4T0w2zY", // Shopping & services: At the Shopping Mall
    "bOQZkKqtUXU", // A coffee break at work: Answering "How's It Going?"
    "cs5US0Tpi1A", // Seeing a doctor: How to Describe Being Sick
    "_UwT0tC5JTk", // Getting around: Describing Location and Motion
    "4O8GbPwwSzg", // Seeing an old friend: Answering "What Are You Up To?"
    "Do9ikN_NqtE", // Buying clothes: Clothing and How People Dress
    "8vuzfcVel6I", // Health: At the Gym
    "KLnH1HHzaho", // Chatting with a taxi driver: Talking About Towns and Cities
    "-AOQl94ZYn8", // A job interview: Job Interview Questions
    "MqvCqskYor8", // Free time: At a Movie Theatre
    "DW_G5c7zXhM", // Getting a haircut: Talking About a Long Weekend
    "u40ZKHC98k0", // Making plans by phone: Phone Phrases
    "rodSOxxpvcE", // Weather & outdoors: A Beautiful Spring Day
    "D4Oi6OJSK-k", // Saying something nice: Ways to Say Thank You
    "SmSRH7kpdYA", // Asking the way: How to Describe Places
    "VvK6aZ61oxQ", // Work: 12 Phrases to Use at Work
    "puIjSYTsDwo", // Ending a chat politely: Ways to Wish Someone Well
    "J2t1Ncy6Yg0", // A problem at work: Ways to Ask for Help
  ],
};
export const getPlanVideoIds = (collection: CollectionId): string[] => PLAN_VIDEOS[collection] ?? [];

// When those lists came in: a day finished before then keeps the video it had.
export const PLAN_VIDEOS_SINCE = "2026-12-25T03:30:00Z";
