'use client';
import { useEffect } from 'react';
import initDayAtMU from '@/lib/sections/dy';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/dy.js) fills in and animates it on the client. */
export default function DayAtMU() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initDayAtMU(); } catch (err) { console.error('[DayAtMU] init failed', err); }
  }, []);
  return (
    <section className="dy" id="dy" aria-labelledby="dyTitle" aria-roledescription="carousel">
      {" "}
      <div className="dy__pin">
        {" "}
        <div className="dy__wheel" id="dyWheel" aria-hidden="true">
          {" "}
          <div className="dy__rot" id="dyRot">
            {" "}
            <svg viewBox="0 0 1000 1000">
              <circle className="dy__face" cx="500" cy="500" r="280" />
              <circle className="dy__track" cx="500" cy="500" r="400" />
              <g id="dyTicks" />
            </svg>
            {" "}
          </div>
          {" "}
          <svg className="dy__fixed" id="dyFixed" viewBox="0 0 1000 1000">
            <path className="dy__arc" d="M979 424.1A485 485 0 0 1 979 575.9" />
            <path className="dy__mark" d="M992 500 1012 489 1012 511Z" />
          </svg>
          {" "}
        </div>
        {" "}
        <p className="dy__cat" aria-hidden="true">
          <small>
            Tuesday
          </small>
          <span className="dy__sw dy__phase" id="dyPhase">
            <span />
          </span>
          <small id="dyHour" />
        </p>
        {" "}
        <div className="dy__right">
          {" "}
          <header className="dy__head">
            {" "}
            <div>
              {" "}
              <p className="dy__label">
                <i aria-hidden="true" />
                Student life · A Tuesday at MU
              </p>
              {" "}
              <h2 className="dy__title" id="dyTitle">
                <span className="s">
                  {"One Tuesday, "}
                </span>
                <span className="i">
                  hour by hour.
                </span>
              </h2>
              {" "}
              <p className="dy__sub">
                Every day is like this. You get used to it around month three.
              </p>
              {" "}
            </div>
            {" "}
            <div className="dy__tools">
              {" "}
              <button className="dy__skip" id="dySkip" type="button" aria-label="Skip the day and continue down the page">
                <span>
                  Skip the day
                </span>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </i>
              </button>
              {" "}
            </div>
            {" "}
          </header>
          {" "}
          <div className="dy__cards" id="dyCards" />
          {" "}
          <div className="dy__foot">
            {" "}
            <p className="dy__num" aria-hidden="true">
              <b id="dyIdx">
                01
              </b>
              {" / "}
              <span id="dyTot">
                06
              </span>
            </p>
            {" "}
            <div className="dy__bar" id="dyBar" aria-hidden="true">
              <i />
            </div>
            {" "}
            <button className="dy__btn" id="dyPrev" type="button" aria-label="Previous hour">
              {" "}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}
            </button>
            {" "}
            <button className="dy__btn" id="dyNext" type="button" aria-label="Next hour">
              {" "}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <p className="tt__sr" id="dyLive" aria-live="polite" />
      {" "}
    </section>
  );
}
