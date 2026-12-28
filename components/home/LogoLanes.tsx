// Running strips of logo tiles, after the Career logo wall. Lanes alternate
// direction. Each lane is drawn twice (the copy is hidden from assistive tech)
// so the CSS loop has no seam. Place it outside the section's __inner wrapper:
// it runs the full width of the screen. Styles: app/styles/home/shared.css.
import type { CSSProperties } from "react";

export type LaneLogo = { name: string; src: string };
export type LogoLane = { label: string; logos: LaneLogo[] };

export default function LogoLanes({ lanes }: { lanes: LogoLane[] }) {
  return (
    <div className="logo-lanes">
      {lanes.map((lane, l) => (
        <div key={lane.label} className={`logo-lanes__lane${l % 2 === 1 ? " logo-lanes__lane--reverse" : ""}`} style={{ "--n": lane.logos.length } as CSSProperties}>
          <div className="logo-lanes__track">
            {[0, 1].map((copy) => (
              <ul key={copy} role="list" className="logo-lanes__tiles" aria-label={copy === 0 ? lane.label : undefined} aria-hidden={copy === 1 ? true : undefined}>
                {lane.logos.map((logo) => (
                  <li key={logo.name} className="logo-lanes__tile">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logo.src} alt={copy === 0 ? logo.name : ""} loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
