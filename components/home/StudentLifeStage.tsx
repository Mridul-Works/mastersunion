"use client";

// Tabbed stage of the "Student Life" section: three ARIA tabs (roving
// tabindex, arrow / Home / End keys, activation follows focus) and one panel
// per slide. Inactive panels stay in the markup, hidden. No autoplay.
import { useRef, useState, type KeyboardEvent } from "react";
import { STUDENT_LIFE_SLIDES, STUDENT_LIFE_URL } from "@/data/home/student-life";

const TOTAL = String(STUDENT_LIFE_SLIDES.length).padStart(2, "0");

function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}

export default function StudentLifeStage() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    setActive(index);
    tabsRef.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = STUDENT_LIFE_SLIDES.length - 1;
    let next: number;
    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    select(next);
  };

  return (
    <div className="student-life__stage">
      <div className="student-life__bar">
        <div role="tablist" aria-label="Student life" className="student-life__tabs" onKeyDown={onKeyDown}>
          {STUDENT_LIFE_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`student-life-tab-${slide.id}`}
              aria-selected={i === active}
              aria-controls={`student-life-panel-${slide.id}`}
              tabIndex={i === active ? 0 : -1}
              className={`student-life__tab${i === active ? " student-life__tab--active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="student-life__tab-num">{slide.number}</span>
              <span className="student-life__tab-label">{slide.label}</span>
            </button>
          ))}
        </div>
        <p className="student-life__counter" aria-hidden="true">
          <span className="student-life__counter-current">{STUDENT_LIFE_SLIDES[active].number}</span>
          <span className="student-life__counter-sep">/</span>
          {TOTAL}
        </p>
      </div>

      {STUDENT_LIFE_SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          role="tabpanel"
          id={`student-life-panel-${slide.id}`}
          aria-labelledby={`student-life-tab-${slide.id}`}
          hidden={i !== active}
          className="student-life__panel"
        >
          <div className="student-life__frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="student-life__photo" src={slide.image} alt="" loading={i === 0 ? "lazy" : "eager"} fetchPriority="low" decoding="async" />
          </div>
          <div className="student-life__text">
            <p className="student-life__meta">
              <span className="student-life__meta-label">{slide.label}</span>
              <span className="student-life__meta-place">{slide.place}</span>
            </p>
            <h3 className="student-life__slide-title">
              {slide.title}
              <em className="student-life__slide-accent">{slide.titleAccent}</em>
            </h3>
            <p className="student-life__tagline">{slide.tagline}</p>
            <p className="student-life__body">{slide.body}</p>
            <ul role="list" className="student-life__facts" aria-label={`${slide.label} at a glance`}>
              {slide.facts.map((fact) => (
                <li key={fact} className="student-life__fact">
                  {fact}
                </li>
              ))}
            </ul>
            <a className="student-life__cta" href={STUDENT_LIFE_URL}>
              See life at Masters&apos; Union
              <ArrowRight />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
