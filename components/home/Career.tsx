// "Career outcomes". The content is mastersunion.org #career (headline, text,
// PG TBM 2026 placement figures, the career podcast, six alumni); the look is
// this site's own, after the Masters' Union admissions graphics: bold headline
// over an italic serif line, coloured stat chips with a serif figure, tall
// rounded dark photo cards with a serif name. The live site's animated world
// map is left out; its "12 international locations" is kept as a line of text.
// The podcast card and its video dialog are in CareerFilm (client). The grey
// strip at the foot, "Where our graduates work", shows the live site's 28
// recruiter logos in the layout of masters-union-website.vercel.app #abroad:
// a pyramid of logo tiles with a stat card at each top corner.
import type { CSSProperties } from "react";
import { CAREER_ALUMNI, PLACEMENT_LOCATIONS, PLACEMENT_REPORT_URL, PLACEMENT_STATS, RECRUITER_COUNT, RECRUITER_LOGOS } from "@/data/home/career";
import CareerFilm from "./CareerFilm";

// Logo wall, eight columns: rows of 2, 4, 6, 8 and 8 tiles. The first tile of
// each short row starts further in, which centres the row and builds a pyramid.
const WALL_ROW_START: Record<number, number> = { 0: 4, 2: 3, 6: 2 };

function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}

export default function Career() {
  return (
    <section id="career" className="career" aria-labelledby="career-title">
      <div className="career__inner">
        <header className="career__head">
          <div>
            <p className="career__eyebrow">Career Outcomes</p>
            <h2 id="career-title" className="career__title">
              Placed where
              <em className="career__title-accent">decisions are made.</em>
            </h2>
          </div>
          <div className="career__intro">
            <p className="career__lede">
              Students graduate into consulting, product, finance and venture roles at the firms shaping the next decade, from McKinsey and Bain to Meta, Flipkart and Bloomberg. Every batch is supported by a dedicated placements team, live recruiter access and year-round industry projects.
            </p>
            <a className="career__report" href={PLACEMENT_REPORT_URL} target="_blank" rel="noopener noreferrer">
              Download placement report
              <span className="career__report-format">PDF</span>
              <ArrowRight />
            </a>
          </div>
        </header>

        <div className="career__stats" role="group" aria-labelledby="career-stats-title">
          <div className="career__stats-head">
            <h3 id="career-stats-title" className="career__stats-title">
              A cohort. A world of opportunity.
            </h3>
            <p className="career__stats-cohort">
              PG TBM · Technology &amp; Business Management · Class of 2026 · {PLACEMENT_LOCATIONS} international locations
            </p>
          </div>
          <dl className="career__chips">
            {PLACEMENT_STATS.map((stat) => (
              <div key={stat.label} className={`career__chip career__chip--${stat.tone}`}>
                <dt className="career__chip-label">{stat.label}</dt>
                <dd className="career__chip-value">
                  {stat.value}
                  {stat.unit ? <span className="career__chip-unit"> {stat.unit}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
          <p className="career__source">
            Source: PG TBM Placement Report 2026. These outcomes relate to this programme and cohort only.{" "}
            <a className="career__source-link" href={PLACEMENT_REPORT_URL} target="_blank" rel="noopener noreferrer">
              View PG TBM 2026 placement report (PDF)
            </a>
          </p>
        </div>

        <CareerFilm />

        <ul role="list" className="career__alumni" aria-label="Alumni and where they work">
          {CAREER_ALUMNI.map((alum) => (
            <li key={alum.name} className="career__alum">
              <div className="career__alum-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="career__alum-photo" src={alum.photo} alt="" loading="lazy" decoding="async" />
              </div>
              <p className="career__alum-name">{alum.name}</p>
              <p className="career__alum-role">{alum.role}</p>
              <p className="career__alum-company">{alum.company}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="career__strip">
        <div className="career__strip-inner">
          <h3 className="career__strip-title">Where our graduates work</h3>
          <div className="career-wall">
            <ul role="list" className="career-wall__stats">
              <li className="career-wall__stat">
                <p className="career-wall__num">{RECRUITER_COUNT}</p>
                <p className="career-wall__label">Recruiting organisations</p>
              </li>
              <li className="career-wall__stat career-wall__stat--end">
                <p className="career-wall__num">{PLACEMENT_LOCATIONS}</p>
                <p className="career-wall__label">International locations</p>
              </li>
            </ul>
            <ul role="list" className="career-wall__tiles" aria-label="Companies our graduates work at">
              {RECRUITER_LOGOS.map((logo, i) => (
                <li key={logo.name} className="career-wall__tile" style={{ "--lh": logo.height, "--start": WALL_ROW_START[i] } as CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
