'use client';

// One card per arrow click, for a horizontal snap rail (Campus Stories and the
// /v1 Ten Things prints). Pairs with useRail, which owns the rail's ref.
import { useCallback, useEffect, useRef, type RefObject } from "react";

// A tilted card snaps a few px off its layout position (the snap box includes
// the rotation), so a stop this close counts as the one the rail is on.
const SLACK = 24;

// Where the rail stops: the scroll offset of every card, ending at the rail's
// end (the last few cards share that stop). The rail's side padding must equal
// its scroll-padding, or these are not the snap positions.
export function cardStops(rail: HTMLElement, cardSelector: string) {
  const cards = Array.from(rail.querySelectorAll<HTMLElement>(cardSelector), (card) => card.offsetLeft);
  const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
  return [...new Set(cards.map((x) => Math.min(x - cards[0], max)))];
}

export function glideTo(rail: HTMLElement, left: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
}

// Clicks during a glide count on from where it is going, so two quick clicks
// move two cards.
export function useCardStep(railRef: RefObject<HTMLElement | null>, cardSelector: string) {
  // The stop a click is gliding to; null when the rail is at rest.
  const target = useRef<number | null>(null);
  const idle = useRef(0);

  // Forget the target once the rail has been still for `ms`.
  const settle = useCallback((ms: number) => {
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => {
      target.current = null;
    }, ms);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const onScroll = () => settle(150);
    const onPointerDown = () => {
      target.current = null;
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    rail.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.clearTimeout(idle.current);
      rail.removeEventListener("scroll", onScroll);
      rail.removeEventListener("pointerdown", onPointerDown);
    };
  }, [railRef, settle]);

  return useCallback(
    (dir: 1 | -1) => {
      const rail = railRef.current;
      if (!rail) return;
      // Snapping comes back first if a mouse drag (lib/rail-drag.ts) is still settling.
      delete rail.dataset.drag;
      const stops = cardStops(rail, cardSelector);
      const from = target.current ?? rail.scrollLeft;
      const next = dir === 1 ? stops.find((x) => x > from + SLACK) : stops.findLast((x) => x < from - SLACK);
      if (next === undefined) return;
      target.current = next;
      // In case the glide never starts, so no scroll event would clear it.
      settle(500);
      glideTo(rail, next);
    },
    [railRef, cardSelector, settle],
  );
}
