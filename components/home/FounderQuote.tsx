// "From the founder". The content is mastersunion.org #founders (the quote,
// the founder's name and role, and his portrait); the look is this site's own,
// after the Masters' Union admissions graphics: a dark band, a large bold quote
// with an italic serif ending, a rounded portrait card and the three-colour bar.
import { FOUNDER_QUOTE } from "@/data/home/founder-quote";

export default function FounderQuote() {
  const { image } = FOUNDER_QUOTE;

  return (
    <section id="founders" className="founder-quote" aria-labelledby="founder-quote-title" data-header-tone="dark">
      <h2 id="founder-quote-title" className="founder-quote__visually-hidden">
        From the founder
      </h2>
      <div className="founder-quote__inner">
        <div className="founder-quote__layout">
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
            <span className="founder-quote__mark" aria-hidden="true">
              “
            </span>
            <blockquote className="founder-quote__quote">
              <p>
                “{FOUNDER_QUOTE.lead} <em className="founder-quote__accent">{FOUNDER_QUOTE.emphasis}</em>”
              </p>
            </blockquote>
            <figcaption className="founder-quote__caption">
              <span className="founder-quote__name">{FOUNDER_QUOTE.name}</span>
              <span className="founder-quote__role">{FOUNDER_QUOTE.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="founder-quote__bar" aria-hidden="true" />
    </section>
  );
}
