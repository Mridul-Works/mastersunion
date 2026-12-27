// "A Tuesday on campus". The content is mastersunion.org's student life teaser
// (section.student-life-breather: headline, text, link, hours, one photo); the
// look is this site's own: a compact band on white holding one wide dark
// rounded card, text beside a shaded photo, the hours as an energy chip and
// the link as a white pill.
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
        <div className="tuesday__card">
          <div className="tuesday__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="tuesday__photo" src={TUESDAY_TEASER.image} alt={TUESDAY_TEASER.imageAlt} loading="lazy" decoding="async" />
            <span className="tuesday__shade" aria-hidden="true" />
            <p className="tuesday__hours">{TUESDAY_TEASER.hours}</p>
          </div>
          <div className="tuesday__text">
            <p className="tuesday__eyebrow">Student Life</p>
            <p className="tuesday__label">{TUESDAY_TEASER.label}</p>
            <h2 id="tuesday-title" className="tuesday__title">
              {TUESDAY_TEASER.title}
              <em className="tuesday__title-accent">{TUESDAY_TEASER.titleAccent}</em>
            </h2>
            <p className="tuesday__body">{TUESDAY_TEASER.body}</p>
            <a className="tuesday__cta" href={TUESDAY_TEASER.href}>
              {TUESDAY_TEASER.cta}
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
      <div className="tuesday__bar" aria-hidden="true" />
    </section>
  );
}
