"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { BottomSheet } from "@/components/BottomSheet";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Icon, type IconName } from "@/components/Icon";
import { FocusHeaderContext, type FocusHeaderState } from "@/components/lesson/FocusScreen";
import { quickSaves } from "@/lib/quick-history";
import { loadHistoryCounts, type HistoryCounts } from "@/lib/talk-history";

export interface SpeakItem {
  href: string;
  title: string;
  icon: IconName;
  group: "Situations" | "Small talk" | "Topics";
  // Where its "done before" count comes from: talks with Emma, and quick-question sessions for a topic.
  talkSlug: string;
  quickSlug?: string;
}

const GROUPS: SpeakItem["group"][] = ["Situations", "Small talk", "Topics"];

// Puts a "switch" button in the top bar of every Speaking screen, to go straight to another situation or topic.
export function SpeakSwitcher({ items, children }: { items: SpeakItem[]; children: ReactNode }) {
  const render = (state: FocusHeaderState) => <SwitchButton items={items} state={state} />;
  return <FocusHeaderContext.Provider value={render}>{children}</FocusHeaderContext.Provider>;
}

function SwitchButton({ items, state }: { items: SpeakItem[]; state: FocusHeaderState }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [leavingTo, setLeavingTo] = useState<string | null>(null);
  const current = items.find((item) => item.href === pathname);
  // Half way through a talk or a round of questions: ask first, so a stray tap doesn't end it.
  const isUnderway = state.progress !== undefined && state.progress > 0 && state.progress < 1;

  const go = (href: string) => {
    setIsOpen(false);
    setLeavingTo(null);
    router.replace(href, { scroll: false });
  };
  const handlePick = (href: string) => {
    if (href === pathname) return setIsOpen(false);
    if (isUnderway) {
      setIsOpen(false);
      return setLeavingTo(href);
    }
    go(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${current?.title ?? state.title}: switch to another situation or topic`}
        className={`${state.progress === undefined ? "max-w-[75%]" : "max-w-[45%]"} flex h-10 shrink-0 items-center gap-1 rounded-full border border-line bg-surface px-3 text-sm font-bold text-ink hover:bg-cream`}
      >
        <span className="truncate">{current?.title ?? "Switch"}</span>
        <Icon name="chevronDown" className="size-4 shrink-0 text-muted" />
      </button>
      {isOpen && <SpeakPicker items={items} currentHref={pathname} onPick={handlePick} onClose={() => setIsOpen(false)} />}
      {leavingTo && (
        <ConfirmDialog
          title="Leave this one?"
          message="You haven't finished it yet. Switch anyway?"
          confirmLabel="Switch"
          onConfirm={() => go(leavingTo)}
          onCancel={() => setLeavingTo(null)}
        />
      )}
    </>
  );
}

interface SpeakPickerProps {
  items: SpeakItem[];
  currentHref: string;
  onPick: (href: string) => void;
  onClose: () => void;
}

function SpeakPicker({ items, currentHref, onPick, onClose }: SpeakPickerProps) {
  // null when history isn't kept: signed out, or out of reach.
  const [counts, setCounts] = useState<HistoryCounts | null>(null);
  useEffect(() => {
    let isGone = false;
    const load = async () => {
      const result = await loadHistoryCounts(quickSaves());
      if (!isGone) setCounts(result);
    };
    void load();
    return () => {
      isGone = true;
    };
  }, []);

  const getCount = (item: SpeakItem) => (counts?.talks[item.talkSlug] ?? 0) + (item.quickSlug ? (counts?.quick[item.quickSlug] ?? 0) : 0);

  return (
    <BottomSheet title="Switch to" onClose={onClose}>
      <div className="space-y-4">
        {GROUPS.map((group) => (
          <section key={group} aria-label={group}>
            <h3 className="px-1 text-xs font-bold uppercase tracking-wide text-muted">{group}</h3>
            <ul className="mt-1.5 grid grid-cols-1 gap-1 sm:grid-cols-2">
              {items
                .filter((item) => item.group === group)
                .map((item) => {
                  const isCurrent = item.href === currentHref;
                  const count = getCount(item);
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        onClick={() => onPick(item.href)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-cream ${isCurrent ? "bg-brand-soft/60 ring-1 ring-brand/30" : ""}`}
                      >
                        <span className="tile size-9 shrink-0">
                          <Icon name={item.icon} className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{item.title}</span>
                        {count > 0 && (
                          <span className="flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                            <Icon name="repeat" className="size-3.5" />
                            {count}
                            <span className="sr-only"> done before</span>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </BottomSheet>
  );
}
