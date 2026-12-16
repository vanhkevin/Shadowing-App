"use client";

import { useEffect, useState } from "react";

interface VisibleArea {
  top: number;
  height: number;
}

// While a phone keyboard is open, the part of the page still visible above it. Browsers scroll the page to
// the focused field, pushing the top of the page (the video) off screen; pinning the layout to this area
// keeps it in view. Null on desktop or when inactive.
export function useKeyboardViewport(isActive: boolean): VisibleArea | null {
  const [area, setArea] = useState<VisibleArea | null>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!isActive || !viewport || !window.matchMedia("(max-width: 1023px)").matches) return;
    const update = () => setArea({ top: viewport.offsetTop, height: viewport.height });
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      setArea(null);
    };
  }, [isActive]);

  return isActive ? area : null;
}
