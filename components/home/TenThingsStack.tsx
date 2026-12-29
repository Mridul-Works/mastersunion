"use client";

// "Ten things worth knowing" on /ten-things and /v1: ten cards that stick and stack as
// the page scrolls, beside a rail that names the current card. Layout, card
// design and motion follow the Immersions section of tetr-mu.vercel.app
// (#immersions); fonts and colours are ours. Content: data/home/ten-things-stack.ts.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { STACK_CARDS, STACK_INTRO, STACK_TITLE } from "@/data/home/ten-things-stack";
import TenThingsCard from "@/components/home/TenThingsCard";
import { uncoverCard } from "@/lib/uncover-card";

// Figures from the cards, stitched into the background. Tetr stitches greetings.
// `top` is px in the heading area, % further down.
const STITCHES = [
  { text: "₹3.38 Cr", left: "5%", top: "120px", turn: -6, size: 54, tone: "#ffffff" },
  { text: "7,000 km", left: "80%", top: "110px", turn: 5, size: 58, tone: "#ffffff" },
  { text: "500+", left: "15%", top: "290px", turn: -3, size: 46, tone: "#de7935" },
  { text: "Demo Day", left: "72%", top: "300px", turn: 4, size: 46, tone: "#ffffff" },
  { text: "150+ VCs", left: "1.5%", top: "32%", turn: -8, size: 50, tone: "#6fc6de" },
  { text: "40%", left: "90%", top: "46%", turn: 6, size: 54, tone: "#edc651" },
  { text: "₹600 Cr+", left: "2%", top: "63%", turn: 4, size: 46, tone: "#de7935" },
  { text: "3x", left: "92%", top: "80%", turn: -4, size: 58, tone: "#6fc6de" },
];

// `embedded` is for use as a section of a longer page (/v1): headings one level
// down, and less space above, as no site header sits over it at the start.
export default function TenThingsStack({ embedded = false }: { embedded?: boolean }) {
  const Title = embedded ? "h2" : "h1";
  const Headline = embedded ? "h3" : "h2";
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // The current card is the last one crossing the middle of the screen (stacked
  // cards overlap there, and the later one is on top).
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = Array.from(section.querySelectorAll(".things-stack__card"));
    const crossing = new Set<number>();
    const cardWatch = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const i = cards.indexOf(entry.target);
          if (entry.isIntersecting) crossing.add(i);
          else crossing.delete(i);
        });
        if (crossing.size) setActive(Math.max(...crossing));
      },
      { rootMargin: "-49% 0px -49% 0px" },
    );
    cards.forEach((card) => cardWatch.observe(card));

    // The stitched figures are sewn in once, when the section arrives.
    const sewWatch = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        sewWatch.disconnect();
        section.classList.add("is-sewn");
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    sewWatch.observe(section);

    return () => {
      cardWatch.disconnect();
      sewWatch.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="ten-things" className={`things-stack${embedded ? " things-stack--embedded" : ""}`} aria-labelledby="things-stack-title">
      <div className="things-stack__sky" aria-hidden="true" />
      <div className="things-stack__stitches" aria-hidden="true">
        {STITCHES.map((s) => (
          <svg key={s.text} className="things-stack__stitch" width="1" height="1" overflow="visible" style={{ left: s.left, top: s.top, rotate: `${s.turn}deg`, "--thread": s.tone } as CSSProperties}>
            <text x="0" y={s.size} fontSize={s.size}>
              {s.text}
            </text>
          </svg>
        ))}
      </div>

      <div className="things-stack__head">
        <Title id="things-stack-title" className="things-stack__title">
          {STACK_TITLE}
        </Title>
        <p className="things-stack__intro">{STACK_INTRO}</p>
      </div>

      <div className="things-stack__body">
        <div className="things-stack__rail" aria-hidden="true">
          <span className="things-stack__blocks">
            <i /> <i /> <i /> <i /> <i /> <i />
          </span>
          <span className="things-stack__count">{STACK_CARDS[active].n}</span>
          <span className="things-stack__labels">
            {STACK_CARDS.map((card, i) => (
              <span key={card.n} className={`things-stack__label${i === active ? " is-on" : ""}`}>
                {card.tag}
              </span>
            ))}
          </span>
        </div>

        <div className="things-stack__cards">
          {STACK_CARDS.map((card, i) => (
            <TenThingsCard key={card.n} card={card} index={i} headline={Headline} onLinkFocus={(e) => uncoverCard(e.currentTarget, i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
