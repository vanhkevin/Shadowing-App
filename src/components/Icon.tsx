const PATHS = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  headphones: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zm16 0h-3v6h2a1 1 0 0 0 1-1z",
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21a2 2 0 0 1 2-2h13",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  plus: "M12 5v14M5 12h14",
  pinned: "M9 3h6l-1 6 3 3v2H7v-2l3-3zM12 14v7",
  back: "M15 5l-7 7 7 7",
  play: "M8 5v14l11-7z",
  pause: "M8 5v14M16 5v14",
  prev: "M6 5v14M18 6l-9 6 9 6z",
  next: "M18 5v14M6 6l9 6-9 6z",
  repeat: "M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4",
  volume: "M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6",
  close: "M6 6l12 12M18 6 6 18",
  record: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z",
  stop: "M7 7h10v10H7z",
  menu: "M4 7h16M4 12h16M4 17h16",
  chevronDown: "M6 9l6 6 6-6",
  chevronLeft: "M15 6l-6 6 6 6",
  chevronRight: "M9 6l6 6-6 6",
  chart: "M4 20V10m6 10V4m6 16v-7m4 7H2",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  course: "M2 9l10-5 10 5-10 5-10-5zM6 11v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  link: "M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1",
  settings: "M4 7h10M18 7h2M4 17h4M12 17h8M14 4v6M8 14v6",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  news: "M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2zM17 9h3v10a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3",
  note: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  pen: "M12 20h8M16 4.5a2.1 2.1 0 0 1 3 3L8 18.5l-4 1 1-4z",
  check: "M5 12.5l4.5 4.5L19 7",
  grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
  bookmark: "M6 4h12v16l-6-4-6 4z",
  download: "M12 4v11m-4-4 4 4 4-4M5 20h14",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  calendar: "M5 6h14v14H5zM8 3v4m8-4v4M5 11h14",
  utensils: "M6 3v6a2.5 2.5 0 0 0 5 0V3M8.5 3v18M17 3c-2 1.5-3 4-3 6.5 0 2 1 3.5 3 3.5zm0 10v8",
  coffee: "M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3m4-3v3",
  bed: "M3 5v14M3 10h15a3 3 0 0 1 3 3v6M3 15h18M7 10V8",
  plane: "M10.5 13.5 3 11l1.5-1.5L11 10l5-5a1.8 1.8 0 0 1 3 3l-5 5 .5 6.5L13 21z",
  health: "M9 4h6v5h5v6h-5v5H9v-5H4V9h5z",
  bag: "M5 8h14l1 12H4zM9 8V7a3 3 0 0 1 6 0v1",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  phone: "M6 3h3l2 5-2 1.5a11 11 0 0 0 5.5 5.5L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
  pin: "M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7M19 14.5a6 6 0 0 1 3 5.5v1",
  alert: "M12 9v4m0 3v.5M10.3 4 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0z",
  car: "M3 12h18v5H3zM5 12l2-5h10l2 5M7 17v2m10-2v2M7 14.5h.5m9 0h.5",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5",
  shirt: "M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z",
  cards: "M8 4h11a1 1 0 0 1 1 1v12M4 8h11a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1z",
} as const;

export type IconName = keyof typeof PATHS;

const FILLED: IconName[] = ["play", "record", "stop"];

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className = "size-5" }: IconProps) {
  const isFilled = FILLED.includes(name);
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={isFilled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={isFilled ? 0 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
