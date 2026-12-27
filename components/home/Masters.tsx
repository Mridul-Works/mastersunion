'use client';

// "Masters": masterclass videos. The content is mastersunion.org #masters
// (500+ Masters, the headline, the short text and ten video cards); the look
// is this site's own, after the Masters' Union admissions graphics: grey sheet,
// bold headline over an italic serif line, a coloured stat chip, tall rounded
// dark photo cards with a serif title under each, and the three-colour bar.
// A card opens its video in a dialog (YouTube, or a file from the MU CDN).
import { useEffect, useRef, useState } from "react";
import { useRail } from "@/lib/use-rail";
import { MASTER_VIDEOS, type MasterVideo } from "@/data/home/masters";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export default function Masters() {
  const { railRef, canScrollPrev, canScrollNext, scrollBy } = useRail({ distance: 0.8, maxDistance: 600 });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [video, setVideo] = useState<MasterVideo | null>(null);
  const openedAt = useRef(0);
  const pressedBackdrop = useRef(false);

  // The player is only in the page while the dialog is open, so closing stops it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (video && dialog && !dialog.open) {
      openedAt.current = performance.now();
      dialog.showModal();
    }
  }, [video]);

  return (
    <section id="masters" className="masters" aria-labelledby="masters-title">
      <div className="masters__inner">
        <div className="masters__intro">
          <p className="masters__chip">
            <strong className="masters__chip-value">500+</strong>
            <span className="masters__chip-label">Masters</span>
          </p>
          <h2 id="masters-title" className="masters__title">
            Built by Scholars,
            <em className="masters__title-accent">Led by Industry Practitioners</em>
          </h2>
          <p className="masters__lede">
            At Masters&rsquo; Union University, your classroom is powered by Ivy League academics and global business leaders, from Harvard to McKinsey, from Wharton to Google. Our Masters don&rsquo;t just teach the playbook. They wrote it.
          </p>
          <div className="masters__nav">
            <button type="button" className="masters__nav-btn" aria-label="Previous videos" disabled={!canScrollPrev} onClick={() => scrollBy(-1)}>
              <Chevron dir="left" />
            </button>
            <button type="button" className="masters__nav-btn" aria-label="Next videos" disabled={!canScrollNext} onClick={() => scrollBy(1)}>
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <div ref={railRef} className="masters__rail">
          {MASTER_VIDEOS.map((item) => (
            <button key={item.title} type="button" className="masters__card" aria-label={`Play: ${item.title}, ${item.tag}`} onClick={() => setVideo(item)}>
              <span className="masters__frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="masters__thumb" src={item.thumb} alt="" loading="lazy" decoding="async" />
                <span className="masters__play" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
                  </svg>
                </span>
              </span>
              <span className="masters__tag">{item.tag}</span>
              <span className="masters__card-title">{item.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="masters__bar" aria-hidden="true" />

      <dialog
        ref={dialogRef}
        className="masters__dialog"
        aria-label={video ? video.title : "Video"}
        onClose={() => setVideo(null)}
        onPointerDown={(event) => {
          pressedBackdrop.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself. It must
          // also have started there (not a drag out of the player), and not be
          // the second half of the double click that opened the dialog.
          const onBackdrop = event.target === event.currentTarget && pressedBackdrop.current;
          if (onBackdrop && performance.now() - openedAt.current > 300) event.currentTarget.close();
        }}
      >
        <button type="button" className="masters__close" aria-label="Close video" onClick={() => dialogRef.current?.close()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {video ? (
          video.kind === "youtube" ? (
            <iframe
              className="masters__player"
              src={`https://www.youtube-nocookie.com/embed/${video.src}?autoplay=1&rel=0&playsinline=1`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video className="masters__player" src={video.src} controls autoPlay playsInline />
          )
        ) : null}
      </dialog>
    </section>
  );
}
