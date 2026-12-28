'use client';
import { useEffect } from 'react';
import initCareerStory from '@/lib/sections/cs';

/* Converted from forNowFinal.html. The markup is the server-rendered shell; the
   section's script (lib/sections/cs.js) fills in and animates it on the client. */
export default function CareerStory() {
  useEffect(() => {
    // a failing section must not take the rest of the page down with it
    try { initCareerStory(); } catch (err) { console.error('[CareerStory] init failed', err); }
  }, []);
  return (
    <section className="cs" id="cs" aria-labelledby="csTitle">
      {" "}
      {" "}
      <svg className="cs-thread" id="csThread" aria-hidden="true">
        <defs>
          <linearGradient id="csThreadGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3DB5C6" />
            <stop offset=".5" stopColor="#F0922B" />
            <stop offset="1" stopColor="#FFC629" />
          </linearGradient>
        </defs>
        <path className="cs-ghost" id="csGhost" />
        <path className="cs-live" id="csLive" />
        <path className="cs-spark" id="csSpark" />
        <g id="csNodes" />
        <circle className="cs-head" id="csHead" r="3.5" />
      </svg>
      {" "}
      {" "}
      <div className="cs-part cs-oc">
        {" "}
        <div className="cs-wrap">
          {" "}
          <div className="cs-oc__top">
            {" "}
            <div>
              {" "}
              <p className="cs-chapter" data-cs-in="" data-cs-thread="0">
                <b>
                  01
                </b>
                What happened
              </p>
              {" "}
              <p className="cs-eyebrow" data-cs-in="" style={{ "--d": "80" }}>
                Career outcomes
              </p>
              {" "}
              <h2 className="cs-h2" id="csTitle" data-cs-in="" style={{ "--d": "140" }}>
                {"Placed where "}
                <em>
                  decisions are made.
                </em>
              </h2>
              {" "}
              <p className="cs-lede" data-cs-in="" style={{ "--d": "220" }}>
                Every batch has a dedicated placements team, live recruiter access and year-round industry projects. Here is where the Cohort of 2025 landed.
              </p>
              {" "}
              <div className="cs-oc__cta" data-cs-in="" style={{ "--d": "300" }}>
                {" "}
                {" "}
                <a className="cs-dl" href="#" download="">
                  {" "}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" />
                  </svg>
                  {" Download placement report "}
                  <small>
                    PDF
                  </small>
                  {" "}
                </a>
                {" "}
                <span className="cs-audit">
                  <i aria-hidden="true">
                    ✓
                  </i>
                  Audited by Brickwork Ratings
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="cs-cohort" id="csCohort" role="group" aria-label="What the Cohort of 2025 did after graduating">
              {" "}
              <div className="cs-cohort__head">
                {" "}
                <p>
                  Cohort of 2025
                </p>
                {" "}
                <strong>
                  <span data-cs-count="91">
                    91
                  </span>
                  <sup>
                    %
                  </sup>
                </strong>
                {" "}
              </div>
              {" "}
              <div className="cs-bar" aria-hidden="true">
                <span className="b1" style={{ "--d": "0" }} />
                <span className="b2" style={{ "--d": "500" }} />
                <span className="b3" style={{ "--d": "900" }} />
              </div>
              {" "}
              <div className="cs-legend">
                {" "}
                <div>
                  <b>
                    <span data-cs-count="74">
                      74
                    </span>
                    %
                  </b>
                  <span>
                    Placed through the university
                  </span>
                </div>
                {" "}
                <div>
                  <b>
                    <span data-cs-count="17">
                      17
                    </span>
                    %
                  </b>
                  <span>
                    Chose to build
                  </span>
                </div>
                {" "}
                {" "}
                <div>
                  <b>
                    9%
                  </b>
                  <span>
                    Other
                  </span>
                </div>
                {" "}
              </div>
              {" "}
              <p className="cs-cohort__note">
                91% of the batch either took a role or started a company. Building is a choice we count, not a gap we hide.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="cs-pay">
            {" "}
            <div className="cs-pay__label" data-cs-in="">
              {" "}
              <h3>
                What they earn
              </h3>
              {" "}
              <p>
                Annual CTC, Cohort of 2025, audited.
              </p>
              {" "}
            </div>
            {" "}
            <div>
              {" "}
              {" "}
              <div className="cs-axis" id="csAxis" data-cs-thread="2" role="img" aria-label="Median CTC 27.78 lakh, average CTC 33.39 lakh, highest CTC 1.28 crore">
                {" "}
                <div className="cs-axis__track" />
                {" "}
                <span className="cs-gap" style={{ left: "21.7%", width: "4.4%" }} />
                {" "}
                <div className="cs-pin cs-pin--down" style={{ "--x": "21.7%", "--c": "#3DB5C6", "--d": "300" }}>
                  <span className="cs-pin__stem" />
                  <i />
                  {" "}
                  <div className="cs-pin__lab">
                    <b>
                      ₹
                      <span data-cs-count="27.78" data-dec="2">
                        27.78
                      </span>
                      L
                    </b>
                    <span>
                      Median
                    </span>
                  </div>
                </div>
                {" "}
                <div className="cs-pin cs-pin--up" style={{ "--x": "26.1%", "--c": "#FFC629", "--d": "600" }}>
                  <span className="cs-pin__stem" />
                  <i />
                  {" "}
                  <div className="cs-pin__lab">
                    <b>
                      ₹
                      <span data-cs-count="33.39" data-dec="2">
                        33.39
                      </span>
                      L
                    </b>
                    <span>
                      Average
                    </span>
                  </div>
                </div>
                {" "}
                <div className="cs-pin cs-pin--end" style={{ "--x": "100%", "--c": "#FFC629", "--d": "1000" }}>
                  <span className="cs-pin__stem" />
                  <i />
                  {" "}
                  <div className="cs-pin__lab">
                    <b>
                      ₹
                      <span data-cs-count="1.28" data-dec="2">
                        1.28
                      </span>
                      {" Cr"}
                    </b>
                    <span>
                      Highest
                    </span>
                  </div>
                </div>
                {" "}
                <span className="cs-axis__tick" style={{ left: "0" }}>
                  ₹0
                </span>
                {" "}
                <span className="cs-axis__tick" style={{ left: "39%" }}>
                  ₹50L
                </span>
                {" "}
                <span className="cs-axis__tick" style={{ left: "78.1%" }}>
                  ₹1 Cr
                </span>
                {" "}
                <span className="cs-axis__tick" style={{ left: "100%" }}>
                  ₹1.28 Cr
                </span>
                {" "}
              </div>
              {" "}
              <p className="cs-why" data-cs-in="" style={{ "--d": "200" }}>
                {"Big offers pull the average up, so we "}
                <em>
                  publish the median too
                </em>
                . Half the batch earned more than ₹27.78L.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {" "}
      <div className="cs-part cs-pc" id="csPc">
        {" "}
        <div className="cs-wrap">
          {" "}
          <p className="cs-chapter" data-cs-in="" data-cs-thread="1">
            <b>
              02
            </b>
            How it happens
          </p>
          {" "}
          <div className="cs-pc__card">
            {" "}
            <div className="cs-pc__copy">
              {" "}
              <span className="cs-pc__rule" aria-hidden="true" />
              {" "}
              <p className="cs-eyebrow" data-cs-in="">
                Career series · On film
              </p>
              {" "}
              <h2 className="cs-h2" data-cs-in="" style={{ "--d": "100" }}>
                {"How Masters' Union prepares students for "}
                <em>
                  top 1% placements
                </em>
              </h2>
              {" "}
              <p className="cs-lede" data-cs-in="" style={{ "--d": "180" }}>
                Recruiter access, live industry projects and year-round career coaching: the placement engine, explained in full.
              </p>
              {" "}
              <button className="cs-play" id="csPlay" type="button" data-cs-in="" style={{ "--d": "260" }} aria-haspopup="dialog">
                {" "}
                <span className="cs-play__btn" id="csPlayBtn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4.5v15l13-7.5z" />
                  </svg>
                </span>
                {" "}
                <span className="cs-play__txt">
                  Watch the podcast
                </span>
                {" "}
              </button>
              {" "}
            </div>
            {" "}
            <div className="cs-pc__media" id="csMedia" aria-hidden="true">
              {" "}
              <div className="cs-pc__ph" id="csPh">
                Podcast cut-out photo
                <br />
                set CS_PODCAST.img
              </div>
              {" "}
              <div className="cs-chips">
                {" "}
                <span className="cs-chip" style={{ "--x": "6%", "--y": "24%", "--d": "500" }}>
                  <i>
                    01
                  </i>
                  Recruiter access
                </span>
                {" "}
                <span className="cs-chip" style={{ "--x": "52%", "--y": "12%", "--d": "800" }}>
                  <i>
                    02
                  </i>
                  Live industry projects
                </span>
                {" "}
                <span className="cs-chip" style={{ "--x": "28%", "--y": "48%", "--d": "1100" }}>
                  <i>
                    03
                  </i>
                  Year-round coaching
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <figure className="cs-quote" id="csQuote">
            {" "}
            <div>
              {" "}
              <blockquote>
                {" "}
                <span className="cs-quote__mark" aria-hidden="true">
                  “
                </span>
                {" "}
                <p id="csQuoteText">
                  {"If education was working, we wouldn’t have built "}
                  <em>
                    Masters’ Union.
                  </em>
                </p>
                {" "}
              </blockquote>
              {" "}
              <p className="cs-quote__by">
                {" "}
                <span className="cs-quote__rule" data-cs-thread="3" aria-hidden="true" />
                {" "}
                <span>
                  <b>
                    Pratham Mittal
                  </b>
                  <small>
                    Founder, Masters’ Union
                  </small>
                </span>
                {" "}
              </p>
              {" "}
            </div>
            {" "}
            <div className="cs-quote__pic">
              {" "}
              <span className="cs-quote__tag">
                From the film
              </span>
              {" "}
              <img src="https://images.mastersunion.link/uploads/10022025/v1/prathamMittalBig.webp" alt="Pratham Mittal" loading="lazy" decoding="async" />
              {" "}
            </div>
            {" "}
          </figure>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {" "}
      <div className="cs-part cs-al">
        {" "}
        <div className="cs-wrap">
          {" "}
          <div className="cs-al__top">
            {" "}
            <div>
              {" "}
              <p className="cs-chapter" data-cs-in="" data-cs-thread="4">
                <b>
                  03
                </b>
                Who made it
              </p>
              {" "}
              <p className="cs-eyebrow" data-cs-in="" style={{ "--d": "80" }}>
                Alumni
              </p>
              {" "}
              <h2 className="cs-h2" data-cs-in="" style={{ "--d": "140" }}>
                {"Graduates, now "}
                <em>
                  in the room.
                </em>
              </h2>
              {" "}
            </div>
            {" "}
            <p className="cs-al__hint" data-cs-in="" style={{ "--d": "200" }}>
              Point at a graduate to find their firm below. Open a photo to hear their story.
            </p>
            {" "}
          </div>
          {" "}
          <div className="cs-al__grid" id="csAlumni" />
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {" "}
      <div className="cs-part cs-lw">
        {" "}
        <div className="cs-wrap">
          {" "}
          <p className="cs-chapter" data-cs-in="" data-cs-thread="5">
            <b>
              04
            </b>
            Where they went
          </p>
          {" "}
          <div className="cs-lw__top">
            {" "}
            <h2 className="cs-h2" data-cs-in="" style={{ "--d": "80" }}>
              {"The firms that "}
              <em>
                hire our graduates.
              </em>
            </h2>
            {" "}
            <div className="cs-lw__count" data-cs-in="" style={{ "--d": "160" }}>
              <span data-cs-count="145">
                145
              </span>
              +
              <small>
                Recruiters · Cohort of 2025
              </small>
            </div>
            {" "}
          </div>
          {" "}
          <div className="cs-marquee" id="csWall" role="list" aria-label="Recruiters" />
          {" "}
          <p className="cs-lw__foot">
            <span>
              Tiles with faces: our graduates work there
            </span>
            <span>
              Showing a selection
            </span>
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
