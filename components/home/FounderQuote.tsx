// "From the founder". The content is mastersunion.org #founders (the quote,
// the founder's name and role, and his portrait); the look is this site's own:
// a white card (.mu-card in shared.css) on cream, the portrait filling one side
// edge to edge and the quote large on the other, with an italic serif ending.
// The portrait sits above the quote on phones.
import type { CSSProperties } from "react";
import Arrive from "@/components/home/Arrive";
import { FOUNDER_QUOTE } from "@/data/home/founder-quote";

export default function FounderQuote() {
  const { image } = FOUNDER_QUOTE;

  return (
    <section id="founders" className="founder-quote" aria-labelledby="founder-quote-title">
      <h2 id="founder-quote-title" className="founder-quote__visually-hidden">
        From the founder
      </h2>
      <div className="founder-quote__inner">
        <Arrive>
          <div className="mu-card founder-quote__card arrive-rise">
            <div className="founder-quote__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="founder-quote__img"
              />
            </div>
            <figure className="founder-quote__figure">
              <blockquote className="founder-quote__quote arrive-rise" style={{ "--i": 1 } as CSSProperties}>
                <p>
                  “{FOUNDER_QUOTE.lead} <em className="founder-quote__accent">{FOUNDER_QUOTE.emphasis}</em>”
                </p>
              </blockquote>
              <figcaption className="founder-quote__caption arrive-rise" style={{ "--i": 2 } as CSSProperties}>
                <span className="founder-quote__name">{FOUNDER_QUOTE.name}</span>
                <span className="founder-quote__role">{FOUNDER_QUOTE.role}</span>
              </figcaption>
            </figure>
            <span className="mu-card__line" aria-hidden="true" />
          </div>
        </Arrive>
      </div>
    </section>
  );
}
