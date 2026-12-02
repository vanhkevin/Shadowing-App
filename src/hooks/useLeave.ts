"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Pages seen in this tab since the app was loaded: more than one means the back button stays in the app.
let pagesSeen = 0;

// Counts each page the app shows. Mounted once, in the root layout.
export function PageCounter() {
  const pathname = usePathname();
  useEffect(() => {
    pagesSeen += 1;
  }, [pathname]);
  return null;
}

// Leaves a page the way the back button would; when the page was opened straight from a link, it goes to parentHref
// in its place, so the back button never leaves the app.
export function useLeave() {
  const router = useRouter();
  return (parentHref: string) => {
    if (pagesSeen > 1) router.back();
    else router.replace(parentHref);
  };
}
