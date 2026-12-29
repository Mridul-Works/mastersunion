'use client';

// The swiper of "10 things to know" on /v1 (TenThingsPrints.tsx): the section
// heading with prev / next buttons, and a sideways snap rail. Swipe on touch,
// drag with a mouse, arrow keys when the rail has focus. The cards (<li>) come
// in as children, so they stay server-rendered.
import { useEffect, useRef, type ReactNode } from "react";
import { useRail } from "@/lib/use-rail";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  );
}

// Where the rail stops: the scroll offset of every card, ending at the rail's
// end (the last few cards share that stop).
function cardStops(rail: HTMLElement) {
  const cards = Array.from(rail.querySelectorAll("li"), (card) => card.offsetLeft);
  const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
  return [...new Set(cards.map((x) => Math.min(x - cards[0], max)))];
}

function glideTo(rail: HTMLElement, left: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
}

export default function TenThingsRail({ children }: { children: ReactNode }) {
  const { railRef, canScrollPrev, canScrollNext } = useRail();
  // The stop an arrow click is gliding to; null when the rail is at rest.
  const target = useRef<number | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let idle = 0;
    const onScroll = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        target.current = null;
      }, 150);
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(idle);
      rail.removeEventListener("scroll", onScroll);
    };
  }, [railRef]);

  // Mouse drag. Snapping is off while dragging (it would fight the pointer),
  // then the rail glides to the nearest card and snapping comes back.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let startX = 0;
    let startLeft = 0;
    let pointer = -1;
    let timer = 0;

    const restoreSnap = () => {
      window.clearTimeout(timer);
      if (pointer === -1) delete rail.dataset.drag;
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      window.clearTimeout(timer);
      pointer = e.pointerId;
      target.current = null;
      startX = e.clientX;
      startLeft = rail.scrollLeft;
      rail.dataset.drag = "on";
      rail.setPointerCapture(pointer);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId === pointer) rail.scrollLeft = startLeft - (e.clientX - startX);
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = -1;
      const moved = rail.scrollLeft - startLeft;
      if (Math.abs(moved) < 4) return restoreSnap();
      const stops = cardStops(rail);
      const from = rail.scrollLeft;
      // A short drag is enough to turn to the next card in that direction.
      const ahead = moved > 0 ? stops.find((x) => x >= from - 40) : stops.findLast((x) => x <= from + 40);
      rail.dataset.drag = "settle";
      glideTo(rail, ahead ?? from);
      timer = window.setTimeout(restoreSnap, 700);
    };

    rail.addEventListener("pointerdown", down);
    rail.addEventListener("pointermove", move);
    rail.addEventListener("pointerup", up);
    rail.addEventListener("pointercancel", up);
    return () => {
      window.clearTimeout(timer);
      rail.removeEventListener("pointerdown", down);
      rail.removeEventListener("pointermove", move);
      rail.removeEventListener("pointerup", up);
      rail.removeEventListener("pointercancel", up);
    };
  }, [railRef]);

  // One click, one card. Clicks during a glide count on from where it is going,
  // so two quick clicks move two cards.
  const step = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    delete rail.dataset.drag;
    const stops = cardStops(rail);
    const from = target.current ?? rail.scrollLeft;
    const next = dir === 1 ? stops.find((x) => x > from + 3) : stops.findLast((x) => x < from - 3);
    if (next === undefined) return;
    target.current = next;
    glideTo(rail, next);
  };

  return (
    <section id="ten-things" className="ten-prints" aria-labelledby="ten-things-heading">
      <div className="ten-prints__inner">
        <div className="ten-prints__head">
          <h2 id="ten-things-heading" className="ten-things__heading">
            10 things to know about <em className="ten-things__heading-accent">Masters&rsquo; Union</em>
          </h2>
          <div className="ten-prints__nav">
            <button type="button" className="ten-prints__btn" aria-label="Previous facts" disabled={!canScrollPrev} onClick={() => step(-1)}>
              <Arrow dir="left" />
            </button>
            <button type="button" className="ten-prints__btn" aria-label="Next facts" disabled={!canScrollNext} onClick={() => step(1)}>
              <Arrow dir="right" />
            </button>
          </div>
        </div>
        <div ref={railRef} className="ten-prints__rail" tabIndex={0} role="group" aria-label="Facts, scroll sideways">
          <ol className="ten-prints__list">{children}</ol>
        </div>
      </div>
    </section>
  );
}
