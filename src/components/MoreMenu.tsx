"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AuthButton } from "@/components/AuthButton";
import { BottomSheet } from "@/components/BottomSheet";
import { Icon } from "@/components/Icon";
import { CountBadge, type SidebarGroup } from "@/components/SidebarNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MAX_PINS, PINNABLE_HREFS } from "@/data/nav-items";
import { togglePin } from "@/lib/pinned-nav";

interface MoreMenuProps {
  groups: SidebarGroup[];
  // The pages that are tabs right now, so More doesn't show them twice.
  hiddenHrefs: string[];
  pins: string[];
  active: string;
  adminLink: ReactNode;
  badges?: Record<string, number>;
}

const LINK_CLASS = "flex flex-col items-center gap-2 rounded-2xl px-1 py-3 text-center text-[13px] font-semibold leading-tight transition-transform active:scale-95";

// The phone tab bar's last tab: everything from the sidebar that has no tab of its own, and where the learner picks
// the pages to pin as tabs.
export function MoreMenu({ groups, hiddenHrefs, pins, active, adminLink, badges = {} }: MoreMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const close = () => {
    setIsOpen(false);
    setIsEditing(false);
  };
  const shownGroups = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => !hiddenHrefs.includes(item.href)) }))
    .filter((group) => group.items.length > 0);
  const pinnableGroups = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => PINNABLE_HREFS.includes(item.href)) }))
    .filter((group) => group.items.length > 0);
  const dueTotal = Object.entries(badges)
    .filter(([href]) => !hiddenHrefs.includes(href))
    .reduce((total, [, n]) => total + n, 0);
  const isActive =
    active === "/account" || active === "/about" || shownGroups.some((group) => group.items.some((item) => item.href === active));

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[1.4rem] py-2 text-[11px] font-semibold transition-[color,background-color,transform] active:scale-95 ${
          isActive ? "bg-brand-soft text-brand" : "text-muted"
        }`}
      >
        <span className="relative">
          <Icon name="grid" className="size-6" />
          {dueTotal > 0 && <span className="sk-review absolute -right-1 -top-0.5 size-2.5 rounded-full bg-sk ring-2 ring-surface" aria-hidden="true" />}
        </span>
        More
        {dueTotal > 0 && <span className="sr-only">, words due for review</span>}
      </button>
      {isOpen && (
        <BottomSheet title={isEditing ? "Pin your tabs" : "More"} onClose={close}>
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-cream px-3 py-2.5">
            <Icon name="pinned" className="size-5 shrink-0 text-muted" />
            <p className="min-w-0 flex-1 text-sm text-muted">
              {isEditing
                ? `Tap to pin or unpin, up to ${MAX_PINS} (${pins.length}/${MAX_PINS}). Pinned pages become your first tabs.`
                : "Pin the pages you use most as tabs."}
            </p>
            <button type="button" onClick={() => setIsEditing(!isEditing)} className="btn-3d shrink-0 px-3 py-1.5 text-sm">
              {isEditing ? "Done" : "Edit"}
            </button>
          </div>
          {isEditing &&
            pinnableGroups.map((group) => (
              <section key={group.label} className="mb-4">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{group.label}</h3>
                <div className="grid grid-cols-3 gap-2">
                  {group.items.map((item) => {
                    const isPinned = pins.includes(item.href);
                    const isPinnable = isPinned || pins.length < MAX_PINS;
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => togglePin(item.href)}
                        disabled={!isPinnable}
                        aria-pressed={isPinned}
                        className={`${LINK_CLASS} disabled:opacity-40 ${isPinned ? "bg-brand-soft text-brand ring-1 ring-brand/40" : "bg-cream text-ink"}`}
                      >
                        <span className={`tile relative size-12 ${isPinned ? "bg-surface" : ""}`}>
                          <Icon name={item.icon} className="size-6" />
                          {isPinned && (
                            <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-brand text-on-brand">
                              <Icon name="pinned" className="size-3.5" />
                            </span>
                          )}
                        </span>
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          {!isEditing && shownGroups.map((group) => (
            <section key={group.label} className="mb-4">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{group.label}</h3>
              <div className="grid grid-cols-3 gap-2">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    aria-current={item.href === active ? "page" : undefined}
                    className={`${LINK_CLASS} ${item.href === active ? "bg-brand-soft text-brand" : "bg-cream text-ink"}`}
                  >
                    <span className={`tile relative size-12 ${item.href === active ? "bg-surface" : ""}`}>
                      <Icon name={item.icon} className="size-6" />
                      {(badges[item.href] ?? 0) > 0 && (
                        <span className="absolute -right-2 -top-2">
                          <CountBadge count={badges[item.href] ?? 0} label="due" />
                        </span>
                      )}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </section>
          ))}
          {adminLink}
          <p className="mb-2 mt-5 text-xs font-bold uppercase tracking-wide text-muted">Appearance</p>
          <ThemeToggle showLabels />
          <div className="mt-5">
            <AuthButton variant="full" />
          </div>
          <div className="mt-4 flex gap-4 text-sm text-muted">
            <Link href="/account" onClick={close}>
              Account
            </Link>
            <Link href="/about" onClick={close}>
              About
            </Link>
            <Link href="/privacy" onClick={close}>
              Privacy
            </Link>
          </div>
        </BottomSheet>
      )}
    </>
  );
}
