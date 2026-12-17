import Link from "next/link";

// Daily read (written for the app, A2–B1) and Real news (The Conversation, mostly B2 and up), side by side.
export function ReadingTabs({ current }: { current: "read" | "news" }) {
  const tabs = [
    { key: "read", label: "Daily read", href: "/read" },
    { key: "news", label: "Real news", href: "/news" },
  ] as const;
  return (
    <nav aria-label="Reading" className="mt-2 inline-grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1">
      {tabs.map((tab) => (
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
