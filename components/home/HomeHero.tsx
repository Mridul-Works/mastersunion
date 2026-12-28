'use client';

// Homepage hero, taken from the `pooja` branch (components/sections/Hero.jsx,
// lib/sections/hero.js, and the hero rules of styles/sections/base.css,
// styles/theme.css and styles/components/buttons.css). One full-screen photo of
// the campus building, graded three ways and cross-faded through a day
// (morning, afternoon, evening); office windows light up as evening comes; the
// four figures count up once; dragging the photo makes it wobble like jelly.
// The photo's own sky is cut away and a drawn sky shows in its place: a
// gradient per time of day (cross-faded with the photo) and drifting clouds
// made from SVG fractal noise (the two heroCloud filters below). The hero is
// light: dark text on the sky, and the site header keeps its light style over
// it (no data-header-tone).
// The markup below is the server-rendered shell: lib/home-hero.js fills it in
// and animates it on the client, and finds its parts by these ids and classes,
// so they keep the source's names. Styles: app/styles/home/hero.css, every rule
// scoped under .hero. The figures and the moments' copy are the source's.
import { useEffect } from "react";
import { preload } from "react-dom";
import initHero from "@/lib/home-hero";

const APPLY_URL = "https://mastersunion.org/applications_center";
// The building photo with its sky cut away (transparent); the sky is a gradient in hero.css.
const HERO_PHOTO = "/assets/hero/hero-building-cutout.webp";

const LOOKS = ["morning", "noon", "evening"] as const;

// The cloud decks. freq: noise scale (x, y; smaller is bigger clouds), gain / cut:
// how hard the noise is cut into cloud and how much sky is left, depth: how round they look.
const CLOUDS = [
  { id: "heroCloudA", freq: "0.0032 0.0075", seed: 11, gain: 3.4, cut: -1.62, depth: 11 },
  { id: "heroCloudB", freq: "0.0036 0.008", seed: 47, gain: 3.4, cut: -1.66, depth: 11 },
  { id: "heroCloudFar", freq: "0.006 0.02", seed: 23, gain: 3, cut: -1.5, depth: 5 },
];

const PROOF = [
  { to: 593, pre: "₹", post: " Cr", label: "portfolio value" },
  { to: 30, post: "+", label: "startups incubated" },
  { to: 5, pre: "₹", post: " Cr", label: "student-run fund" },
  { to: 6, label: "on Shark Tank India" },
];

export default function HomeHero() {
  // Fetch the building photo first: a <link rel="preload"> in the server-rendered
  // <head> starts it before the CSS, fonts, scripts and images further down.
  preload(HERO_PHOTO, { as: "image", fetchPriority: "high" });

  useEffect(() => {
    // A failing hero must not take the rest of the page down with it.
    try {
      initHero();
    } catch (err) {
      console.error("[HomeHero] init failed", err);
    }

    // The glass button's light pools from where the cursor is (the source's ButtonFx).
    const track = (event: PointerEvent) => {
      const button = event.target instanceof Element ? event.target.closest<HTMLElement>(".hero .mu-btn--glass") : null;
      if (!button) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty("--x", `${event.clientX - rect.left}px`);
      button.style.setProperty("--y", `${event.clientY - rect.top}px`);
    };
    document.addEventListener("pointerover", track);
    document.addEventListener("pointermove", track, { passive: true });
    return () => {
      document.removeEventListener("pointerover", track);
      document.removeEventListener("pointermove", track);
    };
  }, []);

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      {/* The sky behind the building and the copy: one gradient per time of day, two cloud decks, a colour veil for dawn and dusk. */}
      <div className="sky" aria-hidden="true">
        <div className="sky__tones">
          {LOOKS.map((look) => (
            <div key={look} className={`sky__tone sky__tone--${look}`} />
          ))}
        </div>
        <div className="sky__clouds sky__clouds--far">
          <div className="sky__drift sky__drift--far" />
        </div>
        <div className="sky__clouds sky__clouds--near">
          <div className="sky__drift sky__drift--a" />
          <div className="sky__drift sky__drift--b" />
        </div>
        <div className="sky__veil sky__veil--morning" data-k={0} />
        <div className="sky__veil sky__veil--evening" data-k={2} />
      </div>

      <div className="jelly" id="jelly">
        <div className="stage" id="stage">
          <div className="zoom">
            {/* The same photo three times, each graded for a time of day. Only the last carries the alt text. */}
            {LOOKS.map((look, i) => (
              <div key={look} className={`look look--${look}`} data-k={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_PHOTO}
                  alt={i === LOOKS.length - 1 ? "The Masters' Union campus building in Gurugram" : ""}
                  width={2000}
                  height={1611}
                  decoding="async"
                  draggable={false}
                  fetchPriority={i === 0 ? "high" : undefined}
                />
                <div className="tint" />
                <div className="sun" />
              </div>
            ))}

            <svg className="svg" viewBox="0 0 2000 1611" aria-hidden="true">
              <defs>
                <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="1.8" />
                </filter>
              </defs>
              <g id="gWins" />
            </svg>
          </div>
        </div>
      </div>

      <div className="shade" aria-hidden="true" />
      <div className="sheet" aria-hidden="true" />

      {/* The warp used while the photo is being dragged, and the cloud filters for the sky. */}
      <svg className="hero__defs" width="0" height="0" aria-hidden="true" focusable="false">
        {/* Clouds: fractal noise cut to a soft shape, lit from the upper left so each
            cloud has a bright top and a blue-grey underside. The element's own paint is ignored. */}
        {CLOUDS.map((c) => (
          <filter key={c.id} id={c.id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency={c.freq} numOctaves={5} seed={c.seed} result="noise" />
            <feColorMatrix in="noise" type="matrix" values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${c.gain} 0 0 0 ${c.cut}`} result="shape" />
            {/* A little blur before lighting, so the fine grain of the noise does not read as crumpled paper. */}
            <feGaussianBlur in="shape" stdDeviation={2.5} result="soft" />
            <feDiffuseLighting in="soft" surfaceScale={c.depth} diffuseConstant={1.05} lightingColor="#fff" result="lit">
              <feDistantLight azimuth={250} elevation={52} />
            </feDiffuseLighting>
            <feColorMatrix in="lit" type="matrix" values="0.45 0 0 0 0.6  0.42 0 0 0 0.64  0.36 0 0 0 0.71  0 0 0 1 0" result="tone" />
            <feComposite in="tone" in2="shape" operator="in" />
          </filter>
        ))}
        <filter id="jellyF" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence id="jellyN" type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap id="jellyD" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="fg">
        <div className="proof" id="proof" role="group" aria-label="Masters' Union in numbers">
          {PROOF.map((item) => (
            <div key={item.label}>
              <b data-to={item.to} data-pre={item.pre} data-post={item.post}>
                {item.pre}
                {item.to}
                {item.post}
              </b>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="copy" id="copy">
          <h1 id="hero-title" className="reveal">
            <span className="l">Learn by </span>
            <span className="d">doing.</span>
          </h1>
          <p className="lede reveal">
            You don&rsquo;t study business here. <b>You run one.</b> Watch the building through a day: behind every window, someone is doing the job.
          </p>
          <div className="cta reveal">
            <a href={APPLY_URL} className="mu-btn mu-btn--apply">
              Apply now
              <span className="mu-btn__i">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                  <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a href="#doors" className="mu-btn mu-btn--glass">
              Explore programmes
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
