"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { PersonCard } from "@/components/site/shared";
import { facultyTabs, homepageFaculty, type FacultyMember } from "@/data/home/faculty";
import {
  eightNetworkPhotoUrl,
  memoTagLogo,
  seedsAiPhoto,
  woodysPhoto,
  type LogoGroup,
} from "@/components/home/showcase/core";

type ImageSize = "sm" | "md" | "lg";

type ImageBounds = { x: number; y: number; w: number; h: number; ratio: number };

// Asset URLs (same objects as the live bundle, read as `.url`)
const danielNathPhoto = "/__l5e/assets-v1/35689e47-01a9-41b7-a9df-2019d999e952/daniel-nath.webp";
const jeneeshaSinghPhoto = "/__l5e/assets-v1/251640eb-012f-4b60-a9eb-aff31f64c0b6/jeneesha-singh.webp";
const deepankarMathurPhoto = "/__l5e/assets-v1/a16b208e-0f22-4e54-b74a-d9eb1666e039/deepanker-mathur.webp";
const vibhorAgarwalPhoto = "/__l5e/assets-v1/d4069448-33d3-46c3-b0ea-98164b30ab4c/vibhor-agarwal.webp";
const mehulSoniPhoto = "/__l5e/assets-v1/3827a9fc-de61-435a-8bc5-0c1797b712b8/mehul-soni.webp";
const anuragBansalPhoto = "/__l5e/assets-v1/14428c7e-8b0a-40dd-a180-434d8fe59f3e/anurag-bansal.webp";
const playSuperPhoto = "/__l5e/assets-v1/3108a12d-b979-4d6a-8469-8ac4bbe313dd/playsuper.webp";
const bullspreePhoto = "/__l5e/assets-v1/74dcfb47-87aa-4281-9950-815252d67556/bullspree.webp";
const memoTagPhoto = "/__l5e/assets-v1/fb02aa29-5878-44ca-9080-46f406b1233f/memotag.webp";
const metaFashionPhoto = "/__l5e/assets-v1/8ce265aa-0ede-4f6d-9ff7-7ad062799149/metafashion.webp";
const hiveSchoolPhoto = "/__l5e/assets-v1/57946ee7-6f9a-41c0-a9f5-10daa2e4fbfb/hiveschool.webp";
const lexisPhoto = "/__l5e/assets-v1/b9ad6905-7c2f-4219-9fdd-9ac95edce630/lexis.webp";

const eightNetworkLogoUrl = "/__l5e/assets-v1/16ae4231-b927-4f2f-b576-5383d1dd05da/EIGHT.png";
const playSuperLogoUrl = "/__l5e/assets-v1/14c154f7-a67d-4fef-88b2-eb28306d506c/Playsuper.png";
const bullspreeLogoUrl = "/__l5e/assets-v1/b910b715-3304-4686-abf3-c4d24124ada8/Bullspree.png";
const metaFashionLogoUrl = "/__l5e/assets-v1/6dd37b4b-59bb-4d2d-a049-2842c1039969/MetaFashion.webp";
const hiveSchoolLogoUrl = "/__l5e/assets-v1/1e5451dc-bbeb-4982-b720-f916d02f7fe0/Hiveschool.png";
const lexisLogoUrl = "/__l5e/assets-v1/1d90912b-708e-4feb-bf36-19664d70f3f8/Lexis.png";
const seedsAiLogoUrl = "/__l5e/assets-v1/1ed55115-9c04-4118-b797-3e48b7207508/SeedsAI.png";
const woodysLogoUrl = "/__l5e/assets-v1/43534813-174d-4ab9-a04c-0dd7d9f56c9e/WoodysPizzeria.png";

// Image sizing: target area and caps in px
const tileAreaPx = 1050;
const tileMaxHeightPx = 28;
const tileMaxWidthPx = 72;

const imageBoundsCache = new Map<string, ImageBounds | null>();

function measureImageBounds(img: HTMLImageElement): ImageBounds | null {
  const key = img.currentSrc || img.src;
  if (imageBoundsCache.has(key)) return imageBoundsCache.get(key) ?? null;
  let bounds: ImageBounds | null = null;
  try {
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;
    const scale = Math.min(1, 240 / Math.max(naturalWidth, naturalHeight));
    const width = Math.max(1, Math.round(naturalWidth * scale));
    const height = Math.max(1, Math.round(naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (ctx) {
      ctx.drawImage(img, 0, 0, width, height);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      let minX = width;
      let minY = height;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++)
          if (pixels[(y * width + x) * 4 + 3] > 24) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
      if (maxX >= minX && maxY >= minY) {
        const w = (maxX - minX + 1) / width;
        const h = (maxY - minY + 1) / height;
        bounds = {
          x: minX / width,
          y: minY / height,
          w,
          h,
          ratio: (w * naturalWidth) / Math.max(1, h * naturalHeight),
        };
      }
    }
  } catch {
    bounds = null;
  }
  imageBoundsCache.set(key, bounds);
  return bounds;
}

function useIsMobile(enabled: boolean): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const query = window.matchMedia(`(max-width: 639px)`);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener(`change`, update);
    return () => query.removeEventListener(`change`, update);
  }, [enabled]);
  return isMobile;
}

export function ImageTile({
  src,
  alt,
  size = "md",
  even = false,
  uniform = false,
}: {
  src: string;
  alt: string;
  size?: ImageSize;
  even?: boolean;
  uniform?: boolean;
}) {
  const [bounds, setBounds] = useState<ImageBounds | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const scale = /meta|microsoft/i.test(alt)
    ? 1.6
    : /servicenow|ipv/i.test(alt)
      ? 0.42
      : /amul|infosys|zepto|nse|youtube|flipkart|google|physics.?wallah|mamaearth|antler|stride|inflection|webengage/i.test(
            alt,
          )
        ? 0.6
        : 1;
  const baseHeight = (size === "sm" ? 28 : size === "lg" ? 60 : 44) * scale;
  const [height, setHeight] = useState(baseHeight);
  const handleLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    const ratio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const targetHeight = ((size === "sm" ? 80 : size === "lg" ? 160 : 120) * scale) / Math.max(0.4, ratio);
    const [minHeight, maxHeight] = size === "sm" ? [18, 40] : size === "lg" ? [40, 84] : [28, 64];
    setHeight(Math.max(minHeight * scale, Math.min(maxHeight * scale, targetHeight)));
    if (even || uniform) setBounds(measureImageBounds(img));
  };
  const isMobile = useIsMobile(even);
  useEffect(() => {
    const img = imgRef.current;
    if ((even || uniform) && img?.complete && img.naturalWidth > 0) setBounds(measureImageBounds(img));
  }, [even, uniform]);

  if (((even && isMobile) || uniform) && bounds) {
    const ratio = bounds.ratio;
    const maxHeight = uniform ? 36 : tileMaxHeightPx;
    const maxWidth = uniform ? 100 : tileMaxWidthPx;
    let boxHeight = Math.sqrt((uniform ? 1800 : tileAreaPx) / ratio);
    let boxWidth = boxHeight * ratio;
    if (boxHeight > maxHeight) {
      boxHeight = maxHeight;
      boxWidth = boxHeight * ratio;
    }
    if (boxWidth > maxWidth) {
      boxWidth = maxWidth;
      boxHeight = boxWidth / ratio;
    }
    const scaleX = boxWidth / bounds.w;
    const scaleY = boxHeight / bounds.h;
    return (
      <span className="image-tile__crop" style={{ width: `${boxWidth}px`, height: `${boxHeight}px` }}>
        <img
          decoding="async"
          src={src}
          alt={alt}
          loading={uniform ? "eager" : "lazy"}
          style={{
            position: "absolute",
            width: `${scaleX}px`,
            height: `${scaleY}px`,
            maxWidth: "none",
            left: `${-bounds.x * scaleX}px`,
            top: `${-bounds.y * scaleY}px`,
          }}
          className="image-tile__crop-img"
        />
      </span>
    );
  }

  return (
    <img
      ref={imgRef}
      decoding="async"
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={handleLoad}
      style={{ height: `${height}px` }}
      className="image-tile__img"
    />
  );
}

export function LogoWall({
  groups,
  withFilter = false,
  size = "md",
  even = false,
}: {
  groups: LogoGroup[];
  withFilter?: boolean;
  size?: ImageSize;
  even?: boolean;
}) {
  const [active, setActive] = useState(`All`);
  const tabs = [
    { label: `All`, count: groups.reduce((total, group) => total + group.logos.length, 0) },
    ...groups.map((group) => ({ label: group.label, count: group.logos.length })),
  ];
  const logos =
    !withFilter || active === `All`
      ? groups.flatMap((group) => group.logos)
      : (groups.find((group) => group.label === active)?.logos ?? []);
  const gridClass =
    size === "sm"
      ? `logo-wall__grid--sm`
      : size === "lg"
        ? `logo-wall__grid--lg`
        : `logo-wall__grid--md`;
  const tileClass =
    size === "sm"
      ? `logo-wall__tile--sm`
      : size === "lg"
        ? `logo-wall__tile--lg`
        : `logo-wall__tile--md`;
  return (
    <div>
      {withFilter && (
        <div className="logo-wall__filters">
          {tabs.map((tab) => {
            const isActive = tab.label === active;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActive(tab.label)}
                className={`logo-wall__tab ${isActive ? `logo-wall__tab--active` : `logo-wall__tab--idle`}`}
              >
                {tab.label}
                <span className={`logo-wall__tab-count ${isActive ? `logo-wall__tab-count--active` : `logo-wall__tab-count--idle`}`}>{tab.count}</span>
              </button>
            );
          })}
        </div>
      )}
      <div className={gridClass}>
        {logos.map((url) => {
          const alt = (url.split(`/`).pop() ?? url).replace(/\.png$/i, ``);
          return (
            <div key={url} title={alt} className={`${tileClass} home-logo-tile`}>
              <ImageTile src={url} alt={alt} size={size} even={even} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FacultyGrid({ dark }: { dark?: boolean }) {
  const [active, setActive] = useState(`Industry`);
  const withImage = homepageFaculty.filter((member) => !!member.img);
  const visible = active === `All` ? withImage : withImage.filter((member) => member.category === active);
  return (
    <div className="faculty-grid">
      <div className="faculty-grid__column">
        <div className={`faculty-grid__header ${dark ? `faculty-grid__header--dark` : `faculty-grid__header--light`}`}>
          <span className={`faculty-grid__label ${dark ? `faculty-grid__label--dark` : `faculty-grid__label--light`}`}>
            The 40 / 30 / 30 mix
          </span>
          {active !== `All` && (
            <button
              type="button"
              onClick={() => setActive(`All`)}
              className={`faculty-show-all faculty-grid__show-all ${dark ? `faculty-grid__show-all--dark` : `faculty-grid__show-all--light`}`}
            >
              Show all
            </button>
          )}
        </div>
        <div className={`faculty-grid__list ${dark ? `faculty-grid__list--dark` : `faculty-grid__list--light`}`}>
          {facultyTabs.map((tab) => {
            const isActive = active === tab.key;
            const count = withImage.filter((member) => member.category === tab.key).length;
            return (
              <button
                key={tab.title}
                type="button"
                onClick={() => setActive(isActive ? `All` : tab.key)}
                aria-pressed={isActive}
                className={`group faculty-grid__tab ${isActive ? (dark ? `faculty-grid__tab--active-dark` : `faculty-grid__tab--active-light`) : dark ? `faculty-grid__tab--idle-dark` : `faculty-grid__tab--idle-light`}`}
              >
                <span
                  aria-hidden={true}
                  className={`faculty-grid__tab-bar ${isActive ? `faculty-grid__tab-bar--active` : dark ? `faculty-grid__tab-bar--idle-dark` : `faculty-grid__tab-bar--idle-light`}`}
                />
                <div className="faculty-grid__tab-main">
                  <span
                    className={`faculty-grid__pct ${isActive ? `faculty-grid__pct--active` : dark ? `faculty-grid__pct--idle-dark` : `faculty-grid__pct--idle-light`}`}
                    style={{ fontFamily: `'Fraunces', Georgia, serif` }}
                  >
                    {tab.pct}
                  </span>
                  <div className="faculty-grid__tab-text">
                    <div className="faculty-grid__tab-row">
                      <h3 className={`faculty-grid__tab-title ${isActive ? `faculty-grid__tab-title--active` : dark ? `faculty-grid__tab-title--idle-dark` : `faculty-grid__tab-title--idle-light`}`}>
                        {tab.title}
                      </h3>
                      <span className={`faculty-grid__tab-count ${isActive ? `faculty-grid__tab-count--active` : dark ? `faculty-grid__tab-count--idle-dark` : `faculty-grid__tab-count--idle-light`}`}>
                        {count} profiles
                      </span>
                    </div>
                    <p className={`faculty-grid__tab-desc ${isActive ? `faculty-grid__tab-desc--active` : dark ? `faculty-grid__tab-desc--idle-dark` : `faculty-grid__tab-desc--idle-light`}`}>
                      {tab.body}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <FacultyCarousel key={active} items={visible} dark={dark} />
    </div>
  );
}

function FacultyCarousel({ items, dark }: { items: FacultyMember[]; dark?: boolean }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const pages: FacultyMember[][] = [];
  for (let start = 0; start < items.length; start += 12) pages.push(items.slice(start, start + 12));
  const pageCount = Math.max(1, pages.length);
  const goTo = (direction: number) => {
    const next = Math.min(pageCount - 1, Math.max(0, page + direction));
    setPage(next);
    const rail = railRef.current;
    if (rail) rail.scrollTo({ left: next * rail.clientWidth, behavior: `smooth` });
  };
  return (
    <div className="faculty-carousel">
      <div className="faculty-carousel__rail--mobile">
        {items.map((member) => (
          <div key={`${member.name}-${member.role}`} className="faculty-carousel__card">
            <PersonCard name={member.name} role={member.role} company={member.company} image={member.img} />
          </div>
        ))}
      </div>
      <div
        ref={railRef}
        className="faculty-carousel__rail--desktop"
        onScroll={(event) => {
          const rail = event.currentTarget;
          const nextPage = Math.round(rail.scrollLeft / rail.clientWidth);
          if (nextPage !== page) setPage(nextPage);
        }}
      >
        {pages.map((pageItems, pageIndex) => (
          <div key={pageIndex} className="faculty-carousel__page">
            <div className="faculty-carousel__page-grid">
              {pageItems.map((member) => (
                <PersonCard
                  key={`${member.name}-${member.role}`}
                  name={member.name}
                  role={member.role}
                  company={member.company}
                  image={member.img}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {pageCount > 1 && (
        <div className="faculty-carousel__controls">
          <div className={`faculty-carousel__counter ${dark ? `faculty-carousel__counter--dark` : `faculty-carousel__counter--light`}`}>
            {page + 1} / {pageCount}
          </div>
          <div className="faculty-carousel__buttons">
            <button
              type="button"
              onClick={() => goTo(-1)}
              disabled={page === 0}
              aria-label="Previous faculty"
              className={`faculty-carousel__nav ${dark ? `faculty-carousel__nav--dark` : `faculty-carousel__nav--light`}`}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(1)}
              disabled={page >= pageCount - 1}
              aria-label="Next faculty"
              className={`faculty-carousel__nav ${dark ? `faculty-carousel__nav--dark` : `faculty-carousel__nav--light`}`}
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

type FilmTestimonial = {
  name: string;
  role: string;
  company: string;
  photo: string;
  quote: string;
};

const filmTestimonials: FilmTestimonial[] = [
  {
    name: `Daniel Nath`,
    role: `Strategy Lead`,
    company: `Google`,
    photo: danielNathPhoto,
    quote: `[Masters' Union University]'s live projects put me across the table from real operators before I'd graduated.`,
  },
  {
    name: `Jeneesha Singh`,
    role: `Consultant`,
    company: `Bain & Company`,
    photo: jeneeshaSinghPhoto,
    quote: `Case work with practitioner faculty rewired how I structure a problem end to end.`,
  },
  {
    name: `Deepankar Mathur`,
    role: `Founder's Office`,
    company: `Zerodha`,
    photo: deepankarMathurPhoto,
    quote: `Two years of live capital markets work at [Masters' Union University] is why the founder's office felt like home.`,
  },
  {
    name: `Vibhor Agarwal`,
    role: `Founder's Office`,
    company: `Hike`,
    photo: vibhorAgarwalPhoto,
    quote: `I shipped product from Day 1 at [Masters' Union University] — that's the only reason I could ship from Day 1 at Hike.`,
  },
  {
    name: `Mehul Soni`,
    role: `Quantitative Trader`,
    company: `Avirom Capital`,
    photo: mehulSoniPhoto,
    quote: `The quant electives at [Masters' Union University] are the reason I could sit a trading desk interview and hold my own.`,
  },
  {
    name: `Anurag Bansal`,
    role: `Founder's Office`,
    company: `Zerodha`,
    photo: anuragBansalPhoto,
    quote: `[Masters' Union University] made the leap from classroom to a 12-person founder's team feel like the next class, not a jump.`,
  },
];

const filmEdgeGradient = `linear-gradient(90deg, var(--film-cyan), var(--film-yellow) 52%, var(--film-orange))`;

export function TestimonialFilmStrip() {
  const strip = filmTestimonials.length >= 6 ? filmTestimonials.slice(0, 6) : filmTestimonials.concat(filmTestimonials).slice(0, 6);
  return (
    <div className="film-strip">
      <div className="home-career-phone-rail film-strip__rail--mobile">
        {strip.map((person) => (
          <div key={person.name} className="home-career-person film-strip__card">
            <PersonCard name={person.name} role={person.role} company={person.company} image={person.photo} />
          </div>
        ))}
      </div>
      <div className="film-strip__rail--tablet">
        {strip.map((person, index) => (
          <figure key={`${person.name}-${index}`} className="group/alum film-strip__figure--tablet">
            <div className="film-strip__frame--tablet">
              <img
                decoding="async"
                loading="lazy"
                src={person.photo}
                alt={person.name}
                className="film-strip__photo--tablet"
              />
              <span
                aria-hidden={true}
                className="film-strip__edge-bottom"
                style={{ background: filmEdgeGradient }}
              />
            </div>
            <figcaption className="film-strip__caption--tablet">
              <p className="film-strip__name--tablet">{person.name}</p>
              <p className="film-strip__role--tablet">{person.role}</p>
              <p className="film-strip__company--tablet">{person.company}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="film-strip__grid--desktop">
        {strip.map((person, index) => (
          <figure key={`${person.name}-${index}-lg`} className="group/alum film-strip__figure--desktop">
            <div className="film-strip__frame--desktop">
              <img
                decoding="async"
                loading="lazy"
                src={person.photo}
                alt={person.name}
                className="film-strip__photo--desktop"
              />
              <span
                aria-hidden={true}
                className="film-strip__edge-side"
                style={{
                  background: `linear-gradient(180deg, var(--film-cyan), var(--film-yellow) 52%, var(--film-orange))`,
                }}
              />
              <span
                aria-hidden={true}
                className="film-strip__index"
              >
                {String(index + 1).padStart(2, `0`)}
              </span>
            </div>
            <figcaption className="film-strip__caption--desktop">
              <p className="film-strip__name--desktop">{person.name}</p>
              <span
                aria-hidden={true}
                className="film-strip__edge-caption"
                style={{ background: filmEdgeGradient }}
              />
              <p className="film-strip__role--desktop">{person.role}</p>
              <p className="film-strip__company--desktop">{person.company}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

type Venture = {
  company: string;
  founder: string;
  photo: string;
  logo: string;
  sector: string;
  stage: string;
  raised: string;
  note?: string;
  backers: string[];
  fit?: "contain";
};

type StoryStat = {
  kind: "stat";
  value: string;
  label: string;
  note: string;
  bg: string;
  fg: string;
  sub: string;
  delta?: string;
};

type StoryCta = {
  kind: "cta";
  headline: string;
  body: string;
  cta: string;
  to: string;
  bg: string;
  fg: string;
  sub: string;
  border?: string;
};

export type VentureBoardTile = Venture | StoryStat | StoryCta;

export type VentureColumnItem = { tile: VentureBoardTile; index: number };

const ventures: Venture[] = [
  {
    company: `Eight.Network`,
    founder: `Mohit Goswami, Mohit Paliwal, Yugal Tamang · Co'21`,
    photo: eightNetworkPhotoUrl,
    logo: eightNetworkLogoUrl,
    sector: `Audio streaming`,
    stage: `Venture-backed`,
    raised: `$3.1M`,
    note: `~$5M ARR`,
    backers: [`Kae Capital`, `Venture Highway`],
  },
  {
    company: `PlaySuper`,
    founder: `Shouradeep Chakraborty, Abhir Das, Upamanyu Chatterjee · Co'24`,
    photo: playSuperPhoto,
    logo: playSuperLogoUrl,
    sector: `Gaming commerce`,
    stage: `Seed · 4 rounds`,
    raised: `$1.69M`,
    note: `Latest $1M seed, Sep 2025`,
    backers: [
      `Chimera (lead)`,
      `100X.VC`,
      `IAN Group Angel Fund`,
      `Audacity VC`,
      `Dhruv Vohra (Meta APAC MD)`,
    ],
  },
  {
    company: `Bullspree`,
    founder: `Dharmil Bavishi, Harsh Dhanawat, Divyansh Mathur`,
    photo: bullspreePhoto,
    logo: bullspreeLogoUrl,
    sector: `Sports gaming`,
    stage: `Seed · 2 rounds`,
    raised: `$1.5M`,
    note: `₹2 Cr (Sep '21) + ₹1 Cr (Feb '22)`,
    backers: [`Aman Gupta`, `Peyush Bansal`, `IVY Growth Associates`, `Desai Ventures`],
  },
  {
    company: `MemoTag`,
    founder: `Reyansh Juneja, Japnoor Kaur Sandhu · UG '28`,
    photo: memoTagPhoto,
    logo: memoTagLogo,
    sector: `Dementia care wearables`,
    stage: `Early stage`,
    raised: `~₹2.5 Cr`,
    note: `Founder-stated`,
    backers: [`Angel investors`],
  },
  {
    company: `Meta Fashion`,
    founder: `Arjun Goel · UG TBM '28`,
    photo: metaFashionPhoto,
    logo: metaFashionLogoUrl,
    sector: `Fashion tech`,
    stage: `Pre-seed`,
    raised: `~$400K`,
    backers: [`Lumikai (lead)`],
  },
  {
    company: `Hive School`,
    founder: `Nikhil Gaur · PGP '25`,
    photo: hiveSchoolPhoto,
    logo: hiveSchoolLogoUrl,
    sector: `EdTech · sales school`,
    stage: `Grant + revenue`,
    raised: `₹2 Cr run rate`,
    backers: [`MU Grants`],
  },
  {
    company: `Lexi's`,
    founder: `MU student founders`,
    photo: lexisPhoto,
    logo: lexisLogoUrl,
    sector: `cloud kitchen`,
    stage: `Student-founded`,
    raised: `₹1 Cr+ ARR`,
    backers: [`Masters' Union Food Lab`],
  },
  {
    company: `Seeds AI`,
    founder: `MU student founders`,
    photo: seedsAiPhoto,
    logo: seedsAiLogoUrl,
    sector: `Applied AI`,
    stage: `Pre-seed`,
    raised: `Undisclosed`,
    backers: [`MU Ventures`, `Operator angels`],
  },
  {
    company: `Woody's Pizzeria`,
    founder: `MU student founders`,
    photo: woodysPhoto,
    logo: woodysLogoUrl,
    sector: `F&B · QSR`,
    stage: `₹6L grant`,
    raised: `₹40L ARR`,
    backers: [`MU Grants`],
  },
];

export const serifFontStack = "Fraunces, Georgia, 'Times New Roman', serif";
export const sansFontStack = "'Helvetica Neue', Helvetica, 'Inter', Arial, 'Segoe UI', sans-serif";

const brandGreen = `#006A4E`;
const sandCream = `#F5E7C8`;
const inkBlack = `#111111`;

const ventureStats: StoryStat[] = [
  {
    kind: `stat`,
    value: `30+`,
    label: `Startups founded by students, 2021–25`,
    note: `MU Ventures`,
    bg: brandGreen,
    fg: `#FFFFFF`,
    sub: `rgba(255,255,255,0.66)`,
  },
  {
    kind: `stat`,
    value: `₹85 Cr+`,
    label: `Raised by alumni in seed & pre-seed rounds`,
    note: `Capital raised`,
    bg: sandCream,
    fg: inkBlack,
    sub: `rgba(17,17,17,0.62)`,
  },
  {
    kind: `stat`,
    value: `$10M`,
    label: `In-house fund deployed via MU Ventures`,
    note: `Campus fund`,
    bg: inkBlack,
    fg: `#FFFFFF`,
    sub: `rgba(255,255,255,0.7)`,
  },
  {
    kind: `stat`,
    value: `40+`,
    label: `Founder mentors — unicorn & YC operators`,
    note: `Mentor bench`,
    bg: brandGreen,
    fg: `#FFFFFF`,
    sub: `rgba(255,255,255,0.66)`,
  },
  {
    kind: `stat`,
    value: `6`,
    label: `Ventures featured on Shark Tank India`,
    note: `On air`,
    bg: sandCream,
    fg: inkBlack,
    sub: `rgba(17,17,17,0.62)`,
  },
];

const ventureCta: StoryCta = {
  kind: `cta`,
  headline: `Build here`,
  body: `Explore the full portfolio of student-led ventures, grants and founder support.`,
  cta: `See all startups`,
  to: `/student-entrepreneurship`,
  bg: `#FFFFFF`,
  fg: brandGreen,
  sub: `rgba(0,106,78,0.62)`,
  border: `rgba(0,106,78,0.28)`,
};

export const tileAspectRatios = [`story-tile--portrait`, `story-tile--square`, `story-tile--tall`, `story-tile--portrait`, `story-tile--square`, `story-tile--tall`];

export function StoryTile({ s, ratio }: { s: StoryStat; ratio: string }) {
  return (
    <article
      className={`story-tile ${ratio}`}
      style={{ fontFamily: sansFontStack, background: s.bg, color: s.fg }}
    >
      <div className="story-tile__header">
        <span className="story-tile__note" style={{ color: s.sub }}>
          {s.note}
        </span>
        {s.delta ? (
          <span
            className="story-tile__delta"
            style={{ borderColor: s.sub, color: s.sub }}
          >
            {s.delta}
          </span>
        ) : null}
      </div>
      <div>
        <p className="story-tile__value">
          {s.value}
        </p>
        <p className="story-tile__label">
          {s.label}
        </p>
      </div>
      <span className="story-tile__brand" style={{ color: s.sub }}>
        Masters’ Union
      </span>
    </article>
  );
}

export function LinkTile({ t, ratio }: { t: StoryCta; ratio: string }) {
  return (
    <Link
      href={t.to}
      className={`group link-tile ${ratio}`}
      style={{
        fontFamily: sansFontStack,
        background: t.bg,
        color: t.fg,
        border: t.border ? `1px solid ${t.border}` : undefined,
      }}
    >
      <span className="link-tile__eyebrow" style={{ color: t.sub }}>
        Entrepreneurship
      </span>
      <div className="link-tile__text">
        <p className="link-tile__headline">
          {t.headline}
        </p>
        <p
          className="link-tile__body"
          style={{ color: t.sub }}
        >
          <span className="link-tile__body-short">Student ventures, grants and founder support.</span>
          <span className="link-tile__body-full">{t.body}</span>
        </p>
      </div>
      <div className="link-tile__footer">
        <span className="link-tile__cta">
          {t.cta}
        </span>
        <span
          className="link-tile__arrow"
          style={{ borderColor: t.sub }}
        >
          <ArrowUpRight className="link-tile__arrow-icon" />
        </span>
      </div>
    </Link>
  );
}

export const ventureTiles: VentureBoardTile[] = (() => {
  const tiles: VentureBoardTile[] = [];
  let statIndex = 0;
  ventures.forEach((venture, index) => {
    tiles.push(venture);
    if (index % 2 === 1 && statIndex < ventureStats.length) tiles.push(ventureStats[statIndex++]);
  });
  while (statIndex < ventureStats.length) tiles.push(ventureStats[statIndex++]);
  tiles.push(ventureCta);
  return tiles;
})();

export const ventureTileColumns: VentureColumnItem[][] = (() => {
  const columns: VentureColumnItem[][] = [[], [], [], [], []];
  ventureTiles.forEach((tile, index) => {
    columns[index % columns.length].push({ tile, index });
  });
  return columns;
})();

export function VentureTile({ v, ratio }: { v: Venture; ratio: string }) {
  return (
    <article className={`group venture-tile ${ratio}`} style={{ fontFamily: sansFontStack }}>
      <img
        src={v.photo}
        alt={`${v.company} founders`}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`venture-tile__photo ${v.fit === `contain` ? `venture-tile__photo--contain` : `venture-tile__photo--cover`}`}
      />
      <div className="venture-tile__shade-top" />
      <div className="venture-tile__top-bar">
        {v.logo ? (
          <img
            src={v.logo}
            alt={v.company}
            loading="lazy"
            draggable={false}
            className="venture-tile__logo"
          />
        ) : (
          <span className="venture-tile__company-fallback">{v.company}</span>
        )}
        <span className="venture-tile__stage">{v.stage}</span>
      </div>
      <div className="venture-tile__shade-bottom" />
      <div className="venture-tile__caption">
        <div className="venture-tile__caption-row">
          <div className="venture-tile__title-block">
            <p className="venture-tile__company">
              {v.company}
            </p>
            <p className="venture-tile__sector">{v.sector}</p>
          </div>
          <p className="venture-tile__raised">
            {v.raised}
          </p>
        </div>
      </div>
    </article>
  );
}
