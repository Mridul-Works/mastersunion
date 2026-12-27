'use client';

// Campus film under the homepage hero, ported from mu-new-theme-next
// (EvalView.jsx: #mob-video, #home-video-card, #home-scroll-spacer and their
// inline scripts). Phones (<=768px) and reduced motion get an inline 16:9 player.
// Desktop gets a fixed card that starts in the hero's bottom-right corner and is
// scrubbed to the centre of the screen, then off the top, while a black spacer
// scrolls past and draws the squiggle at its foot.
//
// The film is a large file: preload="none", and it only plays (and so only
// downloads) while at least 25% of it is on screen.
import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FILM_SRC = "https://files.mastersunion.link/uploads/25052026/v1/campusFilm.mp4";
const FILM_POSTER = "https://images.mastersunion.link/uploads/24042026/v1/thumbnail.webp";
const SCRUB_QUERY = "(min-width: 769px) and (prefers-reduced-motion: no-preference)";

function safePlay(video: HTMLVideoElement) {
  video.play().catch(() => {});
}

/** Plays while in view, pauses out of view, re-mutes when under 60% visible. */
function useFilm(videoRef: RefObject<HTMLVideoElement | null>) {
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let inView = false;
    const playIfVisible = () => {
      if (inView) safePlay(video);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        if (inView) safePlay(video);
        else if (!video.paused) video.pause();
        if (entry.intersectionRatio < 0.6 && !video.muted) {
          video.muted = true;
          setMuted(true);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.6, 0.75, 1] },
    );
    observer.observe(video);
    const onPlaying = () => setPlaying(true);
    const onVisibility = () => {
      if (!document.hidden) playIfVisible();
    };
    video.addEventListener("canplay", playIfVisible);
    video.addEventListener("playing", onPlaying);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", playIfVisible);
      video.removeEventListener("playing", onPlaying);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [videoRef]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.paused) safePlay(video);
  };

  return { muted, playing, toggleMute };
}

function FilmPlayer({ variant }: { variant: "inline" | "card" }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { muted, playing, toggleMute } = useFilm(videoRef);

  return (
    <div className={`home-film__inner${playing ? " home-film__inner--playing" : ""}`}>
      {variant === "card" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="home-film__thumb" src={FILM_POSTER} width={716} height={344} alt="" />
      )}
      <video
        ref={videoRef}
        className="home-film__video"
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        poster={FILM_POSTER}
        aria-label="Masters' Union campus film"
      >
        <source src={FILM_SRC} type="video/mp4" />
      </video>
      <button
        type="button"
        className={`home-film__mute${variant === "card" ? " home-film__mute--hover" : ""}`}
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
      >
        {muted ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
            <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <span className="home-film__caption">Explore our campus</span>
    </div>
  );
}

export default function CampusFilm() {
  const rootRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(SCRUB_QUERY, () => {
        const card = cardRef.current;
        const spacer = spacerRef.current;
        if (!card || !spacer) return;

        // Start: 380x214 in the hero's bottom-right corner. End: up to 72% of the
        // viewport (max 1240px wide), 16:9, 100px from the top.
        const geometry = () => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const container = document.querySelector(".home-hero__container");
          const right = container ? container.getBoundingClientRect().right : vw;
          const startW = 380;
          const startH = 214;
          const endH = Math.min(Math.min(vw * 0.72, 1240) / (16 / 9), vh - 180);
          const endW = endH * (16 / 9);
          return {
            start: { left: right - startW, top: vh - startH - 80, width: startW, height: startH },
            end: { left: (vw - endW) / 2, top: 100, width: endW, height: endH },
          };
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: spacer,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          card,
          {
            left: () => geometry().start.left,
            top: () => geometry().start.top,
            width: () => geometry().start.width,
            height: () => geometry().start.height,
          },
          {
            left: () => geometry().end.left,
            top: () => geometry().end.top,
            width: () => geometry().end.width,
            height: () => geometry().end.height,
            duration: 1,
          },
          0,
        )
          .fromTo(".home-film__card .home-film__caption", { fontSize: 12 }, { fontSize: 15, duration: 1 }, 0)
          .fromTo(".home-film__card .home-film__video", { scale: 1.15 }, { scale: 1, duration: 1 }, 0);

        const path = rootRef.current?.querySelector<SVGPathElement>(".home-film__path");
        if (path) {
          const length = path.getTotalLength();
          tl.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length * 0.5 },
            { strokeDashoffset: 0, duration: 1 },
            0,
          );
        }

        tl.to(card, { top: () => -geometry().end.height - 20, duration: 1 }, 1);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="home-film" data-header-tone="dark">
      <div className="home-film__inline">
        <FilmPlayer variant="inline" />
      </div>
      <div ref={spacerRef} className="home-film__spacer" aria-hidden="true">
        <svg className="home-film__squiggle" width="1440" height="667" viewBox="0 0 1440 667" fill="none">
          <path
            className="home-film__path"
            opacity="0.5"
            d="M-344.907 298.747C-328.059 287.295 -306.33 281.014 -287.891 272.935C-198.347 233.7 -111.82 188.859 -25.9171 142.586C25.4051 114.94 76.7956 88.0822 129.898 63.8596C130.116 63.7605 160.437 47.7218 157.399 56.3742C148.969 80.3831 130.531 105.351 118.582 127.357C64.9114 226.197 9.66577 324.253 -45.7872 422.127C-81.4049 484.992 -118.839 546.831 -154.298 609.779C-166.144 630.806 -179.679 650.016 -148.139 625.524C27.682 488.989 192.947 338.582 363.469 195.758C399.378 165.681 435.965 133.442 477.238 110.321C497.56 98.9362 483.23 123.403 478.975 131.228C464.017 158.74 446.934 185.159 429.995 211.503C422.005 223.929 386.483 270.739 427.349 242.477C505.141 188.678 574.224 123.467 652.515 70.3125C673.094 56.3403 701.119 37.5904 726.751 31.3367C782.602 17.7101 722.997 112.652 720.857 117.032C674.189 212.522 621.036 304.849 574.509 400.445C573.271 402.99 551.305 449.014 549.739 455.166C541.377 488.006 587.569 474.494 601.567 470.911C672.116 452.854 732.518 413.114 793.74 376.182C798.707 373.186 859.38 331.468 843.253 364.309C829.643 392.026 808.726 416.506 791.101 441.744C788.996 444.758 750.422 500.201 772.032 487.173C853.179 438.251 923.174 365.785 995.022 305.2C1056.76 253.139 1118.39 200.401 1184.12 153.168C1187.89 150.464 1218.64 124.373 1212.43 148.006C1203.25 182.961 1178.85 213.204 1165.43 246.607C1151.8 280.527 1157.46 298.907 1198.39 299.263C1262.43 299.82 1325.55 282.089 1388.2 271.903C1407.33 268.791 1445.42 259.283 1459.39 279.904C1475.34 303.451 1452.69 338.245 1448.21 361.727C1429.24 461.273 1826.7 302.298 1861.29 289.455"
            stroke="#171717"
            strokeWidth="60"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div ref={cardRef} className="home-film__card">
        <FilmPlayer variant="card" />
      </div>
    </div>
  );
}
