"use client";

// "Ten things worth knowing" in one screen, as a slider: the cards of the stack
// (TenThingsCard) side by side, the current one centred and its neighbours
// turned away at the edges. Swipe, mouse drag, arrows, or the names under the
// cards. The turn follows the scroll in CSS (ten-things-one.css).
import { useEffect, useState, type CSSProperties } from "react";
import TenThingsCard from "@/components/home/TenThingsCard";
import TenThingsHead from "@/components/home/TenThingsHead";
import { STACK_CARDS } from "@/data/home/ten-things-stack";
import { cardStops, glideTo, useCardStep } from "@/lib/card-step";
import { useRailDrag } from "@/lib/rail-drag";
import { useRail } from "@/lib/use-rail";

const SLIDE = ".things-slider__slide";

export default function TenThingsSlider({ id = "ten-things" }: { id?: string }) {
  const { railRef, canScrollPrev, canScrollNext } = useRail();
  const step = useCardStep(railRef, SLIDE);
  useRailDrag(railRef, SLIDE);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const onScroll = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      if (max > 0) setActive(Math.round((rail.scrollLeft / max) * (STACK_CARDS.length - 1)));
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => rail.removeEventListener("scroll", onScroll);
  }, [railRef]);

  const goTo = (i: number) => {
    const rail = railRef.current;
    if (rail) glideTo(rail, cardStops(rail, SLIDE)[i]);
  };

  return (
    <section id={id} className="things-one things-slider" aria-labelledby={`${id}-title`}>
      <TenThingsHead titleId={`${id}-title`} canPrev={canScrollPrev} canNext={canScrollNext} onStep={step} />

      <div ref={railRef} className="things-slider__rail" tabIndex={0} role="group" aria-label="Ten cards, scroll sideways">
        <ol className="things-slider__slides">
          {STACK_CARDS.map((card, i) => (
            <li key={card.n} className="things-slider__slide">
              <TenThingsCard card={card} index={i} headline="h3" />
            </li>
          ))}
        </ol>
      </div>

      <div className="things-slider__names" role="group" aria-label="Go to a card">
        {STACK_CARDS.map((card, i) => (
          <button key={card.n} type="button" className="things-slider__name" aria-current={i === active ? "true" : undefined} style={{ "--tone": card.tone } as CSSProperties} onClick={() => goTo(i)}>
            {card.tag}
          </button>
        ))}
      </div>
    </section>
  );
}
