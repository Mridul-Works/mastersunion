"use client";

import { useEffect } from "react";
import { MOBILE_SWIPE_QUERY, startSwipeDecks } from "@/lib/swipe-deck";

export function MobileSwipeDecks() {
  useEffect(() => {
    const query = window.matchMedia(MOBILE_SWIPE_QUERY);
    let stopDecks: (() => void) | null = null;
    const sync = () => {
      if (query.matches && !stopDecks) stopDecks = startSwipeDecks();
      else if (!query.matches && stopDecks) {
        stopDecks();
        stopDecks = null;
      }
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stopDecks?.();
    };
  }, []);

  return null;
}
