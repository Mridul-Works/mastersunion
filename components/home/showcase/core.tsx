"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowChip, CursorTag, SelectionHandles } from "@/components/home/redesign/Decor";
import { TrackedLink, WidgetFrame } from "@/components/site/shared";
import { cn } from "@/lib/utils";
import { useRail } from "@/lib/use-rail";
import {
  campusPoint,
  dottedMapPath,
  headlineStats,
  internationalLocations,
  placementCtcStats,
  placementMapConfig,
  placementReportUrl,
  projectToMap,
  scholarVideos,
  studentLifeImage,
  type ScholarVideo,
  type ShowcaseSection,
} from "@/data/home/showcase-core";

export {
  bullspreeLogo,
  eightNetworkPhotoUrl,
  entrepreneurshipSection,
  facultySection,
  careerSection,
  hiveSchoolLogo,
  logoGroupsAcademic,
  logoGroupsConsumer,
  logoGroupsTech,
  memoTagLogo,
  nexeraHealthLogo,
  partnershipsSection,
  podcastStillImage,
  seedsAiPhoto,
  studioStillImage,
  woodysPhoto,
} from "@/data/home/showcase-core";
export type { LogoGroup, ShowcaseSection } from "@/data/home/showcase-core";

type Metric = { value: string; label: string };

const placementMetrics = [
  headlineStats.find((stat) => stat.label === "Highest CTC"),
  ...["Average", "Domestic average"].map((label) => {
    const stat = placementCtcStats.find((item) => item.label === label);
    return stat ? { value: `₹${stat.value.toFixed(2)} LPA`, label: `${label} CTC` } : undefined;
  }),
  ...["International onsite average CTC", "International offers", "Recruiting organisations"].map((label) =>
    headlineStats.find((stat) => stat.label === label),
  ),
].filter((stat): stat is Metric => stat !== undefined);

const campusPosition = projectToMap(campusPoint.lat, campusPoint.lng);

const destinations = internationalLocations.map((location) => {
  const point = projectToMap(location.lat, location.lng);
  const bend = Math.hypot(point.x - campusPosition.x, point.y - campusPosition.y) * 0.3;
  return {
    ...location,
    ...point,
    arc: `M${campusPosition.x} ${campusPosition.y}Q${(campusPosition.x + point.x) / 2} ${(campusPosition.y + point.y) / 2 - bend} ${point.x} ${point.y}`,
  };
});

export function PlacementStatsSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [mapPlaying, setMapPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the reduced-motion preference once after mount (browser-only API)
    setMapPlaying(!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);
  }, []);

  useEffect(() => {
    if (!mapPlaying || !inView) return;
    const interval = window.setInterval(() => setActiveIndex((index) => (index + 1) % destinations.length), 2600);
    return () => window.clearInterval(interval);
  }, [mapPlaying, inView]);

  return (
    <section ref={ref} className="home-placement-panel" aria-label="PG TBM 2026 placement statistics">
      <div className="home-placement-summary">
        <header>
          <span className="home-placement-cohort">PG TBM · 2026 statistics</span>
          <h3>A cohort. A world of opportunity.</h3>
          <p>Technology &amp; Business Management · Class of 2026</p>
        </header>
        <dl className="home-placement-metrics">
          {placementMetrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
        <p className="home-placement-source">
          Source: PG TBM Placement Report 2026. These outcomes relate to this programme and cohort only.
        </p>
        <TrackedLink href={placementReportUrl} dark className="home-placement-report">
          View PG TBM 2026 placement report
        </TrackedLink>
      </div>
      <div className="home-placement-world">
        <div className="home-placement-world-head">
          <p>
            <strong>{destinations.length}</strong> international locations
          </p>
          <button
            type="button"
            onClick={() => setMapPlaying((playing) => !playing)}
            aria-label={mapPlaying ? "Pause placement map" : "Play placement map"}
          >
            {mapPlaying ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
          </button>
        </div>
        <svg
          viewBox={`0 0 ${placementMapConfig.width} ${placementMapConfig.height}`}
          aria-hidden="true"
          focusable="false"
        >
          <path
            d={dottedMapPath}
            className="home-placement-land"
            strokeDasharray={`0 ${placementMapConfig.dotSpacing}`}
          />
          {destinations.map((destination, index) => (
            <g key={destination.id} data-active={activeIndex === index} data-status={destination.status}>
              <path d={destination.arc} className="home-placement-route" />
              <circle
                cx={destination.x}
                cy={destination.y}
                r={activeIndex === index ? 6 : 3.5}
                className="home-placement-dot"
              />
            </g>
          ))}
          <circle cx={campusPosition.x} cy={campusPosition.y} r={5} className="home-placement-campus" />
        </svg>
        <div className="home-placement-destination" aria-live="off">
          <span>
            Gurugram <span aria-hidden="true">→</span>
          </span>
          <strong>{destinations[activeIndex]?.name}</strong>
        </div>
        <div className="home-placement-key">
          <span>Established destinations</span>
          <span>New in 2026</span>
        </div>
      </div>
    </section>
  );
}

function ScholarVideoModal({ video, onClose }: { video: ScholarVideo; onClose: () => void }) {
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
      className="scholar-video__backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="scholar-video__dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="scholar-video__close"
        >
          ✕
        </button>
        <div className="scholar-video__player">
          {video.kind === "youtube" ? (
            <iframe
              className="scholar-video__media"
              src={`https://www.youtube.com/embed/${video.src}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video className="scholar-video__media" src={video.src} controls autoPlay playsInline />
          )}
        </div>
      </div>
    </div>
  );
}

export function ScholarVideoRail({ bg = "scholar-rail--sand" }: { bg?: string }) {
  const [activeVideo, setActiveVideo] = useState<ScholarVideo | null>(null);
  const { railRef, canScrollPrev, canScrollNext, scrollBy } = useRail({ distance: 0.8, maxDistance: 720 });

  return (
    <section id="masters" className={`home-section-rule scholar-rail ${bg}`}>
      <div className="scholar-rail__inner">
        <div className="scholar-rail__intro">
          <p className="scholar-rail__eyebrow">
            500+ Masters
          </p>
          <h2
            className="scholar-rail__title"
            style={{ fontFamily: `'Fraunces', Georgia, serif` }}
          >
            Built by Scholars, Led by Industry Practitioners
          </h2>
          <p className="scholar-rail__lede">
            At Masters&apos; Union University, your classroom is powered by Ivy League academics and global business
            leaders, from Harvard to McKinsey, from Wharton to Google. Our Masters don&apos;t just teach the playbook.
            They wrote it.
          </p>
          <div className="scholar-rail__controls">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous videos"
              className="group scholar-rail__prev"
            >
              <span className="scholar-rail__prev-icon">←</span>
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={!canScrollNext}
              aria-label="Next videos"
              className="group scholar-rail__next"
            >
              <span className="scholar-rail__next-icon">→</span>
            </button>
          </div>
        </div>
        <div
          ref={railRef}
          className="scholar-rail__track"
        >
          {scholarVideos.map((video, index) => (
            <button
              key={video.src}
              type="button"
              onClick={() => setActiveVideo(video)}
              className={`group scholar-rail__card ${index % 2 === 1 ? "scholar-rail__card--offset" : ""}`}
            >
              <div className="scholar-rail__poster">
                <div className="scholar-rail__poster-frame">
                  <img
                    decoding="async"
                    src={video.thumb}
                    alt={video.title}
                    loading="lazy"
                    className="scholar-rail__poster-image"
                  />
                </div>
                <div className="scholar-rail__poster-shade" />
                <div className="scholar-rail__poster-border" />
                <div className="scholar-rail__play">
                  <div className="scholar-rail__play-button">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="scholar-rail__meta">{video.meta}</p>
              <h3
                className="scholar-rail__card-title"
                style={{ fontFamily: `'Fraunces', Georgia, serif` }}
              >
                {video.title}
              </h3>
            </button>
          ))}
        </div>
      </div>
      {activeVideo && <ScholarVideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  );
}

export type FilmCardProps = {
  eyebrow: string;
  title: ReactNode;
  blurb: string;
  action: string;
  onPlay: () => void;
  imageUrl?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
};

export function FilmCard({
  eyebrow,
  title,
  blurb,
  action,
  onPlay,
  imageUrl,
  imageAlt,
  imageFit = "cover",
}: FilmCardProps) {
  const contain = imageFit === "contain";

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onPlay}
      aria-label={action}
      className={cn(
        "home-editorial-film immersion-film group film-card",
        contain && "home-film-cutout",
      )}
    >
      {imageUrl ? (
        <span className={cn("immersion-film-photo film-card__photo", contain ? "film-card__photo--cutout" : "film-card__photo--tinted")}>
          <img
            src={imageUrl}
            alt={imageAlt ?? ""}
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className={cn("film-card__image", contain ? "film-card__image--contain" : "film-card__image--cover")}
          />
        </span>
      ) : (
        <span className="immersion-film-photo home-film-placeholder film-card__placeholder">
          <span className="film-card__placeholder-inner">
            <Play className="film-card__placeholder-icon" strokeWidth={1} aria-hidden="true" />
            <span className="font-tech film-card__placeholder-label">Photo coming soon</span>
          </span>
        </span>
      )}
      <span
        className="immersion-film-shade film-card__shade"
        aria-hidden="true"
      />
      <span
        className={cn(
          "film-card__content",
          contain ? "film-card__content--contain" : "film-card__content--cover",
        )}
      >
        <span className="immersion-spectrum film-card__spectrum" aria-hidden="true" />
        <span className="font-tech film-card__eyebrow">
          {eyebrow}
        </span>
        <span className="film-card__title">
          {title}
        </span>
        <span className="film-card__blurb">
          {blurb}
        </span>
        <span className="film-card__actions">
          <span className="film-play-cta film-card__play">
            <Play aria-hidden="true" className="film-card__play-icon" strokeWidth={1.5} />
          </span>
          <span className="font-tech film-card__action">{action}</span>
        </span>
      </span>
    </Button>
  );
}

function StudentLifeCta() {
  return (
    <Link
      href="/experience-mastersunion"
      className="startup-day-cta campus-day__cta"
    >
      <span className="campus-day__cta-label">
        See a day in the life
      </span>
      <span className="campus-day__cta-circle">
        <ArrowRight className="campus-day__cta-arrow" />
      </span>
    </Link>
  );
}

export function StudentLifeBreather() {
  return (
    <section className="student-life-breather home-section-rule campus-day rd-canvas">
      <div className="campus-day__inner">
        <div className="campus-day__header">
          <p className="campus-day__kicker">
            Student Life
          </p>
          <p className="campus-day__label">A Tuesday on campus</p>
        </div>
        <div className="campus-day__body">
          <div className="campus-day__copy">
            <h2
              className="campus-day__title"
              style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
            >
              A day at Masters&apos; Union University can be{" "}
              <span className="text-brand-gradient campus-day__title-accent" style={{ fontFamily: `'Fraunces', Georgia, serif` }}>
                rather unusual.
              </span>
            </h2>
            <p className="campus-day__intro">
              One Tuesday, hour by hour: Shopify orders before breakfast, a lecture from the people who ran Airtel and
              Zomato, a content shoot in the corridor, and a hostel that runs like a startup.
            </p>
            <div className="campus-day__cta-wrap">
              <StudentLifeCta />
            </div>
          </div>
          <Link
            href="/experience-mastersunion"
            className="group campus-day__photo rd-sel"
          >
            <img
              src={studentLifeImage}
              alt="Students working together around a project table at Masters' Union"
              loading="lazy"
              decoding="async"
              width={2048}
              height={1365}
              className="campus-day__photo-image"
            />
            <span aria-hidden className="bg-brand-gradient campus-day__photo-bar" />
            <span className="campus-day__photo-shade" />
            <span className="campus-day__photo-caption">
              <span aria-hidden className="bg-brand-gradient campus-day__photo-dot" />
              7:30am → 7:30pm
            </span>
            <SelectionHandles inset label="A Tuesday on campus" dim="7:30am to 7:30pm" />
          </Link>
          <CursorTag label="Founder" tone="green" className="campus-day__cursor campus-day__cursor--founder" />
          <CursorTag label="Customer no. 1" tone="orange" className="campus-day__cursor campus-day__cursor--customer" />
        </div>
      </div>
    </section>
  );
}

export function SectionShell({
  section,
  children,
  aside,
  noRule,
  dark,
}: {
  section: ShowcaseSection;
  children?: ReactNode;
  aside?: ReactNode;
  noRule?: boolean;
  dark?: boolean;
}) {
  const heading = (
    <>
      <p
        className={`section-shell__eyebrow ${dark ? "section-shell__eyebrow--dark" : "section-shell__eyebrow--light"}`}
      >
        {section.eyebrow}
      </p>
      <h2
        className={`section-shell__title ${dark ? "section-shell__title--dark" : "section-shell__title--light"}`}
        style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
      >
        {section.title}
        <span className="section-shell__title-italic" style={{ fontFamily: `'Fraunces', Georgia, serif` }}>
          {section.titleItalic}
        </span>
      </h2>
    </>
  );

  const ctaClass = `group section-shell__cta rd-btn ${dark ? "section-shell__cta--dark" : "section-shell__cta--light"}`;
  const ctaArrowClass = "section-shell__cta-arrow";
  const cta = section.cta;
  const download = section.download;

  const intro = (
    <div className="section-shell__intro">
      <p className={`section-shell__lede ${dark ? "section-shell__lede--dark" : "section-shell__lede--light"}`}>{section.lede}</p>
      <div className="section-shell__actions">
        {cta &&
          (cta.to.startsWith("http") ? (
            <a href={cta.to} target="_blank" rel="noreferrer" className={ctaClass}>
              <span className="rd-btn__label">{cta.label}</span>
              <ArrowChip direction="up-right" className={ctaArrowClass} />
            </a>
          ) : (
            <Link href={cta.to} className={ctaClass}>
              <span className="rd-btn__label">{cta.label}</span>
              <ArrowChip direction="up-right" className={ctaArrowClass} />
            </Link>
          ))}
        {download &&
          (download.widgetId ? (
            <WidgetFrame widgetId={download.widgetId} title={download.label} dark>
              {download.label}
            </WidgetFrame>
          ) : (
            <TrackedLink href={download.href} dark>
              {download.label}
            </TrackedLink>
          ))}
      </div>
    </div>
  );

  const stats = (
    <dl className="section-shell__stats">
      {section.stats.map((stat) => (
        <div key={stat.label} className="section-shell__stat">
          <dd
            className={`section-shell__stat-value ${dark ? "section-shell__stat-value--dark" : "section-shell__stat-value--light"}`}
            style={{ fontFamily: `'Fraunces', Georgia, serif` }}
          >
            {stat.value}
          </dd>
          <dt
            className={`section-shell__stat-label ${dark ? "section-shell__stat-label--dark" : "section-shell__stat-label--light"}`}
          >
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  );

  return (
    <section
      id={section.id}
      className={`section-shell ${noRule ? "" : "home-section-rule"} ${dark ? "section-shell--transparent" : section.bg}`}
    >
      <div className="section-shell__inner">
        {section.id === "entrepreneurship" && aside ? (
          <div className="section-shell__split">
            <div>
              {heading}
              <div className="section-shell__intro-wrap">{intro}</div>
            </div>
            <div className="section-shell__split-aside">{aside}</div>
          </div>
        ) : (
          <>
            <div className="section-shell__head-row">
              <div>{heading}</div>
              {aside && <div className="section-shell__aside">{aside}</div>}
            </div>
            <div className="section-shell__body-row">
              {intro}
              {stats}
            </div>
          </>
        )}
        {children}
      </div>
    </section>
  );
}
