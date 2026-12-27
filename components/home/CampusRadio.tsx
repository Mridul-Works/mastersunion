'use client';

// "Campus Radio": podcast episodes. The content is mastersunion.org
// #campus-radio (MU / 05, the headline, the line under it, five episodes and
// the link to all episodes); the look is this site's own, after the Masters'
// Union admissions graphics: ink sheet, bold headline over an italic serif
// line, a sideways rail of rounded poster cards with round arrows and a
// counter. A card opens its episode in a dialog.
import { useEffect, useRef, useState } from "react";
import { useRail } from "@/lib/use-rail";
import { CAMPUS_RADIO_URL, RADIO_EPISODES, type RadioEpisode } from "@/data/home/campus-radio";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function CampusRadio() {
  const { railRef, canScrollPrev, canScrollNext, scrollBy } = useRail({ distance: 0.8, maxDistance: 600 });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [episode, setEpisode] = useState<RadioEpisode | null>(null);
  const [current, setCurrent] = useState(0);
  const openedAt = useRef(0);
  const pressedBackdrop = useRef(false);

  // The counter shows the card nearest the rail's start edge (the last one
  // once the rail is scrolled to its end).
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const cards = Array.from(rail.children) as HTMLElement[];
      if (!cards.length) return;
      const start = rail.scrollLeft + parseFloat(getComputedStyle(rail).paddingLeft);
      let nearest = 0;
      cards.forEach((card, i) => {
        if (Math.abs(card.offsetLeft - start) < Math.abs(cards[nearest].offsetLeft - start)) nearest = i;
      });
      if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 3 && rail.scrollLeft > 3) nearest = cards.length - 1;
      setCurrent(nearest);
    };
    const frame = window.requestAnimationFrame(update);
    rail.addEventListener("scroll", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", update);
    };
  }, [railRef]);

  // The player is only in the page while the dialog is open, so closing stops it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (episode && dialog && !dialog.open) {
      openedAt.current = performance.now();
      dialog.showModal();
    }
  }, [episode]);

  return (
    <section id="campus-radio" className="radio" aria-labelledby="radio-title" data-header-tone="dark">
      <div className="radio__inner">
        <div className="radio__head">
          <div>
            <p className="radio__eyebrow">MU / 05</p>
            <h2 id="radio-title" className="radio__title">
              Campus Radio
              <em className="radio__title-accent">Candid campus conversations with the people building India Inc.</em>
            </h2>
          </div>
          <div className="radio__nav">
            <button type="button" className="radio__nav-btn" aria-label="Previous episodes" disabled={!canScrollPrev} onClick={() => scrollBy(-1)}>
              <Chevron dir="left" />
            </button>
            <p className="radio__counter">
              <strong className="radio__counter-current">{pad(current + 1)}</strong> / {pad(RADIO_EPISODES.length)}
            </p>
            <button type="button" className="radio__nav-btn" aria-label="Next episodes" disabled={!canScrollNext} onClick={() => scrollBy(1)}>
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <div ref={railRef} className="radio__rail">
          {RADIO_EPISODES.map((item) => (
            <button key={item.youtubeId} type="button" className="radio__card" aria-label={`Play: ${item.title}, with ${item.name}, ${item.role}, ${item.company}`} onClick={() => setEpisode(item)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="radio__poster" src={item.poster} alt="" loading="lazy" decoding="async" />
              <span className="radio__shade" aria-hidden="true" />
              <span className="radio__tag">Campus Radio</span>
              <span className="radio__text">
                <span className="radio__play" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
                  </svg>
                </span>
                <span className="radio__company">{item.company}</span>
                <span className="radio__name">{item.name}</span>
                <span className="radio__role">{item.role}</span>
                <span className="radio__episode-title">{item.title}</span>
              </span>
            </button>
          ))}
        </div>

        <a className="radio__all" href={CAMPUS_RADIO_URL}>
          View all episodes
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>

      <dialog
        ref={dialogRef}
        className="radio__dialog"
        aria-label={episode ? episode.title : "Episode"}
        onClose={() => setEpisode(null)}
        onPointerDown={(event) => {
          pressedBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          // Close on a click that both starts and ends on the backdrop, but not
          // on the second half of the double click that opened the dialog.
          const onBackdrop = event.target === event.currentTarget && pressedBackdrop.current;
          if (onBackdrop && performance.now() - openedAt.current > 300) event.currentTarget.close();
        }}
      >
        <button type="button" className="radio__close" aria-label="Close video" onClick={() => dialogRef.current?.close()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {episode ? (
          <iframe
            className="radio__player"
            src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={`${episode.name}: ${episode.title}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : null}
      </dialog>
    </section>
  );
}
