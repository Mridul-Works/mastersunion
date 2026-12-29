"use client";

// "Ten things worth knowing" in one screen, as a ring-bound book: the fact on
// the left page, its photos on the right. Turn pages with the arrows, the page
// corner, the chapter tabs, the arrow keys or a swipe. Below 900px there is one
// page at a time (photo above the text) and it turns on its left edge.
// Every leaf holds the photos of one fact on its front and the text of the next
// on its back; all motion is CSS (ten-things-one.css), React only sets state.
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { CardPhotos, CardStats } from "@/components/home/TenThingsCard";
import TenThingsHead from "@/components/home/TenThingsHead";
import { STACK_CARDS } from "@/data/home/ten-things-stack";

const LAST = STACK_CARDS.length - 1;
const SWIPE = 45; // px

type Open = {
  active: number;
  prev: number;
  /** Facts whose photos have been asked for: opened ones and their neighbours. */
  loaded: ReadonlySet<number>;
};

export default function TenThingsBook({ id = "ten-things" }: { id?: string }) {
  const [{ active, prev, loaded }, setOpen] = useState<Open>({ active: 0, prev: 0, loaded: new Set([0, 1]) });
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const pagesRef = useRef<HTMLDivElement>(null);

  const turnTo = (pick: (now: number) => number) => {
    // The page being left becomes inert and would drop focus to the body, and the
    // arrow keys with it.
    const pages = pagesRef.current;
    if (pages?.contains(document.activeElement)) pages.focus({ preventScroll: true });
    setOpen((now) => {
      const next = Math.min(LAST, Math.max(0, pick(now.active)));
      if (next === now.active) return now;
      return { active: next, prev: now.active, loaded: new Set([...now.loaded, next - 1, next, next + 1]) };
    });
  };
  const step = (dir: 1 | -1) => turnTo((now) => now + dir);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  };

  // Touch only: with a mouse, a sideways drag selects text.
  const onPointerDown = (e: PointerEvent) => {
    swipe.current = e.pointerType === "mouse" || !e.isPrimary ? null : { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent) => {
    const from = swipe.current;
    swipe.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(e.clientY - from.y)) step(dx < 0 ? 1 : -1);
  };

  // When several leaves turn at once (a chapter tab), they follow one another.
  const order = (leaf: number) => {
    const at = active > prev ? leaf - prev - 1 : prev - leaf;
    return at >= 0 && at < Math.abs(active - prev) ? at : 0;
  };

  const page = (kind: "text" | "photos", i: number) => {
    const card = STACK_CARDS[i];
    return (
      <div
        className={`things-book__page things-book__page--${kind}${i < active ? " is-past" : ""}`}
        style={{ "--tone": card.tone, "--i": i, "--order": order(i + 1) } as CSSProperties}
        inert={i !== active}
      >
        {kind === "text" ? (
          <>
            <h3 className="things-stack__headline">{card.headline}</h3>
            <p className="things-stack__text">{card.body}</p>
            {card.note ? <p className="things-stack__aside">{card.note}</p> : null}
            <CardStats card={card} />
            <a className="things-stack__link" href={card.cta.href}>
              {card.cta.label}
              <span aria-hidden="true">→</span>
            </a>
          </>
        ) : (
          <>
            {loaded.has(i) ? <CardPhotos card={card} index={i} /> : null}
            {/* The arrows and tabs do the same for the keyboard. */}
            {i < LAST ? <button type="button" className="things-book__corner" tabIndex={-1} aria-hidden="true" onClick={() => step(1)} /> : null}
          </>
        )}
      </div>
    );
  };

  return (
    <section id={id} className="things-one things-book" aria-labelledby={`${id}-title`} onKeyDown={onKeyDown}>
      <TenThingsHead titleId={`${id}-title`} canPrev={active > 0} canNext={active < LAST} onStep={step} />

      <div className="things-book__stage" style={{ "--tone": STACK_CARDS[active].tone, "--active": active, "--left": LAST - active } as CSSProperties}>
        <div className="things-book__tabs" role="group" aria-label="Go to a chapter">
          {STACK_CARDS.map((card, i) => (
            <button key={card.n} type="button" className="things-book__tab" aria-current={i === active ? "true" : undefined} style={{ "--tone": card.tone } as CSSProperties} onClick={() => turnTo(() => i)}>
              {card.tag}
            </button>
          ))}
        </div>

        <div className="things-book__cover">
          <div ref={pagesRef} className="things-book__pages" tabIndex={-1} role="group" aria-label="Open pages" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipe.current = null)}>
            {page("text", 0)}
            {STACK_CARDS.slice(1).map((card, k) => (
              <div key={card.n} className={`things-book__leaf${k < active ? " is-turned" : ""}`} style={{ "--k": k + 1, "--order": order(k + 1) } as CSSProperties}>
                {page("photos", k)}
                {page("text", k + 1)}
              </div>
            ))}
            {page("photos", LAST)}
            <span className="things-book__rings" aria-hidden="true" />
          </div>
        </div>
        <p className="things-book__status" aria-live="polite">
          {active === prev ? "" : `${active + 1} of ${LAST + 1}: ${STACK_CARDS[active].headline}`}
        </p>
      </div>
    </section>
  );
}
