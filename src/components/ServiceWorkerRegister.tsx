"use client";

import { useEffect } from "react";

// A tapped notification while the app is open: the service worker asks the page to go to the notification's URL.
function handleMessage(event: MessageEvent) {
  const data = event.data as { type?: unknown; url?: unknown } | null;
  if (data?.type !== "open-url" || typeof data.url !== "string") return;
  const target = new URL(data.url, window.location.origin);
  if (target.origin !== window.location.origin) return;
  // A full load, so the page opens at the linked part (a phrase's card reads ?phrase= when it mounts).
  window.location.assign(target.href);
}

// Registers public/sw.js on every visit (not only when reminders are on), so saved lessons and the
// offline page work. Skipped in development, where cached build files would get in the way.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    navigator.serviceWorker.addEventListener("message", handleMessage);
    return () => navigator.serviceWorker.removeEventListener("message", handleMessage);
  }, []);
  return null;
}
