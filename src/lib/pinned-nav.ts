"use client";

import { useEffect, useSyncExternalStore } from "react";
import { setPinnedNav } from "@/app/actions";
import { MAX_PINS, PINNABLE_HREFS } from "@/data/nav-items";

const STORAGE_KEY = "pinned-nav";
const EMPTY: string[] = [];

// The pinned pages, shared by the sidebar, the tab bar and the More sheet. Kept on the device for everyone, and in
// the account (user_settings.pinned_nav) once the page has said who is signed in.
let pins: string[] | null = null;
let isSignedIn = false;
const listeners = new Set<() => void>();

function readPins(): string[] {
  if (pins) return pins;
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    pins = Array.isArray(stored) ? stored.filter((href): href is string => PINNABLE_HREFS.includes(href)).slice(0, MAX_PINS) : EMPTY;
  } catch {
    pins = EMPTY;
  }
  return pins;
}

function writePins(next: string[]) {
  pins = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode: the change still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// accountPins: what the account holds, or null when signed out (or not known yet), which keeps the device's pins.
export function usePinnedNav(accountPins: string[] | null): string[] {
  const current = useSyncExternalStore(subscribe, readPins, () => EMPTY);
  const accountKey = accountPins?.filter((href) => PINNABLE_HREFS.includes(href)).join("|") ?? null;
  useEffect(() => {
    if (accountKey === null) return;
    isSignedIn = true;
    if (accountKey !== readPins().join("|")) writePins(accountKey === "" ? EMPTY : accountKey.split("|"));
  }, [accountKey]);
  return current;
}

export function canPin(href: string): boolean {
  const current = readPins();
  return current.includes(href) || current.length < MAX_PINS;
}

export function togglePin(href: string) {
  const current = readPins();
  const next = current.includes(href) ? current.filter((pinned) => pinned !== href) : [...current, href];
  if (next.length > MAX_PINS) return;
  writePins(next);
  if (isSignedIn) void setPinnedNav({ hrefs: next }).catch(() => undefined);
}
