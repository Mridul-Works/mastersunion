'use client';

// The swiper of "10 things to know" on /v1 (TenThingsPrints.tsx): the section
// heading with prev / next buttons, and a sideways snap rail. Swipe on touch,
// drag with a mouse, arrow keys when the rail has focus. The cards (<li>) come
// in as children, so they stay server-rendered.
import type { ReactNode } from "react";
import { useRail } from "@/lib/use-rail";
import { useCardStep } from "@/lib/card-step";
import { useRailDrag } from "@/lib/rail-drag";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  );
}

export default function TenThingsRail({ children }: { children: ReactNode }) {
  const { railRef, canScrollPrev, canScrollNext } = useRail();
  const step = useCardStep(railRef, "li");
  useRailDrag(railRef, "li");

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
