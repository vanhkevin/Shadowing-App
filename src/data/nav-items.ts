import type { IconName } from "@/components/Icon";

export interface NavItem {
  label: string;
  shortLabel: string;
  icon: IconName;
  href: string;
  // The skill colour (.sk-*) its icon takes when it is the current page.
  skill?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", shortLabel: "Home", icon: "home", href: "/" },
  { label: "Course", shortLabel: "Course", icon: "course", href: "/course", skill: "sk-listen" },
  { label: "Speaking", shortLabel: "Speak", icon: "mic", href: "/speak", skill: "sk-speak" },
  { label: "Vocabulary", shortLabel: "Words", icon: "cards", href: "/words", skill: "sk-words" },
  { label: "Clips", shortLabel: "Clips", icon: "play", href: "/clips", skill: "sk-listen" },
  { label: "Songs", shortLabel: "Songs", icon: "music", href: "/songs", skill: "sk-listen" },
  { label: "Daily stories", shortLabel: "Stories", icon: "chat", href: "/stories", skill: "sk-listen" },
  { label: "Daily read", shortLabel: "Read", icon: "news", href: "/read", skill: "sk-listen" },
  { label: "Grammar", shortLabel: "Grammar", icon: "book", href: "/grammar", skill: "sk-words" },
  { label: "Review", shortLabel: "Review", icon: "repeat", href: "/review", skill: "sk-review" },
  { label: "Writing", shortLabel: "Write", icon: "pen", href: "/write", skill: "sk-write" },
  { label: "My words", shortLabel: "My words", icon: "bookmark", href: "/vocabulary", skill: "sk-words" },
  { label: "My notes", shortLabel: "Notes", icon: "note", href: "/notes" },
  { label: "Search phrases", shortLabel: "Search", icon: "search", href: "/search" },
  { label: "Favorites", shortLabel: "Favorites", icon: "heart", href: "/favorites" },
  { label: "Offline lessons", shortLabel: "Offline", icon: "download", href: "/offline" },
  { label: "Progress", shortLabel: "Progress", icon: "chart", href: "/progress" },
];

// The sidebar's modules. Search is a button beside the logo on desktop, so it is in none of them.
export const NAV_GROUPS: { label: string; hrefs: string[] }[] = [
  { label: "Learn", hrefs: ["/", "/course", "/clips", "/speak", "/words", "/write"] },
  { label: "Explore", hrefs: ["/stories", "/read", "/songs", "/grammar"] },
  { label: "Me", hrefs: ["/review", "/progress", "/vocabulary", "/notes", "/favorites", "/offline"] },
];

// The phone tab bar has room for four beside More. Pinned pages come first, then these fill the rest.
export const DEFAULT_TABS = ["/", "/course", "/speak", "/words"];
export const MAX_PINS = 4;
export const PINNABLE_HREFS = NAV_GROUPS.flatMap((group) => group.hrefs);

export function getTabHrefs(pins: readonly string[]): string[] {
  return [...pins, ...DEFAULT_TABS.filter((href) => !pins.includes(href))].slice(0, MAX_PINS);
}
