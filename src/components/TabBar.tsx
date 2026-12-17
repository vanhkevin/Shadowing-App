"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { MoreMenu } from "@/components/MoreMenu";
import type { SidebarGroup } from "@/components/SidebarNav";
import { getTabHrefs, type NavItem } from "@/data/nav-items";
import { usePinnedNav } from "@/lib/pinned-nav";

interface TabBarProps {
  items: NavItem[];
  // Everything More can hold, in the sidebar's groups; what is a tab right now is left out of it.
  moreGroups: SidebarGroup[];
  active: string;
  adminLink: ReactNode;
  badges?: Record<string, number>;
  // The account's pins; null when signed out or not known yet, which keeps the device's.
  accountPins?: string[] | null;
}

// The phone tab bar: the pinned pages first, the usual ones after, four in all, then More.
export function TabBar({ items, moreGroups, active, adminLink, badges, accountPins = null }: TabBarProps) {
  const pins = usePinnedNav(accountPins);
  const tabHrefs = getTabHrefs(pins);
  const tabs = tabHrefs.flatMap((href) => items.filter((item) => item.href === href));
  return (
    <>
      {tabs.map((item) => {
        const isActive = item.href === active;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[1.4rem] py-2 text-[11px] font-semibold transition-[color,background-color,transform] active:scale-95 ${
              isActive ? "bg-brand-soft text-brand" : "text-muted"
            }`}
          >
            <Icon name={item.icon} className="size-6" />
            <span className="max-w-full truncate">{item.shortLabel}</span>
          </Link>
        );
      })}
      <MoreMenu groups={moreGroups} hiddenHrefs={tabHrefs} pins={pins} active={active} badges={badges} adminLink={adminLink} />
    </>
  );
}
