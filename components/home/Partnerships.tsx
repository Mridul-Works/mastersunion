// "Academic Partnerships" (#partnerships). The content is mastersunion.org
// #partnerships (copy, three stats, the immersion link and 28 partner logos).
// A white card like "Built by students": heading, text and link on the left,
// the three figures on the right. Under it, full width, the logos run as two
// strips: 11 academic, then 17 corporate.
import type { CSSProperties } from "react";
import { PARTNERSHIP_STATS, PARTNERSHIPS_LEDE, PARTNERSHIPS_LINK, PARTNER_LOGOS } from "@/data/home/partnerships";
import Arrive from "./Arrive";
import LogoLanes from "./LogoLanes";

const LANES = [
  { label: "Academic partners", logos: PARTNER_LOGOS.filter((logo) => logo.kind === "academic") },
  { label: "Corporate partners", logos: PARTNER_LOGOS.filter((logo) => logo.kind === "corporate") },
];

export default function Partnerships() {
  return (
    <section id="partnerships" className="partners" aria-labelledby="partners-title">
      <div className="partners__inner">
        <Arrive>
          <div className="mu-card partners__card arrive-rise">
            <div className="partners__head">
              <h2 id="partners-title" className="partners__title">
                Terms abroad
                <em className="partners__title-accent">that actually count.</em>
              </h2>
              <p className="partners__lede">{PARTNERSHIPS_LEDE}</p>
              <a className="partners__link" href={PARTNERSHIPS_LINK.href}>
                {PARTNERSHIPS_LINK.label}
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <dl className="partners__stats">
              {PARTNERSHIP_STATS.map((stat, i) => (
                <div key={stat.label} className="partners__stat arrive-rise" style={{ "--i": i + 1 } as CSSProperties}>
                  <dt className="partners__stat-label">{stat.label}</dt>
                  <dd className="partners__stat-value">
                    {/* Counts up on arrival (lib/arrive-once.ts), 80ms apart like the rise. */}
                    <span data-to={stat.value} data-delay={(i + 1) * 80}>
                      {stat.value}
                    </span>
                    {stat.unit ? <span className="partners__stat-unit"> {stat.unit}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>

            <span className="mu-card__line" aria-hidden="true" />
          </div>
        </Arrive>
      </div>

      <Arrive className="partners__logos">
        <h3 className="partners__logos-title arrive-rise">Academic and corporate partners</h3>
        <div className="arrive-rise" style={{ "--i": 1 } as CSSProperties}>
          <LogoLanes lanes={LANES} />
        </div>
      </Arrive>
    </section>
  );
}
