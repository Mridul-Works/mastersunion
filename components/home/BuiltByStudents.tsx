'use client';

// "Built by students": the figures section below Campus Stories (#news) on /v1 (F5,
// picked from the /breathertry trials). A white card after the MU design
// system board's "Programme footer" (Figma wF0di4ebUYvSsMBnFi5oZZ, 1:10223):
// the heading (Galano with the italic Fraunces word and a gradient line that
// draws under it) and a link on the left, the four hero figures 2 x 2 on the
// right, a gradient line along the bottom. On arrival the card rises, the
// figures follow one by one and count up, and the lines draw once
// (useArriveOnce). The full values are in the markup, so they read right
// before hydration and with reduced motion.
import type { CSSProperties } from "react";
import { HERO_PROOF } from "@/data/home/hero-proof";
import { MOTION, useArriveOnce } from "@/lib/arrive-once";

const TITLE = { lead: "Built by", accent: "students" };
// Placeholder link; agree the copy before shipping.
const LINK = { href: "#entrepreneurship", label: "See student startups" };

/** The data's labels are lower case (they followed a figure in a sentence); the card starts them with a capital. */
function sentence(label: string) {
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function GradientStops() {
  return (
    <>
      <stop offset="0" stopColor="#9fdbeb" />
      <stop offset="0.55" stopColor="#f9e8a6" />
      <stop offset="1" stopColor="#f2c49e" />
    </>
  );
}

export default function BuiltByStudents() {
  const rootRef = useArriveOnce<HTMLElement>();

  return (
    <section ref={rootRef} className="built-by" aria-labelledby="built-by-title">
      <div className="built-by__inner">
        <div className="built-by__card built-by-rise">
          <div className="built-by__head">
            <h2 id="built-by-title" className="built-by__title built-by-rise">
              {TITLE.lead}{" "}
              <span className="built-by__title-accent">
                {TITLE.accent}
                <svg className="built-by__title-line" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <defs>
                    <linearGradient id="built-by-title-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="0">
                      <GradientStops />
                    </linearGradient>
                  </defs>
                  <path className="built-by-draw" d="M4 9C60 3 140 2 196 7" pathLength={1} stroke="url(#built-by-title-line)" />
                </svg>
              </span>
            </h2>
            <a href={LINK.href} className="built-by__link">
              {LINK.label}
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <dl className="built-by__list">
            {HERO_PROOF.map((item, i) => (
              <div key={item.label} className="built-by__item built-by-rise" style={{ "--i": i + 1 } as CSSProperties}>
                <dt className="built-by__label">{sentence(item.label)}</dt>
                <dd
                  className="built-by__figure"
                  data-to={item.to}
                  data-pre={item.pre}
                  data-post={item.post}
                  data-delay={(i + 1) * MOTION.stagger}
                >
                  {item.pre}
                  {item.to}
                  {item.post}
                </dd>
              </div>
            ))}
          </dl>

          {/* The gradient border along the bottom edge, round the corners (CSS only). */}
          <span className="built-by__line" aria-hidden="true" />
        </div>
      </div>
      <div className="built-by__bar" aria-hidden="true" />
    </section>
  );
}
