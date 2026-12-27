// "Entrepreneurship". The content is mastersunion.org #entrepreneurship
// (headline, text, MU Ventures and report links, the ventures film, the
// student ventures funding board, the venture logo wall and the Shark Tank
// India block); the look is this site's own, after the Masters' Union
// admissions graphics, in the same family as Career: bold headline over an
// italic serif line, rounded photo cards with a serif name, ocean / energy /
// spark stat tiles with a serif figure. The film card and its video dialog are
// in EntrepreneurshipFilm (client). The live page repeats the board for
// phones; here it is drawn once and becomes a sideways rail below 768px.
import type { CSSProperties } from "react";
import {
  ALL_VENTURES_URL,
  SHARK_TANK_COUNT,
  SHARK_TANK_LOGOS,
  VENTURE_BOARD,
  VENTURE_LOGOS,
  VENTURES_LINK,
  VENTURES_REPORT_URL,
} from "@/data/home/entrepreneurship";
import EntrepreneurshipFilm from "./EntrepreneurshipFilm";

function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}

export default function Entrepreneurship() {
  return (
    <section id="entrepreneurship" className="ventures" aria-labelledby="ventures-title">
      <div className="ventures__inner">
        <header className="ventures__head">
          <div>
            <p className="ventures__eyebrow">Entrepreneurship</p>
            <h2 id="ventures-title" className="ventures__title">
              Companies started
              <em className="ventures__title-accent">before graduation.</em>
            </h2>
          </div>
          <div className="ventures__intro">
            <p className="ventures__lede">
              ₹5.7 crore in grants given out. ₹593 crore in company value built back. Thirty-plus companies, and some of them failed. The founders got sharper and usually got hired.
            </p>
            <div className="ventures__actions">
              <a className="ventures__cta" href={VENTURES_LINK} target="_blank" rel="noopener noreferrer">
                MU Ventures
                <ArrowRight />
              </a>
              <a className="ventures__report" href={VENTURES_REPORT_URL} target="_blank" rel="noopener noreferrer">
                Download entrepreneurship report
                <span className="ventures__report-format">PDF</span>
              </a>
            </div>
          </div>
        </header>

        <EntrepreneurshipFilm />

        <div className="ventures__board" role="group" aria-labelledby="ventures-board-title">
          <div className="ventures__board-head">
            <div>
              <p className="ventures__board-eyebrow">Student ventures · funding board</p>
              <h3 id="ventures-board-title" className="ventures__board-title">
                Founders
                <em className="ventures__board-accent">in the making</em>
              </h3>
            </div>
            <a className="ventures__all" href={ALL_VENTURES_URL}>
              See All Ventures
              <ArrowRight />
            </a>
          </div>

          <ul role="list" className="ventures__tiles">
            {VENTURE_BOARD.map((tile) =>
              tile.kind === "venture" ? (
                <li key={tile.name} className="ventures__card">
                  <div className="ventures__frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="ventures__photo" src={tile.photo} alt={`${tile.name} founders`} loading="lazy" decoding="async" />
                    <span className="ventures__frame-shade" aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="ventures__logo" src={tile.logo} alt="" loading="lazy" decoding="async" />
                    <span className="ventures__stage">{tile.stage}</span>
                  </div>
                  <p className="ventures__name">{tile.name}</p>
                  <p className="ventures__sector">{tile.sector}</p>
                  <p className="ventures__figure">{tile.figure}</p>
                </li>
              ) : (
                <li key={tile.kicker} className={`ventures__stat ventures__stat--${tile.tone}${tile.wide ? " ventures__stat--wide" : ""}`}>
                  <p className="ventures__stat-kicker">{tile.kicker}</p>
                  <div>
                    <p className="ventures__stat-value">
                      {tile.value}
                      {tile.unit ? <span className="ventures__stat-unit"> {tile.unit}</span> : null}
                    </p>
                    <p className="ventures__stat-label">{tile.label}</p>
                  </div>
                </li>
              ),
            )}
          </ul>

          <ul role="list" className="ventures__logos" aria-label="More student-founded brands">
            {VENTURE_LOGOS.map((logo) => (
              <li key={logo.name} className="ventures__logo-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>

        <div className="ventures-shark" role="group" aria-labelledby="ventures-shark-title">
          <div className="ventures-shark__text">
            <p className="ventures-shark__eyebrow">Featured on</p>
            <h3 id="ventures-shark-title" className="ventures-shark__title">
              Shark Tank <em className="ventures-shark__title-accent">India.</em>
            </h3>
            <p className="ventures-shark__blurb">Six student-founded ventures pitched on India&rsquo;s biggest startup stage.</p>
            <p className="ventures-shark__badge">
              <span className="ventures-shark__dot" aria-hidden="true" />
              {SHARK_TANK_COUNT} ventures on air
            </p>
          </div>
          <ul role="list" className="ventures-shark__logos" aria-label="Ventures featured on Shark Tank India">
            {SHARK_TANK_LOGOS.map((logo) => (
              <li key={logo.name} className="ventures-shark__cell" style={{ "--lh": logo.height } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
