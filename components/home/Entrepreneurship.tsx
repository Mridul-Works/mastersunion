// "Entrepreneurship". The content is mastersunion.org #entrepreneurship
// (headline, text, MU Ventures and report links, the ventures film, the
// student ventures funding board, the Shark Tank India block and the venture
// logos). Look: the approved homepage pieces from shared.css. The film and the
// nine ventures are dark photo tiles, the board's five stats and the Shark Tank
// block are white cards, and the other brands run as two full-width strips
// (LogoLanes) outside the container. Each block arrives once (Arrive). The film
// card and its video dialog are in EntrepreneurshipFilm (client).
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
import Arrive from "./Arrive";
import EntrepreneurshipFilm from "./EntrepreneurshipFilm";
import LogoLanes from "./LogoLanes";

const VENTURES = VENTURE_BOARD.filter((tile) => tile.kind === "venture");
const STATS = VENTURE_BOARD.filter((tile) => tile.kind === "stat");

// These two logo files are drawn in white, so their chip is dark.
const WHITE_LOGOS = ["MemoTag", "Meta Fashion"];
// A round emblem with fine lines: it needs a taller chip to be readable.
const EMBLEM_LOGOS = ["Woody's Pizzeria"];

const LANE_SPLIT = Math.ceil(VENTURE_LOGOS.length / 2);
const BRAND_LANES = [
  { label: "More student-founded brands, 1 of 2", logos: VENTURE_LOGOS.slice(0, LANE_SPLIT) },
  { label: "More student-founded brands, 2 of 2", logos: VENTURE_LOGOS.slice(LANE_SPLIT) },
];

function step(i: number) {
  return { "--i": i } as CSSProperties;
}

function chipClass(name: string) {
  if (WHITE_LOGOS.includes(name)) return "ventures__chip ventures__chip--dark";
  return EMBLEM_LOGOS.includes(name) ? "ventures__chip ventures__chip--emblem" : "ventures__chip";
}

/** Fraunces has no rupee sign, so those figures are set in Galano; a figure without a number is set smaller. */
function figureClass(figure: string) {
  if (!/\d/.test(figure)) return "ventures__figure ventures__figure--text";
  return figure.includes("₹") ? "ventures__figure ventures__figure--rupee" : "ventures__figure";
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Entrepreneurship() {
  return (
    <section id="entrepreneurship" className="ventures" aria-labelledby="ventures-title">
      <div className="ventures__inner">
        <Arrive>
          <header className="ventures__head">
            <h2 id="ventures-title" className="ventures__title arrive-rise">
              Companies started <em className="ventures__title-accent">before graduation.</em>
            </h2>
            <div className="arrive-rise" style={step(1)}>
              <p className="ventures__lede">
                ₹5.7 crore in grants given out. ₹593 crore in company value built back. Thirty-plus companies, and some of them failed. The founders got sharper and usually got hired.
              </p>
              <div className="ventures__actions">
                <a className="ventures__cta" href={VENTURES_LINK} target="_blank" rel="noopener noreferrer">
                  MU Ventures
                  <ArrowRight />
                </a>
                <a className="ventures__link" href={VENTURES_REPORT_URL} target="_blank" rel="noopener noreferrer">
                  Download entrepreneurship report
                  <span className="ventures__report-format">PDF</span>
                </a>
              </div>
            </div>
          </header>
        </Arrive>

        <Arrive className="ventures__film">
          <EntrepreneurshipFilm />
        </Arrive>

        <div className="ventures__board" role="group" aria-labelledby="ventures-board-title">
          <Arrive>
            <div className="ventures__board-head arrive-rise">
              <h3 id="ventures-board-title" className="ventures__board-title">
                Founders <em className="ventures__board-accent">in the making</em>
              </h3>
              <a className="ventures__link" href={ALL_VENTURES_URL}>
                See All Ventures
                <ArrowRight />
              </a>
            </div>

            <ul role="list" className="ventures__tiles">
              {VENTURES.map((venture, i) => (
                <li key={venture.name} className="photo-tile ventures__tile arrive-rise" style={step(i + 1)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="photo-tile__img" src={venture.photo} alt={`${venture.name} founders`} loading="lazy" decoding="async" />
                  <span className={chipClass(venture.name)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="ventures__logo" src={venture.logo} alt="" loading="lazy" decoding="async" />
                  </span>
                  <p className={figureClass(venture.figure)}>{venture.figure}</p>
                  <p className="ventures__name">{venture.name}</p>
                  <p className="photo-tile__label ventures__meta">
                    {venture.sector} · {venture.stage}
                  </p>
                </li>
              ))}
            </ul>
          </Arrive>

          <Arrive className="ventures__stats">
            <div className="mu-card arrive-rise">
              <dl className="ventures__stat-list">
                {STATS.map((stat, i) => (
                  <div key={stat.label} className="ventures__stat arrive-rise" style={step(i + 1)}>
                    <dt className="ventures__stat-label">{stat.label}</dt>
                    <dd className="ventures__stat-value">
                      {stat.value}
                      {stat.unit ? <span className="ventures__stat-unit"> {stat.unit}</span> : null}
                    </dd>
                  </div>
                ))}
              </dl>
              <span className="mu-card__line" aria-hidden="true" />
            </div>
          </Arrive>
        </div>

        <Arrive className="ventures-shark">
          <div className="mu-card ventures-shark__card arrive-rise" role="group" aria-labelledby="ventures-shark-title">
            <div>
              <h3 id="ventures-shark-title" className="ventures-shark__title">
                Shark Tank <em className="ventures-shark__title-accent">India.</em>
              </h3>
              <p className="ventures-shark__blurb">Six student-founded ventures pitched on India&rsquo;s biggest startup stage.</p>
              <p className="ventures-shark__badge">{SHARK_TANK_COUNT} ventures on air</p>
            </div>
            <ul role="list" className="ventures-shark__logos" aria-label="Ventures featured on Shark Tank India">
              {SHARK_TANK_LOGOS.map((logo) => (
                <li key={logo.name} className="ventures-shark__cell">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
            <span className="mu-card__line" aria-hidden="true" />
          </div>
        </Arrive>
      </div>

      <Arrive className="ventures__brands">
        <h3 className="ventures__brands-title arrive-rise">More student-founded brands</h3>
        <div className="arrive-rise" style={step(1)}>
          <LogoLanes lanes={BRAND_LANES} />
        </div>
      </Arrive>
    </section>
  );
}
