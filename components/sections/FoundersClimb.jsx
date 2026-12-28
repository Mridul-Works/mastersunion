'use client';
import { useEffect } from 'react';
import initFoundersClimb from '@/lib/sections/fj';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/fj.js) fills in and animates it on the client. */
export default function FoundersClimb() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initFoundersClimb(); } catch (err) { console.error('[FoundersClimb] init failed', err); }
  }, []);
  return (
    <section className="fj" id="fj" aria-labelledby="fjTitle">
      {" "}
      <div className="fj__wrap">
        {" "}
        <header className="fj__head">
          {" "}
          <div>
            {" "}
            <p className="fj__label" data-in="">
              <i aria-hidden="true" />
              MU Ventures
            </p>
            {" "}
            <h2 className="fj__title" id="fjTitle">
              <span className="fj__tl">
                <span className="s">
                  Founders
                </span>
              </span>
              {" "}
              <span className="fj__tl">
                <span className="i">
                  in the making.
                </span>
              </span>
            </h2>
            {" "}
            <p className="fj__sub" data-in="" style={{ "--in": "250" }}>
              Every step is a stage. Every tile, a company started here. Climb from a campus idea to venture-backed.
            </p>
            {" "}
          </div>
          {" "}
          <a className="fj__all" href="#" data-in="" style={{ "--in": "350" }}>
            See all ventures
            <i>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
          </a>
          {" "}
        </header>
        {" "}
        <div className="fj__stage">
          {" "}
          <div className="fj__panel" id="fjPanel" role="tabpanel" data-in="" style={{ "--in": "500" }}>
            {" "}
            <div className="fj__pin" id="fjPin">
              {" "}
              <p className="fj__pk">
                <span>
                  Stage
                </span>
                <b id="fjNo">
                  01
                </b>
                <span id="fjOf">
                  / 06
                </span>
              </p>
              {" "}
              <h3 className="fj__pn" id="fjName" />
              {" "}
              <p className="fj__pd" id="fjNote" />
              {" "}
              <ul className="fj__vl" id="fjList" />
              {" "}
            </div>
            {" "}
            <div className="fj__pfoot">
              {" "}
              <div className="fj__stats">
                {" "}
                <p className="fj__stat">
                  <b data-to="30" data-post="+">
                    30+
                  </b>
                  <span>
                    Student startups since 2021
                  </span>
                </p>
                {" "}
                <p className="fj__stat">
                  <b data-to="85" data-pre="₹" data-post=" Cr+">
                    ₹85 Cr+
                  </b>
                  <span>
                    Raised by alumni
                  </span>
                </p>
                {" "}
                <p className="fj__stat">
                  <b data-to="10" data-pre="$" data-post="M">
                    $10M
                  </b>
                  <span>
                    In-house campus fund
                  </span>
                </p>
                {" "}
              </div>
              {" "}
              <div className="fj__ctrl">
                {" "}
                <button className="fj__btn" id="fjPrev" type="button" aria-label="Stage below">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {" "}
                <button className="fj__btn" id="fjNext" type="button" aria-label="Stage above">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {" "}
                <span className="fj__hint">
                  Hover the steps to climb
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="fj__stairs" id="fjStairs" role="tablist" aria-label="Venture stages">
            {" "}
            <svg className="fj__line" aria-hidden="true">
              <path className="fj__base" id="fjBase" />
              <path className="fj__lit" id="fjLit" />
            </svg>
            {" "}
            <span className="fj__glow" id="fjGlow" aria-hidden="true" />
            {" "}
            <span className="fj__dot" id="fjDot" aria-hidden="true" />
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <p className="tt__sr" id="fjLive" aria-live="polite" />
      {" "}
    </section>
  );
}
