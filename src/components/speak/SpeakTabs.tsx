import Link from "next/link";

const TABS = [
  { key: "situations", label: "Situations", href: "/speak" },
  { key: "dub", label: "Dub it", href: "/speak/dub" },
] as const;

// Talking with Emma, and speaking over a silent scene, side by side.
export function SpeakTabs({ current }: { current: (typeof TABS)[number]["key"] }) {
  return (
    <nav aria-label="Speaking" className="mt-2 inline-grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1">
      {TABS.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          aria-current={current === tab.key ? "page" : undefined}
          className={`rounded-xl px-4 py-2 text-center text-sm font-bold ${current === tab.key ? "bg-ink text-cream" : "text-muted hover:text-ink"}`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
