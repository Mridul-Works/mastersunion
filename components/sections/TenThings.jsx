'use client';
import { useEffect } from 'react';
import initTenThings from '@/lib/sections/tt';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/tt.js) fills in and animates it on the client. */
export default function TenThings() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initTenThings(); } catch (err) { console.error('[TenThings] init failed', err); }
  }, []);
  return (
    <section className="tt" id="tt" aria-roledescription="carousel" aria-label="Ten things worth knowing about Masters' Union University">
      {" "}
      <div className="tt__amb" id="ttAmb" aria-hidden="true" />
      {" "}
      <header className="tt__head">
        {" "}
        <div className="tt__htext">
          {" "}
          <p className="tt__label">
            The Prospectus
          </p>
          {" "}
          <h2 className="tt__title">
            <span className="s">
              {"Ten things worth "}
            </span>
            <span className="i">
              knowing
            </span>
          </h2>
          {" "}
        </div>
        {" "}
        <div className="tt__ctrl">
          {" "}
          <button className="tt__btn tt__btn--play" id="ttPlay" type="button" aria-label="Pause">
            {" "}
            <svg className="i-pause" viewBox="0 0 16 16" aria-hidden="true">
              <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
            </svg>
            {" "}
            <svg className="i-play" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" fill="currentColor" />
            </svg>
            {" "}
          </button>
          {" "}
          <button className="tt__btn" id="ttPrev" type="button" aria-label="Previous page">
            {" "}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {" "}
          </button>
          {" "}
          <button className="tt__btn" id="ttNext" type="button" aria-label="Next page">
            {" "}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {" "}
          </button>
          {" "}
        </div>
        {" "}
      </header>
      {" "}
      <div className="tt__stage" id="ttStage" />
      {" "}
      {" "}
      <div hidden>
        <span id="ttNum" />
        <div id="ttSegs" />
      </div>
      {" "}
      <p className="tt__sr" id="ttLive" aria-live="polite" />
      {" "}
    </section>
  );
}
