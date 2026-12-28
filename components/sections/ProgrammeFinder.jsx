'use client';
import { useEffect } from 'react';
import initProgrammeFinder from '@/lib/sections/pf';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/pf.js) fills in and animates it on the client. */
export default function ProgrammeFinder() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initProgrammeFinder(); } catch (err) { console.error('[ProgrammeFinder] init failed', err); }
  }, []);
  return (
    <section className="pf" id="pf" aria-labelledby="pfTitle">
      {" "}
      <div className="pf__amb" id="pfAmb" aria-hidden="true" />
      {" "}
      <div className="pf__wrap">
        {" "}
        <header className="pf__head">
          {" "}
          <div>
            {" "}
            <p className="pf__label" data-in="">
              <i aria-hidden="true" />
              Programme finder
            </p>
            {" "}
            <h2 className="pf__title" id="pfTitle">
              <span className="pf__tl">
                <span className="s">
                  Find your
                </span>
              </span>
              {" "}
              <span className="pf__tl">
                <span className="i">
                  path.
                </span>
              </span>
            </h2>
            {" "}
          </div>
          {" "}
          <div className="pf__side" data-in="" style={{ "--in": "250" }}>
            {" "}
            <p className="pf__lede">
              Every programme, its current round and its deadline — live from the admissions system.
            </p>
            {" "}
            <div className="pf__search" id="pfSearch">
              {" "}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="4.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="m10.6 10.6 3.4 3.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              {" "}
              <input id="pfQ" type="search" placeholder="Search a programme…" autoComplete="off" spellCheck="false" aria-label="Search all programmes" aria-controls="pfList" />
              {" "}
              <kbd aria-hidden="true">
                /
              </kbd>
              {" "}
              <button className="pf__clear" id="pfClear" type="button" aria-label="Clear search">
                {" "}
                <svg viewBox="0 0 10 10" aria-hidden="true">
                  <path d="m2 2 6 6M8 2 2 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                {" "}
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <nav className="pf__nav" id="pfNav" role="tablist" aria-label="Programme categories" data-in="" style={{ "--in": "380" }}>
          <span className="pf__line" id="pfLine" aria-hidden="true" />
        </nav>
        {" "}
        <div className="pf__sub" data-in="" style={{ "--in": "480" }}>
          {" "}
          <p className="pf__who pf__sw" id="pfWho">
            <span />
          </p>
          {" "}
          <p className="pf__count pf__sw" id="pfCount">
            <span />
          </p>
          {" "}
        </div>
        {" "}
        <div id="pfPanel" role="tabpanel">
          {" "}
          <div className="pf__swiper">
            {" "}
            <div className="pf__vp" id="pfVp">
              <ol className="pf__list" id="pfList" />
            </div>
            {" "}
            <div className="pf__ctrl" id="pfCtrl">
              {" "}
              <p className="pf__pg" aria-hidden="true">
                <b id="pfPgI">
                  01
                </b>
                {" / "}
                <span id="pfPgN">
                  01
                </span>
              </p>
              {" "}
              <div className="pf__prog" aria-hidden="true">
                <i id="pfProg" />
              </div>
              {" "}
              <button className="pf__arr" id="pfPrev" type="button" aria-label="Previous programmes">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {" "}
              <button className="pf__arr" id="pfNext" type="button" aria-label="More programmes">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="pf__empty" id="pfEmpty" hidden>
            {" "}
            <p>
              {"Nothing called "}
              <em id="pfEmptyQ" />
              {" — yet."}
            </p>
            {" "}
            <div>
              <button type="button" data-q="AI">
                AI
              </button>
              <button type="button" data-q="BBA">
                BBA
              </button>
              <button type="button" data-q="Finance">
                Finance
              </button>
              <button type="button" data-q="Family">
                Family business
              </button>
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="pf__float" id="pfFloat" aria-hidden="true">
        {" "}
        <div id="pfFImgs" />
        {" "}
        <div className="pf__fcap">
          {" "}
          <span className="pf__fk" id="pfFk" />
          {" "}
          <span className="pf__fa" id="pfFa" />
          {" "}
          <span className="pf__fm" id="pfFm" />
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <p className="tt__sr" id="pfLive" aria-live="polite" />
      {" "}
    </section>
  );
}
