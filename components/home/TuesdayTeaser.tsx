// "A Tuesday on campus". The content is mastersunion.org's student life teaser
// (section.student-life-breather: headline, text, link, hours, one photo); the
// look is this site's own: one wide dark photo tile on white (.photo-tile in
// shared.css), the hours and heading at the bottom left, the text and a white
// pill link at the bottom right, all stacked at the foot on smaller screens.
import type { CSSProperties } from "react";
import Arrive from "@/components/home/Arrive";
import { TUESDAY_TEASER } from "@/data/home/student-life";

function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}

export default function TuesdayTeaser() {
  return (
    <section id="tuesday" className="tuesday" aria-labelledby="tuesday-title">
      <div className="tuesday__inner">
        <Arrive>
          <div className="photo-tile tuesday__tile arrive-rise">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="photo-tile__img tuesday__photo" src={TUESDAY_TEASER.image} alt={TUESDAY_TEASER.imageAlt} loading="lazy" decoding="async" />
            <div className="tuesday__copy">
              <div className="arrive-rise" style={{ "--i": 1 } as CSSProperties}>
                <p className="tuesday__hours">{TUESDAY_TEASER.hours}</p>
                <h2 id="tuesday-title" className="tuesday__title">
                  {TUESDAY_TEASER.title}{" "}
                  <em className="tuesday__title-accent">{TUESDAY_TEASER.titleAccent}</em>
                </h2>
              </div>
              <div className="arrive-rise" style={{ "--i": 2 } as CSSProperties}>
                <p className="tuesday__body">{TUESDAY_TEASER.body}</p>
                <a className="tuesday__cta" href={TUESDAY_TEASER.href}>
                  {TUESDAY_TEASER.cta}
                  <ArrowRight />
                </a>
              </div>
            </div>
          </div>
        </Arrive>
      </div>
    </section>
  );
}
