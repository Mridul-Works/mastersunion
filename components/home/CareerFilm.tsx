'use client';

// The career podcast card (part of Career.tsx): a wide dark card with the
// podcast still on the right. It opens the film in a dialog; the player is in
// the page only while the dialog is open, so closing stops it.
import { useEffect, useRef, useState } from "react";
import { CAREER_FILM } from "@/data/home/career";

export default function CareerFilm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pressedBackdrop = useRef(false);
  const openedAt = useRef(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      openedAt.current = performance.now();
      dialog.showModal();
    }
  }, [open]);

  return (
    <>
      <button type="button" className="career-film" aria-label="Watch the podcast: How Masters' Union prepares students for top 1% placements" onClick={() => setOpen(true)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="career-film__still" src={CAREER_FILM.still} alt="" loading="lazy" decoding="async" />
        <span className="career-film__shade" aria-hidden="true" />
        <span className="career-film__text">
          <span className="career-film__eyebrow">Career Series · On film</span>
          <span className="career-film__title">
            How Masters&rsquo; Union prepares students for <em className="career-film__title-accent">top 1% placements</em>
          </span>
          <span className="career-film__blurb">Recruiter access, live industry projects and year-round career coaching: the placement engine, explained in full.</span>
          <span className="career-film__action">
            <span className="career-film__play" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
            Watch the podcast
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="career-film__dialog"
        aria-label="Placements podcast"
        onClose={() => setOpen(false)}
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
        <button type="button" className="career-film__close" aria-label="Close video" onClick={() => dialogRef.current?.close()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {open ? (
          <iframe
            className="career-film__player"
            src={`https://www.youtube-nocookie.com/embed/${CAREER_FILM.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title="How Masters' Union prepares students for top 1% placements"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : null}
      </dialog>
    </>
  );
}
