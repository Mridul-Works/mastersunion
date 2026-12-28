// "10 things to know about Masters' Union": a dark photo mosaic (B1, picked
// from the /tentry trials on 2026-12-29). Every tile is a campus photo with a
// dark fade and the figure and label at the foot. Tile
// sizes and placement live in ten-things.css (by position). No script: hover
// zooms the photos in CSS. The section is dark, so it sets data-header-tone.
import { TEN_THINGS } from "@/data/home/ten-things";

export default function TenThings() {
  return (
    <section id="ten-things" className="ten-things" aria-labelledby="ten-things-heading" data-header-tone="dark">
      <div className="ten-things__inner">
        <div className="ten-things__head">
          <h2 id="ten-things-heading" className="ten-things__heading">
            10 things to know about <em className="ten-things__heading-accent">Masters&rsquo; Union</em>
          </h2>
        </div>

        <ol className="ten-things__grid">
          {TEN_THINGS.map((item) => (
            <li key={item.n} className="ten-things__tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="ten-things__img"
                src={item.image}
                alt={item.alt}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
              />
              <p className="ten-things__fact">
                <span className="ten-things__figure">{item.figure}</span>
                <span className="ten-things__label">{item.label}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
