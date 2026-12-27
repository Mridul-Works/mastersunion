// "Academic Partnerships". The content is mastersunion.org #partnerships (copy,
// three stats, the immersion link and 28 partner logos, 11 academic and 17
// corporate); the look is this site's own, after the Masters' Union admissions
// graphics. The logo filter is in PartnershipsWall (client).
import { PARTNERSHIP_STATS, PARTNERSHIPS_LEDE, PARTNERSHIPS_LINK, PARTNER_LOGOS } from "@/data/home/partnerships";
import PartnershipsWall from "./PartnershipsWall";

function ArrowUpRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Partnerships() {
  return (
    <section id="partnerships" className="partners" aria-labelledby="partners-title">
      <div className="partners__inner">
        <header className="partners__head">
          <div>
            <p className="partners__eyebrow">Academic Partnerships</p>
            <h2 id="partners-title" className="partners__title">
              Terms abroad
              <em className="partners__title-accent">that actually count.</em>
            </h2>
          </div>
          <div className="partners__intro">
            <p className="partners__lede">{PARTNERSHIPS_LEDE}</p>
            <a className="partners__link" href={PARTNERSHIPS_LINK.href}>
              {PARTNERSHIPS_LINK.label}
              <ArrowUpRight />
            </a>
          </div>
        </header>

        <dl className="partners__stats">
          {PARTNERSHIP_STATS.map((stat) => (
            <div key={stat.label} className={`partners__stat partners__stat--${stat.tone}`}>
              <dt className="partners__stat-label">{stat.label}</dt>
              <dd className="partners__stat-value">
                {stat.value}
                {stat.unit ? <span className="partners__stat-unit"> {stat.unit}</span> : null}
              </dd>
            </div>
          ))}
        </dl>

        <PartnershipsWall logos={PARTNER_LOGOS} />
      </div>
    </section>
  );
}
