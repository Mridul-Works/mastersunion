'use client';

// "Campus Radio": podcast episodes, content from mastersunion.org #campus-radio
// (headline, the line under it, five episodes, the link to all episodes). A
// dark mosaic of poster tiles (.photo-tile in shared.css): all five are visible,
// one row on desktop, and a tile opens its episode in a dialog. Tile sizes and
// photo crops are by position in campus-radio.css, so they follow the order in
// data/home/campus-radio.ts. The section is dark, so it sets data-header-tone.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Arrive from "./Arrive";
import { CAMPUS_RADIO_URL, RADIO_EPISODES, type RadioEpisode } from "@/data/home/campus-radio";

export default function CampusRadio() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [episode, setEpisode] = useState<RadioEpisode | null>(null);
  const openedAt = useRef(0);
  const pressedBackdrop = useRef(false);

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
        <Arrive className="radio__layout">
          <h2 id="radio-title" className="radio__title">
            Campus Radio
            <em className="radio__title-accent">Candid campus conversations with the people building India Inc.</em>
          </h2>

          <a className="radio__all" href={CAMPUS_RADIO_URL}>
            <span className="radio__all-text">
              View all episodes
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>

          <ul role="list" className="radio__grid">
            {RADIO_EPISODES.map((item, i) => (
              <li key={item.youtubeId} className="radio__item arrive-rise" style={{ "--i": i } as CSSProperties}>
                <button type="button" className="photo-tile radio__tile" aria-label={`Play: ${item.title}, with ${item.name}, ${item.role}, ${item.company}`} onClick={() => setEpisode(item)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="photo-tile__img radio__poster" src={item.poster} alt="" loading="lazy" decoding="async" />
                  <span className="radio__play" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
                    </svg>
                  </span>
                  <span className="photo-tile__title radio__name">{item.name}</span>
                  <span className="photo-tile__label">
                    {item.role}, {item.company}
                  </span>
                  <span className="radio__episode-title">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </Arrive>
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
