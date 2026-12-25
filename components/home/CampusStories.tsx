// "The Dispatch": campus stories. The header, background, details strip and
// colour bar are drawn in the style of the Masters' Union admissions graphics
// (soft grey sheet with faint waves, bold headline over an italic serif line,
// two coloured stat chips, white strip, ocean / energy / spark bar). The cards
// under the header are the sideways rail from mastersunion.org #news, in
// CampusStoriesRail (client: prev / next buttons, swipe deck on phones).
import { inter } from "@/lib/fonts";
import { CAMPUS_HIGHLIGHTS, CAMPUS_STORIES, CAMPUS_STORIES_URL } from "@/data/home/campus-stories";
import CampusStoriesRail from "./CampusStoriesRail";

const pad = (n: number) => String(n).padStart(2, "0");

function Header() {
  return (
    <header className="campus-stories__header">
      <p className="campus-stories__eyebrow">The Dispatch · Campus journal</p>
      <h2 id="campus-stories-title" className="campus-stories__title">
        Stories from campus,
        <em className="campus-stories__title-accent">inside the Union</em>
      </h2>
      <ul className="campus-stories__chips">
        {CAMPUS_HIGHLIGHTS.map((chip) => (
          <li key={chip.value} className={`campus-stories__chip campus-stories__chip--${chip.tone}`}>
            <strong className="campus-stories__chip-value">{chip.value}</strong>
            <span className="campus-stories__chip-label">
              {chip.label[0]}
              <br />
              {chip.label[1]}
            </span>
          </li>
        ))}
      </ul>
    </header>
  );
}

export default function CampusStories() {
  const latest = CAMPUS_STORIES[0];

  return (
    <section id="news" className={`campus-stories ${inter.variable}`} aria-labelledby="campus-stories-title">
      <div className="campus-stories__sheet">
        {/* Faint ribbons across the sheet, as on the printed graphics. */}
        <svg className="campus-stories__waves" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-120 250C180 40 420 60 640 260S1040 520 1260 300 1520 120 1640 180" />
          <path d="M-160 620C120 420 360 460 600 640s520 220 760 20 300-240 420-200" />
          <path d="M240-120C420 120 380 320 560 480s420 120 520 360" />
        </svg>
        <CampusStoriesRail header={<Header />} />
      </div>

      <div className="campus-stories__strip">
        <div className="campus-stories__strip-inner">
          <div>
            <p className="campus-stories__strip-title">
              The Dispatch <span aria-hidden="true">|</span> Campus journal of Masters&rsquo; Union
            </p>
            <dl className="campus-stories__facts">
              <div className="campus-stories__fact">
                <dt>Campus:</dt>
                <dd>Gurugram</dd>
              </div>
              <div className="campus-stories__fact">
                <dt>Stories:</dt>
                <dd>{pad(CAMPUS_STORIES.length)}</dd>
              </div>
              <div className="campus-stories__fact">
                <dt>Latest:</dt>
                <dd>
                  {latest.month} {latest.day}, {latest.year}
                </dd>
              </div>
            </dl>
          </div>
          <a className="campus-stories__browse" href={CAMPUS_STORIES_URL}>
            Browse campus stories
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
      <div className="campus-stories__bar" aria-hidden="true" />
    </section>
  );
}
