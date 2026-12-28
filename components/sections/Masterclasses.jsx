'use client';
import { useEffect } from 'react';
import initMasterclasses from '@/lib/sections/mc';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/mc.js) fills in and animates it on the client. */
export default function Masterclasses() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initMasterclasses(); } catch (err) { console.error('[Masterclasses] init failed', err); }
  }, []);
  return (
    <section className="mc" id="mc" aria-labelledby="mcTitle" aria-roledescription="carousel">
      {" "}
      <div className="mc__wrap">
        {" "}
        <header className="mc__head">
          {" "}
          <div>
            {" "}
            <p className="mc__label" data-in="">
              <i aria-hidden="true" />
              500+ Masters
            </p>
            {" "}
            <h2 className="mc__title" id="mcTitle">
              <span className="mc__tl">
                <span className="s">
                  Built by scholars, led by
                </span>
              </span>
              {" "}
              <span className="mc__tl">
                <span className="i">
                  industry practitioners.
                </span>
              </span>
            </h2>
            {" "}
          </div>
          {" "}
          <p className="mc__lede" data-in="" style={{ "--in": "250" }}>
            At Masters' Union University, your classroom is powered by Ivy League academics and global business leaders, from Harvard to McKinsey, from Wharton to Google. Our Masters don't just teach the playbook. They wrote it.
          </p>
          {" "}
        </header>
        {" "}
      </div>
      {" "}
      <div className="mc__stage" id="mcStage" tabIndex="0" aria-label="Masterclasses. Use the arrow keys to turn the reel.">
        {" "}
        <div className="mc__ring" id="mcRing" />
        {" "}
      </div>
      {" "}
      <div className="mc__wrap">
        {" "}
        <div className="mc__bar" data-in="" style={{ "--in": "400" }}>
          {" "}
          <div className="mc__cap">
            {" "}
            <p className="mc__kick">
              {"Masterclass "}
              <span>
                <b className="mc__sw" id="mcIdx">
                  <span>
                    01
                  </span>
                </b>
                {" / "}
                <span id="mcTotal">
                  09
                </span>
              </span>
            </p>
            {" "}
            <h3 className="mc__t mc__sw" id="mcT">
              <span>
                Strategic HR Management
              </span>
            </h3>
            {" "}
            <p className="mc__by mc__sw" id="mcBy">
              <span>
                with Avantika Tomar
              </span>
            </p>
            {" "}
          </div>
          {" "}
          <div className="mc__line" id="mcLine" role="group" aria-label="Choose a masterclass" />
          {" "}
          <div className="mc__nav">
            {" "}
            <button className="mc__btn mc__pp" id="mcPP" type="button" aria-label="Pause the reel">
              {" "}
              <svg className="is-pause" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5.5 3.5v9M10.5 3.5v9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {" "}
              <svg className="is-play" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5 3.2v9.6L12.6 8z" fill="currentColor" />
              </svg>
              {" "}
            </button>
            {" "}
            <button className="mc__btn" id="mcPrev" type="button" aria-label="Previous masterclass">
              {" "}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}
            </button>
            {" "}
            <button className="mc__btn" id="mcNext" type="button" aria-label="Next masterclass">
              {" "}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}
            </button>
            {" "}
            <button className="mu-btn mu-btn--glass mc__cta" id="mcWatch" type="button">
              Watch
              <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 2.5v11L13 8z" fill="currentColor" />
              </svg>
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <dialog className="mc__modal" id="mcModal" aria-labelledby="mcMt">
        {" "}
        <div className="mc__mbox">
          {" "}
          <div className="mc__frame" id="mcFrame" />
          {" "}
          <div className="mc__mcap">
            <h3 id="mcMt" />
            <p id="mcMb" />
          </div>
          {" "}
        </div>
        {" "}
        <button className="mc__btn mc__x" id="mcClose" type="button" aria-label="Close video">
          {" "}
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {" "}
        </button>
        {" "}
      </dialog>
      {" "}
      <p className="tt__sr" id="mcLive" aria-live="polite" />
      {" "}
    </section>
  );
}
