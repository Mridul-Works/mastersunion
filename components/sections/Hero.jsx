'use client';
import { useEffect } from 'react';
import initHero from '@/lib/sections/hero';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/hero.js) fills in and animates it on the client. */
export default function Hero() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initHero(); } catch (err) { console.error('[Hero] init failed', err); }
  }, []);
  return (
    <header className="hero" id="hero">
      {" "}
      <div className="jelly" id="jelly">
        {" "}
        <div className="stage" id="stage">
          {" "}
          <div className="zoom">
            {" "}
            <div className="look look--morning" data-k="0">
              <img src="https://mastersunionuniversity.org/assets/hero-building-light-Kw_lNmpq.webp" alt="" width="2000" height="1611" decoding="async" draggable="false" />
              <div className="tint" />
              <div className="sun" />
            </div>
            {" "}
            <div className="look look--noon" data-k="1">
              <img src="https://mastersunionuniversity.org/assets/hero-building-light-Kw_lNmpq.webp" alt="" width="2000" height="1611" decoding="async" draggable="false" />
              <div className="tint" />
              <div className="sun" />
            </div>
            {" "}
            <div className="look look--evening" data-k="2">
              <img src="https://mastersunionuniversity.org/assets/hero-building-light-Kw_lNmpq.webp" alt="The Masters' Union campus building in Gurugram" width="2000" height="1611" decoding="async" draggable="false" />
              <div className="tint" />
              <div className="sun" />
            </div>
            {" "}
            <svg className="svg" viewBox="0 0 2000 1611" aria-hidden="true">
              <defs>
                <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="1.8" />
                </filter>
                {/* The pointed window: a pane of lit glass in the soft MU gradient (teal, pale gold, peach) */}
                <linearGradient id="glassTint" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#A9DCE6" stopOpacity=".62" />
                  <stop offset=".26" stopColor="#CFE4CF" stopOpacity=".56" />
                  <stop offset=".52" stopColor="#F4E2AE" stopOpacity=".5" />
                  <stop offset=".76" stopColor="#F0C9A2" stopOpacity=".46" />
                  <stop offset="1" stopColor="#E6A989" stopOpacity=".42" />
                </linearGradient>
                {/* ceiling light: brighter at the top of the pane, falling off to the sill */}
                <linearGradient id="glassDepth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFFFFF" stopOpacity=".38" />
                  <stop offset=".45" stopColor="#FFFFFF" stopOpacity=".08" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                {/* reflection: two thin diagonal bands that sweep across the glass once as it lights */}
                {["A", "B"].map(k => (
                  <linearGradient key={k} id={"glassSheen" + k} x1="0" y1="0" x2="1" y2=".6" gradientTransform="translate(.35 0)">
                    <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset=".4" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset=".46" stopColor="#FFFFFF" stopOpacity=".55" />
                    <stop offset=".5" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset=".54" stopColor="#FFFFFF" stopOpacity=".22" />
                    <stop offset=".57" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                    <animateTransform id={"sheenRun" + k} attributeName="gradientTransform" type="translate"
                      from="-1 0" to=".35 0" dur="2.4s" begin="indefinite" fill="freeze"
                      calcMode="spline" keyTimes="0;1" keySplines=".22 .61 .36 1" />
                  </linearGradient>
                ))}
                <filter id="glassSpill" x="-60%" y="-120%" width="220%" height="340%">
                  <feGaussianBlur stdDeviation="14" />
                </filter>
              </defs>
              <g id="gWins" />
              {["A", "B"].map(k => (
                <g key={k} className="focus-win" id={"fw" + k}>
                  <path className="fw-spill" />
                  <path className="fw-tint" />
                  <path className="fw-depth" />
                  <path className="fw-sheen" fill={`url(#glassSheen${k})`} />
                  <path className="fw-rim" />
                </g>
              ))}
            </svg>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="shade" aria-hidden="true" />
      {" "}
      <div className="sheet" aria-hidden="true" />
      {" "}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <filter id="jellyF" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence id="jellyN" type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap id="jellyD" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {" "}
      <div className="pt" id="ptA" aria-hidden="true">
        <span className="pt__dot" />
        <span className="pt__line" />
        <span className="pt__chip">
          <span className="pt__title" />
          <span className="pt__sep" />
          <span className="pt__meta" />
        </span>
      </div>
      {" "}
      <div className="pt" id="ptB" aria-hidden="true">
        <span className="pt__dot" />
        <span className="pt__line" />
        <span className="pt__chip">
          <span className="pt__title" />
          <span className="pt__sep" />
          <span className="pt__meta" />
        </span>
      </div>
      {" "}
      <p id="live" aria-live="polite" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }} />
      {" "}
      <div className="fg">
        {" "}
        <div className="proof" id="proof" aria-label="Masters' Union in numbers">
          {" "}
          <div>
            <b data-to="593" data-pre="₹" data-post=" Cr">
              ₹593 Cr
            </b>
            <span>
              portfolio value
            </span>
          </div>
          {" "}
          <div>
            <b data-to="30" data-post="+">
              30+
            </b>
            <span>
              startups incubated
            </span>
          </div>
          {" "}
          <div>
            <b data-to="5" data-pre="₹" data-post=" Cr">
              ₹5 Cr
            </b>
            <span>
              student-run fund
            </span>
          </div>
          {" "}
          <div>
            <b data-to="6">
              6
            </b>
            <span>
              on Shark Tank India
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="copy" id="copy">
          {" "}
          <p className="eyebrow reveal">
            <i aria-hidden="true" />
            {"A day at Masters' Union · "}
            <span className="phase" id="phase">
              Evening
            </span>
          </p>
          {" "}
          <h1 className="reveal">
            <span className="l">
              {"Learn by "}
            </span>
            <span className="d">
              doing.
            </span>
          </h1>
          {" "}
          <p className="lede reveal">
            {"You don't study business here. "}
            <b>
              You run one.
            </b>
            {" Watch the building through a day: behind every window, someone is doing the job."}
          </p>
          {" "}
          <div className="cta reveal">
            {" "}
            <a href="#" className="mu-btn mu-btn--apply">
              Apply now<span className="mu-btn__i">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            {" "}
            <a href="#" className="mu-btn mu-btn--glass mu-btn--on-light">
              Explore programmes
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </header>
  );
}
