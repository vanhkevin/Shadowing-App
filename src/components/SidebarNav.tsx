"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { MAX_PINS } from "@/data/nav-items";
import { canPin, togglePin, usePinnedNav } from "@/lib/pinned-nav";

export interface SidebarItem {
  label: string;
  icon: IconName;
  href: string;
  // The skill colour (.sk-*) of the icon when this is the current page.
  skill?: string;
}

export interface SidebarGroup {
  label: string;
  items: SidebarItem[];
}

interface SidebarNavProps {
  groups: SidebarGroup[];
  active: string;
  // A count beside an item, by href (saved words due on Review). Zero shows nothing.
  badges?: Record<string, number>;
  // The account's pins; null when signed out or not known yet, which keeps the device's.
  accountPins?: string[] | null;
}

const PINNED_LABEL = "Pinned";

export function CountBadge({ count, label }: { count: number; label: string }) {
  if (count <= 0) return null;
  return (
    <span className="sk-review ml-auto min-w-6 shrink-0 rounded-full bg-sk px-1.5 py-0.5 text-center text-xs font-bold text-white dark:text-black">
      {count > 99 ? "99+" : count}
      <span className="sr-only"> {label}</span>
    </span>
  );
}

const STORAGE_KEY = "sidebar-collapsed";

// The sidebar's modules, each collapsible, under the pages the learner pinned. Choices are remembered on this device,
// and the current page's module always stays open so the learner can see where they are.
export function SidebarNav({ groups, active, badges = {}, accountPins = null }: SidebarNavProps) {
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const pins = usePinnedNav(accountPins);
  const allItems = groups.flatMap((group) => group.items);
  const pinnedItems = pins.flatMap((href) => allItems.filter((item) => item.href === href));
  const shownGroups = [
    ...(pinnedItems.length > 0 ? [{ label: PINNED_LABEL, items: pinnedItems }] : []),
    ...groups
      .map((group) => ({ ...group, items: group.items.filter((item) => !pins.includes(item.href)) }))
      .filter((group) => group.items.length > 0),
  ];

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
      if (Array.isArray(stored)) setCollapsed(stored.filter((g): g is string => typeof g === "string"));
    } catch {
      // Keep every module open.
    }
  }, []);

  const toggle = (label: string) => {
    const next = collapsed.includes(label) ? collapsed.filter((g) => g !== label) : [...collapsed, label];
    setCollapsed(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode: the change still applies for this visit.
    }
  };

  return (
    <>
      {shownGroups.map((group) => {
        const hasActive = group.items.some((item) => item.href === active);
        const isOpen = hasActive || !collapsed.includes(group.label);
        return (
          <div key={group.label} className="mb-2">
            <button
              type="button"
              onClick={() => toggle(group.label)}
              disabled={hasActive}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wide text-muted transition-colors enabled:hover:bg-cream enabled:hover:text-ink"
            >
              {group.label}
              {!hasActive && <Icon name="chevronDown" className={`size-4 transition-transform ${isOpen ? "" : "-rotate-90"}`} />}
            </button>
            {isOpen && (
              <div className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const isActive = item.href === active;
                  const isPinned = pins.includes(item.href);
                  const isPinnable = isPinned || pins.length < MAX_PINS;
                  return (
                    <div key={item.href} className="group/item relative">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-2xl py-3 pl-4 pr-11 font-semibold transition-colors ${
                          isActive ? "bg-brand-soft text-brand" : "text-ink/80 hover:bg-cream hover:text-ink"
                        }`}
                      >
                        <Icon name={item.icon} className={`size-5 ${isActive && item.skill ? `${item.skill} text-sk` : ""}`} />
                        {item.label}
                        <CountBadge count={badges[item.href] ?? 0} label="due" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => canPin(item.href) && togglePin(item.href)}
                        disabled={!isPinnable}
                        aria-pressed={isPinned}
                        aria-label={isPinned ? `Unpin ${item.label}` : `Pin ${item.label} to the top`}
                        title={isPinnable ? (isPinned ? "Unpin" : "Pin to the top") : `You can pin up to ${MAX_PINS}`}
                        className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted transition-opacity hover:bg-surface hover:text-ink focus-visible:opacity-100 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-muted opacity-0 group-hover/item:opacity-100 pointer-coarse:opacity-100"
                      >
                        <Icon name="pinned" className={`size-4 ${isPinned ? "rotate-0" : "-rotate-45"}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
