'use client';

// Mouse drag for a horizontal snap rail (touch scrolls natively). Snapping is
// off while dragging (it would fight the pointer), then the rail glides to a
// card and snapping comes back. The rail's sheet must turn snapping off for
// [data-drag] and set user-select: none. A drag starts after 4px, so links
// inside the cards still take plain clicks.
import { useEffect, type RefObject } from "react";
import { cardStops, glideTo } from "./card-step";

export function useRailDrag(railRef: RefObject<HTMLElement | null>, cardSelector: string, enabled = true) {
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !enabled) return;
    let startX = 0;
    let startLeft = 0;
    let pointer = -1;
    let dragging = false;
    let timer = 0;

    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      // On phones the rail may be a swipe deck (lib/swipe-deck.ts), which has its own drag.
      if (rail.matches("[data-swipe-deck-host], [data-swipe-deck-track]")) return;
      pointer = e.pointerId;
      dragging = false;
      startX = e.clientX;
      startLeft = rail.scrollLeft;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      // Button let go outside the rail before the drag began.
      if (!dragging && e.buttons === 0) {
        pointer = -1;
        return;
      }
      const dx = e.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < 4) return;
        dragging = true;
        window.clearTimeout(timer);
        rail.dataset.drag = "on";
        rail.setPointerCapture(pointer);
      }
      rail.scrollLeft = startLeft - dx;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = -1;
      if (!dragging) return;
      const stops = cardStops(rail, cardSelector);
      const from = rail.scrollLeft;
      // A short drag is enough to turn to the next card in that direction.
      const ahead = from > startLeft ? stops.find((x) => x >= from - 40) : stops.findLast((x) => x <= from + 40);
      rail.dataset.drag = "settle";
      glideTo(rail, ahead ?? from);
      timer = window.setTimeout(() => {
        delete rail.dataset.drag;
      }, 700);
      // The click that follows this pointerup must not open a link.
      window.setTimeout(() => {
        dragging = false;
      }, 0);
    };
    const click = (e: MouseEvent) => {
      if (!dragging) return;
      e.preventDefault();
      e.stopPropagation();
    };
    // The browser's own drag of links and images would cancel the pointer.
    const dragstart = (e: DragEvent) => e.preventDefault();

    rail.addEventListener("pointerdown", down);
    rail.addEventListener("pointermove", move);
    rail.addEventListener("pointerup", up);
    rail.addEventListener("pointercancel", up);
    rail.addEventListener("click", click, true);
    rail.addEventListener("dragstart", dragstart);
    return () => {
      window.clearTimeout(timer);
      delete rail.dataset.drag;
      rail.removeEventListener("pointerdown", down);
      rail.removeEventListener("pointermove", move);
      rail.removeEventListener("pointerup", up);
      rail.removeEventListener("pointercancel", up);
      rail.removeEventListener("click", click, true);
      rail.removeEventListener("dragstart", dragstart);
    };
  }, [railRef, cardSelector, enabled]);
}
