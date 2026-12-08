import type { IconName } from "@/components/Icon";

// By the slug of a quick-answer topic or a conversation; everyday chats use their topic's icon.
const ICONS: Record<string, IconName> = {
  yourself: "user",
  "family-and-friends": "users",
  "home-and-routine": "home",
  "food-and-drink": "utensils",
  "shopping-and-services": "bag",
  "getting-around": "car",
  health: "health",
  "free-time": "music",
  "weather-and-outdoors": "sun",
  work: "briefcase",
  travel: "plane",
  everyday: "calendar",
  restaurant: "utensils",
  cafe: "coffee",
  hotel: "bed",
  airport: "plane",
  doctor: "health",
  shopping: "shirt",
  "job-interview": "briefcase",
  "phone-call": "phone",
  directions: "pin",
  "meeting-someone": "users",
  "work-problem": "alert",
  elevator: "home",
  "monday-morning": "coffee",
  "bus-stop": "sun",
  "coffee-break": "coffee",
  "old-friend": "heart",
  "taxi-ride": "car",
  haircut: "user",
  compliments: "heart",
  "time-to-go": "chat",
};

export function getSpeakIcon(slug: string): IconName {
  return ICONS[slug.replace(/^chat-/, "")] ?? "chat";
}
