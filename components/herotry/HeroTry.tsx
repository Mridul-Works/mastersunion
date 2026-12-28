'use client';

// Trial hero for /herotry, after an agency portfolio reference: one inset,
// rounded dark frame under the site header, the dusk campus photo graded dark with the building centred, a huge
// white headline at the bottom left and a small white card at the bottom
// right holding the campus film (muted, looped) and the Apply button. Both
// sit on the frame's inner padding, so their bottoms line up.
// The film plays only while on screen and never autoplays with reduced
// motion. Styles: app/styles/herotry/hero-try.css.
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "@/app/styles/herotry/hero-try.css";

gsap.registerPlugin(useGSAP);

const APPLY_URL = "https://mastersunion.org/applications_center";
const FILM_SRC = "https://files.mastersunion.link/uploads/25052026/v1/campusFilm.mp4";
const FILM_POSTER = "https://images.mastersunion.link/uploads/24042026/v1/thumbnail.webp";
const HERO_PHOTO = "/assets/hero/hero-building.webp";

export default function HeroTry() {
  // Fetch the photo first, from a preload link in the server-rendered <head>.
  preload(HERO_PHOTO, { as: "image", fetchPriority: "high" });

  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // Play while at least a quarter of the film is on screen; pause otherwise.
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) film.play().catch(() => {});
        else film.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(film);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const film = video.current;
    if (!film) return;
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  };

  const toggleSound = () => {
    const film = video.current;
    if (!film) return;
    film.muted = !film.muted;
    setMuted(film.muted);
    if (!film.muted && film.paused) film.play().catch(() => {});
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero-try__frame", { scale: 0.96, autoAlpha: 0, duration: 1.4 })
          .from(".hero-try__photo", { scale: 1.12, duration: 2.4 }, 0)
          .from(".hero-try__line", { yPercent: 100, duration: 1.3, stagger: 0.1 }, 0.35)
          .from(".hero-try__card", { y: 24, autoAlpha: 0, duration: 1.1 }, 0.65);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-try" aria-labelledby="hero-try-title">
      <div className="hero-try__frame">
        <div className="hero-try__media" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero-try__photo"
            src={HERO_PHOTO}
            alt=""
            width={2000}
            height={1611}
            decoding="async"
            draggable={false}
            fetchPriority="high"
          />
        </div>

        <div className="hero-try__foot">
          <div className="hero-try__copy">
            <h1 id="hero-try-title" className="hero-try__title">
              <span className="hero-try__mask">
                <span className="hero-try__line">Learn by</span>
              </span>
              <span className="hero-try__mask">
                <span className="hero-try__line">
                  doing.
                </span>
              </span>
            </h1>
          </div>

          <figure className="hero-try__card">
            <div className="hero-try__thumb">
              <video
                ref={video}
                className="hero-try__video"
                src={FILM_SRC}
                poster={FILM_POSTER}
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                aria-label="Campus film"
              />
              <button type="button" className="hero-try__thumb-btn" onClick={togglePlay} aria-label={playing ? "Pause film" : "Play film"}>
                {playing ? (
                  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M3 2v8M9 2v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                    <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
                  </svg>
                )}
              </button>
            </div>
            <figcaption className="hero-try__card-body">
              <span className="hero-try__card-title">Campus film</span>
              <span className="hero-try__card-sub">Life inside the Union</span>
              <span className="hero-try__card-actions">
                <a href={APPLY_URL} className="hero-try__apply">
                  <span aria-hidden="true">+</span> Apply now
                </a>
                <button type="button" className="hero-try__sound" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
                  {muted ? (
                    <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                      <path d="M2 5h2.5L8 2v10L4.5 9H2z" fill="currentColor" />
                      <path d="M10 5l3 4M13 5l-3 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                      <path d="M2 5h2.5L8 2v10L4.5 9H2z" fill="currentColor" />
                      <path d="M10 4.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
