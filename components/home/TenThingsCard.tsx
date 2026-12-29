// One "Ten things" card and its photo side, shared by the stack
// (TenThingsStack.tsx), the slider (TenThingsSlider.tsx) and the book
// (TenThingsBook.tsx). Styles: app/styles/home/ten-things-stack.css.
import type { CSSProperties, FocusEvent } from "react";
import type { StackCard } from "@/data/home/ten-things-stack";

// Where the photos sit on the card, in % of the photo side, for three or two photos.
const THREE = [
  [
    { x: 8, y: 9, w: 44, r: -2 },
    { x: 52, y: 5, w: 42, r: 2.5 },
    { x: 33, y: 52, w: 52, r: -1 },
  ],
  [
    { x: 10, y: 6, w: 40, r: -2.5 },
    { x: 54, y: 12, w: 38, r: 2 },
    { x: 37, y: 53, w: 52, r: -1.2 },
  ],
];
const TWO = [
  { x: 7, y: 6, w: 55, r: -2 },
  { x: 43, y: 54, w: 50, r: 1.8 },
];

export function CardPhotos({ card, index }: { card: StackCard; index: number }) {
  const spots = card.photos.length === 2 ? TWO : THREE[index % 2];
  return (
    <>
      {card.photos.map((photo, p) => (
        <figure key={photo.src} className="things-stack__photo" style={{ "--x": `${spots[p].x}%`, "--y": `${spots[p].y}%`, "--w": `${spots[p].w}%`, "--r": `${spots[p].r}deg` } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" style={photo.focus ? { objectPosition: photo.focus } : undefined} />
          <figcaption className="things-stack__tag">{photo.tag}</figcaption>
        </figure>
      ))}
      <p className="things-stack__mono">
        {card.n} / {card.tag}
      </p>
    </>
  );
}

export function CardStats({ card }: { card: StackCard }) {
  return (
    <ul className="things-stack__stats">
      {card.stats.map((stat) => (
        <li key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}

type Props = {
  card: StackCard;
  index: number;
  headline: "h2" | "h3";
  onLinkFocus?: (e: FocusEvent<HTMLAnchorElement>) => void;
};

export default function TenThingsCard({ card, index, headline: Headline, onLinkFocus }: Props) {
  return (
    <article className="things-stack__card" data-stack-card style={{ "--tone": card.tone, "--n": index } as CSSProperties} aria-label={card.headline}>
      <div className="things-stack__left">
        <div className="things-stack__frame">
          <i /> <i /> <i /> <i />
          <Headline className="things-stack__headline">{card.headline}</Headline>
        </div>
        <div className="things-stack__note">
          <span className="things-stack__note-under" aria-hidden="true" />
          <div className="things-stack__paper">
            <span className="things-stack__spiral" aria-hidden="true" />
            <p className="things-stack__text">{card.body}</p>
            <CardStats card={card} />
            {card.note ? <p className="things-stack__aside">{card.note}</p> : null}
            <a className="things-stack__link" href={card.cta.href} onFocus={onLinkFocus}>
              {card.cta.label}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className="things-stack__right">
        <CardPhotos card={card} index={index} />
      </div>
    </article>
  );
}
