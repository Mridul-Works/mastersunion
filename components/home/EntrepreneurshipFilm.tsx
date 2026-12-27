'use client';

// The entrepreneurship film card (part of Entrepreneurship.tsx): a wide dark
// card with the studio photo on the right. It opens the film in a dialog; the
// player is in the page only while the dialog is open, so closing stops it.
import { useEffect, useRef, useState } from "react";
import { VENTURES_FILM } from "@/data/home/entrepreneurship";

export default function EntrepreneurshipFilm() {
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
      <button type="button" className="ventures-film" aria-label="Play film: They don't wait for graduation. They launch. They raise. They build." onClick={() => setOpen(true)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ventures-film__still" src={VENTURES_FILM.still} alt={VENTURES_FILM.stillAlt} loading="lazy" decoding="async" />
        <span className="ventures-film__shade" aria-hidden="true" />
        <span className="ventures-film__text">
          <span className="ventures-film__eyebrow">Entrepreneurship · On film</span>
          <span className="ventures-film__title">
            They don&rsquo;t wait for graduation.
            <em className="ventures-film__title-accent">They launch. They raise. They build.</em>
          </span>
          <span className="ventures-film__blurb">A look inside the studios, capital and mentor rooms that take a student idea from first pitch to paying customers.</span>
          <span className="ventures-film__action">
            <span className="ventures-film__play" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
            Play film
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="ventures-film__dialog"
        aria-label="Entrepreneurship film"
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
        <button type="button" className="ventures-film__close" aria-label="Close video" onClick={() => dialogRef.current?.close()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {open ? <video className="ventures-film__player" src={VENTURES_FILM.video} preload="metadata" controls autoPlay playsInline /> : null}
      </dialog>
    </>
  );
}
