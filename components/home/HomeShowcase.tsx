"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Quote } from "lucide-react";
import { ArrowChip } from "@/components/home/redesign/Decor";
import {
  FilmCard,
  PlacementStatsSection,
  ScholarVideoRail,
  SectionShell,
  StudentLifeBreather,
  bullspreeLogo,
  careerSection,
  entrepreneurshipSection,
  facultySection,
  hiveSchoolLogo,
  logoGroupsAcademic,
  logoGroupsConsumer,
  logoGroupsTech,
  memoTagLogo,
  nexeraHealthLogo,
  partnershipsSection,
  podcastStillImage,
  studioStillImage,
  type LogoGroup,
} from "@/components/home/showcase/core";
import {
  FacultyGrid,
  ImageTile,
  LogoWall,
  TestimonialFilmStrip,
  VentureTile,
  StoryTile,
  LinkTile,
  sansFontStack,
  serifFontStack,
  tileAspectRatios,
  ventureTileColumns,
  ventureTiles,
} from "@/components/home/showcase/tiles";

const ventureFilmVideo = "/__l5e/assets-v1/28d6ef2b-f565-4969-9569-b3d84a6deb5a/ventures-film.mp4";
const founderPrathamPhoto = "/__l5e/assets-v1/6495cfde-896d-4a76-83a1-4576ad81b69e/founder-pratham.webp";
const hookdLogo = "/__l5e/assets-v1/2fc7a274-a26b-491d-8445-d4b657c84284/HookD.png";
const metaFashionLogo = "/__l5e/assets-v1/6dd37b4b-59bb-4d2d-a049-2842c1039969/MetaFashion.webp";
const servicenowLogo = "/__l5e/assets-v1/aa06a274-783c-4d47-a7b2-946c1c508b90/Servicenow.png";
const pwcLogo = "/__l5e/assets-v1/cc1ab4d3-ddfe-4434-8043-6647a0d03269/PWC.png";
const physicsWallahLogo = "/__l5e/assets-v1/5b7cdd1c-11ff-413c-920c-b35fcf521bee/PhysicsWallah.png";
const ipvLogo = "/__l5e/assets-v1/18e0cda1-e41c-4964-af92-6d36db8655a8/IPV.png";

// Source read original_filename for alt text; the logo lists now hold URL strings only,
// so the alt is taken from the URL file name (same value for these assets).
function logoAltFromUrl(url: string) {
  const fileName = decodeURIComponent(url.split("/").pop() ?? "");
  return fileName.replace(/\.png$/i, "");
}

function VenturesBoard() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const tiles = Array.from(grid.querySelectorAll<HTMLElement>("[data-tile]"));
    if (
      tiles.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    )
      return;

    let cancelled = false;
    let context: { revert: () => void } | null = null;

    // gsap is loaded lazily, as in the source bundle
    import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      context = gsap.context(() => {
        gsap.set(tiles, { autoAlpha: 0, y: 26 });
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              observer.disconnect();
              gsap.to(tiles, {
                autoAlpha: 1,
                y: 0,
                duration: 0.75,
                ease: "power3.out",
                stagger: { each: 0.055 },
                clearProps: "transform,opacity,visibility",
              });
            }
          },
          { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
        );
        observer.observe(grid);
      }, grid);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <div className="ventures-board">
      <div className="ventures-board__header">
        <div>
          <p className="ventures-board__eyebrow">
            Student ventures · funding board
          </p>
          <h3
            className="ventures-board__title"
            style={{ fontFamily: sansFontStack }}
          >
            Founders <em className="ventures-board__title-accent" style={{ fontFamily: serifFontStack }}>in the making</em>
          </h3>
        </div>
        <a
          href="/student-entrepreneurship"
          className="ventures-board__cta rd-btn"
        >
          <span className="rd-btn__label">See All Ventures</span>
          <ArrowChip className="ventures-board__cta-icon" />
        </a>
      </div>
      <div ref={gridRef} className="ventures-board__mobile-grid">
        {ventureTiles.map((tile, index) => {
          const ratio = tileAspectRatios[index % tileAspectRatios.length];
          return "kind" in tile && tile.kind === "cta" ? (
            <div
              key="cta-startups-mobile"
              data-tile
              className="ventures-board__mobile-tile"
            >
              <LinkTile t={tile} ratio={ratio} />
            </div>
          ) : "kind" in tile ? (
            <div
              key={`mobile-stat-${tile.value}`}
              data-tile
              className="ventures-board__mobile-tile"
            >
              <StoryTile s={tile} ratio={ratio} />
            </div>
          ) : (
            <div
              key={`mobile-${tile.company}`}
              data-tile
              className="ventures-board__mobile-tile"
            >
              <VentureTile v={tile} ratio={ratio} />
            </div>
          );
        })}
      </div>
      <div className="ventures-board__desktop-grid">
        {ventureTileColumns.map((column, columnIndex) => (
          <div key={columnIndex} className="ventures-board__desktop-column">
            {column.map(({ tile, index }) => {
              const ratio = tileAspectRatios[(index + columnIndex) % tileAspectRatios.length];
              return "kind" in tile && tile.kind === "cta" ? (
                <div key="cta-startups" data-tile>
                  <LinkTile t={tile} ratio={ratio} />
                </div>
              ) : "kind" in tile ? (
                <div key={`stat-${tile.value}`} data-tile>
                  <StoryTile s={tile} ratio={ratio} />
                </div>
              ) : (
                <div key={tile.company} data-tile>
                  <VentureTile v={tile} ratio={ratio} />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const studentVentures = [
  {
    company: "Nexera Health",
    founder: "Himanshu Rajpurohit",
    cohort: "CEO Challenge",
    season: "S4",
    pitch: "Redefining workplace wellness for India's fastest-growing companies.",
    logo: nexeraHealthLogo,
    cardImg: "https://images.mastersunion.link/uploads/15042026/v1/Frame16188739811.webp",
  },
  {
    company: "HookD",
    founder: "Dia Goel",
    cohort: "PGP TBM '23",
    season: "S5",
    pitch: "India's first ready-to-eat non-vegetarian snacking brand.",
    logo: hookdLogo,
    cardImg: "https://images.mastersunion.link/uploads/15042026/v1/Frame1618873983.webp",
  },
  {
    company: "Meta Fashion",
    founder: "Arjun Goel",
    cohort: "UG TBM '28",
    season: "S5",
    pitch: "Phygital commerce: connecting in-game discovery with real-world fashion.",
    logo: metaFashionLogo,
    cardImg: "https://images.mastersunion.link/uploads/15042026/v1/SharkTankCard.webp",
  },
  {
    company: "Bullspree",
    founder: "Dharmil Bavishi",
    cohort: "PGP TBM '21",
    season: "S2",
    pitch: "India's favourite stock market playground for learning and investing.",
    logo: bullspreeLogo,
    cardImg: "https://images.mastersunion.link/uploads/15042026/v1/Frame1618873979.webp",
  },
  {
    company: "HiveSchool",
    founder: "Nikhil Gaur",
    cohort: "PGP TBM '24",
    season: "S4",
    pitch: "India's first Sales School, training the next generation of GTM operators.",
    logo: hiveSchoolLogo,
    cardImg: "https://images.mastersunion.link/uploads/15042026/v1/Frame1618873982.webp",
  },
  {
    company: "MemoTag",
    founder: "Reyansh Juneja",
    cohort: "UG TBM '28",
    season: "S4",
    pitch: "AI-driven wearable purpose-built for dementia care.",
    logo: memoTagLogo,
    cardImg: "https://images.mastersunion.link/uploads/25032026/v1/SharkTankCard16.webp",
  },
];

function SharkTankSection() {
  return (
    <div
      className="home-shark-wall shark-tank"
      style={{ background: "linear-gradient(120deg, #16150F 0%, #221F19 45%, #1A1814 72%, #100F0C 100%)" }}
    >
      <div
        aria-hidden
        className="shark-tank__glow"
        style={{
          background:
            "radial-gradient(75% 90% at 4% 0%, rgba(184,145,70,0.20) 0%, rgba(184,145,70,0) 62%), radial-gradient(70% 80% at 96% 100%, rgba(79,163,240,0.14) 0%, rgba(79,163,240,0) 60%)",
        }}
      />
      <div className="shark-tank__body">
        <div>
          <p className="shark-tank__eyebrow">Featured on</p>
          <h4
            className="shark-tank__title"
            style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
          >
            <span style={{ color: "#4FA3F0" }}>Shark Tank</span> <span style={{ color: "#F5CE4B" }}>India.</span>
          </h4>
          <p className="shark-tank__intro">
            Six student-founded ventures pitched on India&apos;s biggest startup stage.
          </p>
          <p className="shark-tank__count">
            <span className="shark-tank__count-dot" />
            {studentVentures.length} ventures on air
          </p>
        </div>
        <div aria-hidden className="shark-tank__divider" />
        <div className="home-shark-logo-grid shark-tank__logo-grid">
          {studentVentures.map((venture) => (
            <div
              key={venture.company}
              title={venture.company}
              className="shark-logo-cell group shark-tank__logo-cell"
            >
              {venture.logo ? (
                <ImageTile src={venture.logo} alt={venture.company} size="sm" uniform />
              ) : (
                <span className="shark-tank__logo-fallback">{venture.company}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LogoMarquee({ groups }: { groups: LogoGroup[] }) {
  const logos = groups.flatMap((group) => group.logos).slice(0, 16);
  return (
    <div className="home-logo-wall logo-marquee">
      {logos.map((logo) => {
        const alt = logoAltFromUrl(logo);
        return (
          <div
            key={logo}
            className="logo-cell group logo-marquee__cell"
          >
            <img
              decoding="async"
              src={logo}
              alt={alt}
              title={alt}
              loading="lazy"
              className="logo-mark logo-marquee__logo"
            />
          </div>
        );
      })}
    </div>
  );
}

function Modal({ onClose, children, label }: { onClose: () => void; children: ReactNode; label: string }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
    >
      <div
        className="video-modal__panel"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="video-modal__close"
        >
          ✕
        </button>
        <div className="video-modal__frame">{children}</div>
      </div>
    </div>
  );
}

function CareerFilmSection() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <FilmCard
        eyebrow="Career Series · On film"
        title={
          <>
            How Masters&apos; Union prepares students for{" "}
            <span className="font-editorial-italic career-film__accent">top 1% placements</span>
          </>
        }
        blurb="Recruiter access, live industry projects and year-round career coaching: the placement engine, explained in full."
        action="WATCH THE PODCAST"
        imageUrl={podcastStillImage}
        imageAlt="Pratham Mittal with Abhishek Kaul, guest of the Masters' Union career podcast"
        imageFit="contain"
        onPlay={() => setOpen(true)}
      />
      {open && (
        <Modal onClose={() => setOpen(false)} label="Placements podcast">
          <iframe
            className="video-modal__media"
            src="https://www.youtube.com/embed/uiNTwDixAts?autoplay=1&rel=0"
            title="How Masters' Union prepares students for top 1% placements"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </Modal>
      )}
    </>
  );
}

function EntrepreneurshipFilmSection() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <FilmCard
        eyebrow="Entrepreneurship · On film"
        title={
          <>
            <span className="ventures-film__line">They don&apos;t wait for graduation.</span>
            <span className="font-editorial-italic ventures-film__line ventures-film__accent">They launch. They raise. They build.</span>
          </>
        }
        blurb="A look inside the studios, capital and mentor rooms that take a student idea from first pitch to paying customers."
        action="Play film"
        imageUrl={studioStillImage}
        imageAlt="Masters' Union students reviewing printed design work around a studio table"
        onPlay={() => setOpen(true)}
      />
      {open && (
        <Modal onClose={() => setOpen(false)} label="Entrepreneurship film">
          <video
            preload="metadata"
            src={ventureFilmVideo}
            className="video-modal__media"
            controls
            autoPlay
            playsInline
          />
        </Modal>
      )}
    </>
  );
}

export function FacultySection({ dark }: { dark?: boolean }) {
  return (
    <SectionShell section={facultySection} dark={dark}>
      <FacultyGrid dark={dark} />
    </SectionShell>
  );
}

export function HomeShowcase() {
  return (
    <>
      <SectionShell section={facultySection}>
        <FacultyGrid />
      </SectionShell>
      <ScholarVideoRail bg="scholar-rail--white" />
      <StudentLifeBreather />
      <SectionShell section={careerSection}>
        <PlacementStatsSection />
        <CareerFilmSection />
        <TestimonialFilmStrip />
        <div className="recruiter-wall__spacer">
          <LogoWall
            groups={[
              {
                label: "Recruiters",
                logos: [
                  ...logoGroupsTech.flatMap((group) => group.logos.slice(0, 4)),
                  pwcLogo,
                  servicenowLogo,
                  physicsWallahLogo,
                  ipvLogo,
                ],
              },
            ]}
            size="sm"
          />
        </div>
      </SectionShell>
      <FoundersSection />
      <SectionShell section={entrepreneurshipSection}>
        <EntrepreneurshipFilmSection />
        <div className="ventures-board__spacer">
          <VenturesBoard />
        </div>
        <div className="logo-marquee__spacer">
          <LogoMarquee groups={logoGroupsConsumer} />
        </div>
        <div className="shark-tank__spacer">
          <SharkTankSection />
        </div>
      </SectionShell>
      <SectionShell section={partnershipsSection}>
        <LogoWall groups={logoGroupsAcademic} withFilter size="sm" even />
      </SectionShell>
    </>
  );
}

function FoundersSection() {
  return (
    <section id="founders" className="founder-quote rd-dash-band">
      <div aria-hidden="true" className="rd-dash-band__decor">
        <span className="rd-dash-band__rule rd-dash-band__rule--top" />
        <span className="rd-dash-band__rule rd-dash-band__rule--bottom" />
        <span className="rd-dash-band__vrule" />
        <span className="rd-dash-band__type">Build Build Build Build</span>
      </div>
      <div className="founder-quote__container">
        <div className="founder-quote__panel">
          <div className="founder-quote__grid">
            <div className="founder-quote__copy">
              <div className="founder-quote__text">
                <Quote className="founder-quote__icon" />
                <h2
                  className="founder-quote__quote"
                  style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                >
                  &quot;If education was working, we wouldn&apos;t have built{" "}
                  <span className="founder-quote__quote-accent" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                    Masters&apos; Union.
                  </span>
                  &quot;
                </h2>
                <div className="founder-quote__attribution">
                  <div
                    className="founder-quote__rule"
                    style={{ background: "linear-gradient(90deg, #39B5D7, #F7D544, #E38330)" }}
                  />
                  <div>
                    <p className="founder-quote__name">
                      Pratham Mittal
                    </p>
                    <p className="founder-quote__role">
                      Founder, Masters&apos; Union
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="founder-quote__photo-col">
              <img
                decoding="async"
                src={founderPrathamPhoto}
                alt="Pratham Mittal"
                loading="lazy"
                width={1920}
                height={1280}
                className="founder-quote__photo"
              />
              <div className="founder-quote__shade" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
