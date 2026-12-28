'use client';
import { useEffect } from 'react';
import initFaculty from '@/lib/sections/fa';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/fa.js) fills in and animates it on the client. */
export default function Faculty() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initFaculty(); } catch (err) { console.error('[Faculty] init failed', err); }
  }, []);
  return (
    <section className="fa" id="fa" aria-labelledby="faTitle">
      {" "}
      <div className="fa__pin">
        {" "}
        <div className="fa__in">
          {" "}
          <header className="fa__head">
            {" "}
            <div>
              {" "}
              <p className="fa__label" data-in="">
                <i aria-hidden="true" />
                Faculty model
              </p>
              {" "}
              <h2 className="fa__title" id="faTitle">
                <span className="fa__tl">
                  <span className="s">
                    Taught by people who
                  </span>
                </span>
                {" "}
                <span className="fa__tl">
                  <span className="i">
                    actually did it.
                  </span>
                </span>
              </h2>
              {" "}
            </div>
            {" "}
            <p className="fa__lede" data-in="" style={{ "--in": "250" }}>
              Every programme runs on the same mix: operators running businesses today, full-time faculty with doctorates, and professors visiting from the world's best schools.
            </p>
            {" "}
          </header>
          {" "}
          <div className="fa__stage">
            {" "}
            <div className="fa__meta" data-in="" style={{ "--in": "300" }}>
              {" "}
              <p className="fa__kick">
                <b className="fa__sw" id="faIdx">
                  <span>
                    01
                  </span>
                </b>
                / 03
                <i aria-hidden="true" />
                Share of teaching
              </p>
              {" "}
              <p className="fa__big" aria-hidden="true">
                <span className="fa__odo">
                  <span className="fa__col" id="faD0" style={{ "--d": "4" }} />
                </span>
                <span className="fa__odo">
                  <span className="fa__col" id="faD1" style={{ "--d": "0" }} />
                </span>
                <sup>
                  %
                </sup>
              </p>
              {" "}
              <h3 className="fa__gn fa__sw" id="faGn">
                <span>
                  Industry practitioners
                </span>
              </h3>
              {" "}
              <p className="fa__gd fa__sw" id="faGd">
                <span>
                  Founders, CEOs and operators teaching what they are running right now.
                </span>
              </p>
              {" "}
              <dl className="fa__facts">
                {" "}
                <div>
                  <dt>
                    Faculty
                  </dt>
                  <dd>
                    500+
                  </dd>
                </div>
                {" "}
                <div>
                  <dt>
                    PhDs
                  </dt>
                  <dd>
                    60+
                  </dd>
                </div>
                {" "}
                <div>
                  <dt>
                    Global schools
                  </dt>
                  <dd>
                    12
                  </dd>
                </div>
                {" "}
              </dl>
              {" "}
              <div className="fa__mix" id="faMix" role="tablist" aria-label="The 40 / 30 / 30 faculty model" />
              {" "}
              <div className="fa__foot">
                {" "}
                <a className="fa__cta" href="#">
                  Meet all 500+ faculty
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </i>
                </a>
                {" "}
                <p className="fa__hint" aria-hidden="true">
                  <i />
                  Scroll
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="fa__sets" id="faSets" data-dir="1" data-in="" style={{ "--in": "150" }} />
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <p className="tt__sr" id="faLive" aria-live="polite" />
      {" "}
    </section>
  );
}
