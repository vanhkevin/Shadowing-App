"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

// Sent after the URL is changed here: pushState and replaceState fire no event of their own.
const CHANGE_EVENT = "url-param-change";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getUrlWith(name: string, value: string | null): string {
  const url = new URL(window.location.href);
  if (value === null) url.searchParams.delete(name);
  else url.searchParams.set(name, value);
  return `${url.pathname}${url.search}${url.hash}`;
}

// Next.js keeps its own state in these history entries (window.history.pushState is supported by the App Router).
function setUrl(url: string, isNewEntry: boolean) {
  if (isNewEntry) window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// A part of a page that is open, kept in the URL (?step=learn): the phone's back button closes it, and reloading the
// page opens it again. Only values that pass isValid count.
export function useUrlParam<T extends string>(name: string, isValid: (value: string) => value is T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name),
    () => null,
  );
  const value = raw !== null && isValid(raw) ? raw : null;
  // The values opened here, oldest first, each in its own history entry.
  const openedRef = useRef<string[]>([]);

  // Back and forward buttons leave the entries above the current one.
  useEffect(() => {
    const opened = openedRef.current;
    while (opened.length > 0 && opened.at(-1) !== raw) opened.pop();
  }, [raw]);

  const open = (next: T) => {
    if (next === raw) return;
    openedRef.current.push(next);
    setUrl(getUrlWith(name, next), true);
  };

  // Goes back past what was opened here; what came with the URL is only taken off it.
  const close = () => {
    const count = openedRef.current.length;
    openedRef.current = [];
    if (count > 0) window.history.go(-count);
    else if (raw !== null) setUrl(getUrlWith(name, null), false);
  };

  // Back to an earlier value, as the back button would, or in place of this one when it wasn't opened here.
  const backTo = (earlier: T) => {
    const opened = openedRef.current;
    const at = opened.lastIndexOf(earlier);
    if (at >= 0 && at < opened.length - 1) {
      const count = opened.length - 1 - at;
      openedRef.current = opened.slice(0, at + 1);
      window.history.go(-count);
      return;
    }
    if (at < 0) setUrl(getUrlWith(name, earlier), false);
  };

  return { value, open, close, backTo };
}

export const isAnyText = (value: string): value is string => value.length > 0;
