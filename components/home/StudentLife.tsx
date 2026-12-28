// "Student Life", content from mastersunion.org #student-life (headline, text,
// three slides: campus, accommodation, clubs). The slides are three photo tiles
// (.photo-tile in shared.css), all visible: campus large on the left, the other
// two stacked on the right. Each slide's long text is in a native <details> at
// the foot of its tile, so this stays a server component with no state.
import type { CSSProperties } from "react";
import { STUDENT_LIFE_SLIDES, STUDENT_LIFE_URL } from "@/data/home/student-life";
import Arrive from "./Arrive";

export default function StudentLife() {
  return (
    <section id="student-life" className="student-life" aria-labelledby="student-life-title">
      <div className="student-life__inner">
        <header className="student-life__head">
          <h2 id="student-life-title" className="student-life__title">
            A campus, a home, and a calendar
            <em className="student-life__title-accent">that never really stops.</em>
          </h2>
          <p className="student-life__lede">
            Classrooms, studios, labs and food court in Gurugram&apos;s business district. Residences sit steps from class. 20+ student-run clubs keep fests, leagues, hackathons and pitch nights running all year.
          </p>
        </header>

        <Arrive className="student-life__stage">
          <ul role="list" className="student-life__grid">
            {STUDENT_LIFE_SLIDES.map((slide, i) => (
              <li key={slide.id} className="photo-tile student-life__tile arrive-rise" style={{ "--i": i } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="photo-tile__img student-life__photo" src={slide.image} alt="" loading="lazy" decoding="async" />
                <div className="student-life__text">
                  <h3 className="photo-tile__title student-life__slide-title">
                    {slide.title} <em className="student-life__slide-accent">{slide.titleAccent}</em>
                  </h3>
                  <p className="photo-tile__label student-life__tagline">{slide.tagline}</p>
                  <ul role="list" className="student-life__facts" aria-label={`${slide.label} at a glance`}>
                    {slide.facts.map((fact) => (
                      <li key={fact} className="student-life__fact">
                        {fact}
                      </li>
                    ))}
                  </ul>
                  <details className="student-life__more">
                    <summary className="student-life__toggle">
                      <span className="student-life__toggle-open">Read more</span>
                      <span className="student-life__toggle-close">Close</span>
                      <span className="student-life__toggle-topic">: {slide.label}</span>
                    </summary>
                    <p className="student-life__body">{slide.body}</p>
                  </details>
                </div>
              </li>
            ))}
          </ul>

          <a className="student-life__cta" href={STUDENT_LIFE_URL}>
            See life at Masters&apos; Union
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Arrive>
      </div>
    </section>
  );
}
