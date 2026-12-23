"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CampusRadioEpisode = {
  id: string;
  name: string;
  designation: string;
  title: string;
  description: string;
  duration: string;
};

const episodes: CampusRadioEpisode[] = [
  {
    id: `x2cTqBhJ-gw`,
    name: `Bikram Singh Bedi`,
    designation: `Vice President & MD, Google Cloud India`,
    title: `What Google Is Really Worried About Beyond AI`,
    description: `Google Cloud's India head on what actually keeps large tech companies awake — trust, data sovereignty and talent — and the skills students need past the AI hype cycle.`,
    duration: `1h 02m`,
  },
  {
    id: `FTPnf8jWz3E`,
    name: `Joe Foster`,
    designation: `Founder, Reebok`,
    title: `How He Beat Adidas and Nike Without Competing`,
    description: `The founder of Reebok on building a global sportswear brand from a Bolton factory floor, and why he refused to fight incumbents on their own terms.`,
    duration: `58m`,
  },
  {
    id: `v4_2w_p_bGo`,
    name: `Amitabh Kant`,
    designation: `Ex-CEO, NITI Aayog`,
    title: `What's the Next Billion-Dollar Business Opportunity in India?`,
    description: `India's former policy architect maps the sectors — energy, manufacturing, healthcare — where the next decade of billion-dollar companies will be built.`,
    duration: `1h 28m`,
  },
  {
    id: `R_K07FNKii4`,
    name: `Sushant Dash`,
    designation: `CEO, Tata Starbucks`,
    title: `How to Build a Billion-Dollar Coffee Business`,
    description: `Unit economics, real estate maths and brand discipline behind scaling Starbucks in a tea-drinking country.`,
    duration: `52m`,
  },
  {
    id: `wtPk0NnUTPA`,
    name: `Vikram Pawah`,
    designation: `President & CEO, BMW Group India`,
    title: `The Business Behind Selling 2 Million Cars a Year`,
    description: `A CEO's breakdown of luxury demand, dealer economics and how premium brands defend pricing power in a value-obsessed market.`,
    duration: `55m`,
  },
  {
    id: `Eq_zR_MIZBM`,
    name: `Nitin Gadkari`,
    designation: `Union Minister for Road Transport & Highways`,
    title: `Unfiltered on Pollution, E20 Petrol & Policy Mistakes`,
    description: `An unusually candid conversation on infrastructure delivery, alternative fuels and the policy trade-offs behind India's mobility transition.`,
    duration: `48m`,
  },
  {
    id: `ZhFVNTM4Smg`,
    name: `Ashwin Damera`,
    designation: `Co-founder & CEO, Eruditus`,
    title: `The Mental Models Behind a $3 Billion Company`,
    description: `How a bootstrapped-thinking founder built one of edtech's few profitable unicorns, and the decision frameworks he reuses at every stage.`,
    duration: `1h 29m`,
  },
  {
    id: `aYqgXabUWWs`,
    name: `Ashish Kashyap`,
    designation: `Founder & CEO, INDmoney`,
    title: `Building a Multi-Billion Dollar Startup in India`,
    description: `A serial founder's 35-minute masterclass on distribution, capital efficiency and building financial products people actually trust.`,
    duration: `35m`,
  },
  {
    id: `or3COrnfJvk`,
    name: `Ranveer Allahbadia & team`,
    designation: `Founders, SuperYou`,
    title: `From ₹0 to ₹100 Crore in Six Months`,
    description: `The marketing playbook behind one of India's fastest consumer launches — creator-led demand, supply chain sprints and retail entry.`,
    duration: `36m`,
  },
  {
    id: `NipRhbyq_Yk`,
    name: `S. M. Vaidya & Rakshit Hargave`,
    designation: `Former Chairman, Indian Oil · Former MD, Nivea India`,
    title: `Why 99% of Successful People Build Boring Businesses`,
    description: `Two veteran leaders argue for unglamorous, cash-generating business models over narrative-driven bets.`,
    duration: `1h 05m`,
  },
  {
    id: `7mpvmvihIxU`,
    name: `Ronnie Screwvala`,
    designation: `Co-founder, upGrad · Founder, UTV Group`,
    title: `The DNA Behind Becoming a Successful Entrepreneur`,
    description: `From building UTV to scaling upGrad — what separates operators who compound from founders who stall.`,
    duration: `1h 10m`,
  },
  {
    id: `vn2KjbHVfxU`,
    name: `Mayank Kumar`,
    designation: `Co-founder, upGrad`,
    title: `How upGrad Made ₹1,900 Crore Selling Premium Courses`,
    description: `Pricing, sales engines and retention inside India's largest online higher-education business.`,
    duration: `51m`,
  },
  {
    id: `RValqQMqf48`,
    name: `Manish Taneja`,
    designation: `CEO & MD, Purplle`,
    title: `Building a ₹4,000 Cr Brand Without the Hype`,
    description: `How Purplle grew beauty commerce in tier-2 India with patient capital, private labels and unfashionable discipline.`,
    duration: `1h 04m`,
  },
  {
    id: `QfWDX3juaKk`,
    name: `Bipin Preet Singh`,
    designation: `Co-founder & CEO, MobiKwik`,
    title: `What It Takes to Build a Billion-Dollar Brand`,
    description: `A fintech founder on surviving regulation cycles, funding winters and the long road to profitability and IPO.`,
    duration: `57m`,
  },
  {
    id: `sLaUD7gLW-k`,
    name: `Hitesh Oberoi`,
    designation: `MD & CEO, Info Edge (Naukri.com)`,
    title: `The Man Behind Naukri.com's Success`,
    description: `Building India's most durable internet business, and how Info Edge became an operator-investor across Zomato and PolicyBazaar.`,
    duration: `1h 08m`,
  },
  {
    id: `IN5fMF5M8Ic`,
    name: `Sangeet Kumar`,
    designation: `Co-founder & CEO, Addverb Technologies`,
    title: `From 0 to a ₹600 Crore Robotics Company`,
    description: `Deep-tech manufacturing from India — hardware margins, global clients and why robotics needed patient engineering, not blitzscaling.`,
    duration: `1h 01m`,
  },
  {
    id: `ZyhFLbrcPlg`,
    name: `Amit Ramani`,
    designation: `Founder & CEO, Awfis`,
    title: `Inside How Awfis Became a ₹1,200 Crore Company`,
    description: `The economics of flexible workspaces, asset-light expansion and taking a real-estate business public.`,
    duration: `56m`,
  },
  {
    id: `r6b3EEDDZao`,
    name: `Arjun Ranga`,
    designation: `MD, Cycle Pure Agarbathi`,
    title: `How Cycle Pure Became the World's Largest Agarbatti Brand`,
    description: `A century-old family business on distribution depth, generational transitions and modernising a traditional category.`,
    duration: `1h 00m`,
  },
  {
    id: `OqYn1oHTee4`,
    name: `Tejas Goenka`,
    designation: `MD, Tally Solutions`,
    title: `How Tally Disrupted India's SMEs with 90% Market Share`,
    description: `Product simplicity, channel trust and pricing that made Tally the default software for millions of Indian businesses.`,
    duration: `1h 03m`,
  },
  {
    id: `uOhVaUvRVPE`,
    name: `Chandan Mendiratta`,
    designation: `Ex-Brand Head, Zepto · Ex-Zomato`,
    title: `71-Minute Marketing Masterclass`,
    description: `The mind behind Zomato and Zepto's cultural virality on tone, timing and building brand memory with tiny budgets.`,
    duration: `1h 11m`,
  },
  {
    id: `gH8smdwTxD4`,
    name: `Rajesh Khullar`,
    designation: `Chief Principal Secretary to CM, Haryana`,
    title: `The Truth About Indian Governance`,
    description: `An IAS veteran and former World Bank Executive Director on how policy actually gets executed at state scale.`,
    duration: `1h 37m`,
  },
  {
    id: `9PLEHWhcnno`,
    name: `Kiren Rijiju`,
    designation: `Union Minister of Parliamentary Affairs`,
    title: `The Hidden Cost of Cricket Obsession in India`,
    description: `Sports economics, Olympic ambition and why India's talent pipeline stays narrow.`,
    duration: `45m`,
  },
  {
    id: `aS7msGQx8BU`,
    name: `Dr. Shefali Trasi Nerurkar`,
    designation: `Co-founder, Fixderma`,
    title: `A ₹187 Crore Skincare Brand Without VC Funding`,
    description: `Bootstrapped dermatology-led product building, export markets and margin-first growth.`,
    duration: `49m`,
  },
  {
    id: `0sMWviewwqs`,
    name: `Nuseir Yassin`,
    designation: `Founder, Nas Company (Nas Daily)`,
    title: `If AI Takes Your Job, How Will the Economy Survive?`,
    description: `A creator-entrepreneur on attention markets, automation and building companies around communities.`,
    duration: `50m`,
  },
];

const topEpisodes = episodes.slice(0, 5);

export const youtubeMaxResThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const youtubeMqThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

export function SectionHeading({
  eyebrow,
  title,
  lede,
  icon: Icon,
  stack,
  compact,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  icon?: LucideIcon;
  stack?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "radio-heading",
        compact && stack ? "radio-heading--tight" : "radio-heading--roomy",
        stack ? "radio-heading--stacked" : "radio-heading--inline",
      )}
    >
      <div className={stack ? "radio-heading__intro--wide" : "radio-heading__intro--narrow"}>
        <div className="radio-heading__eyebrow-row">
          {Icon && <Icon className="radio-heading__icon" />}
          <p className="radio-heading__eyebrow">
            {eyebrow}
          </p>
        </div>
        <h2
          className={`radio-heading__title ${
            compact && stack ? "radio-heading__title--compact" : "radio-heading__title--regular"
          }`}
          style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
          {title}
        </h2>
      </div>
      <p
        className={cn(
          "radio-heading__lede",
          stack ? "radio-heading__lede--wide" : "radio-heading__lede--narrow",
        )}
      >
        {lede}
      </p>
    </div>
  );
}

const posterBikram = "/assets/poster-bikram-DIY59BCO.jpg";
const posterJoe = "/assets/poster-joe-Dm6sg-Z-.jpg";
const posterAmitabh = "/assets/poster-amitabh-v2-DyGx_D1p.jpg";
const posterSushant = "/assets/poster-sushant-v2-Db7pMCCA.jpg";
const posterVikram = "/assets/poster-vikram-BFvUMisj.jpg";

const posters = [posterBikram, posterJoe, posterAmitabh, posterSushant, posterVikram];

function parseDesignation(designation: string) {
  const lastComma = designation.lastIndexOf(",");
  return lastComma > 0 && !designation.includes("·")
    ? {
        role: designation.slice(0, lastComma).trim(),
        company: designation.slice(lastComma + 1).trim(),
      }
    : { role: designation, company: "" };
}

function ChevronGlyph({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className="radio-player__chevron"
      aria-hidden={true}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"}
      />
    </svg>
  );
}

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PlayBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("radio-episode__play-badge", className)}
    >
      <PlayGlyph className="radio-episode__play-icon" />
    </span>
  );
}

function EpisodeCard({ episode, index }: { episode: CampusRadioEpisode; index: number }) {
  const { role, company } = parseDesignation(episode.designation);
  return (
    <div className="radio-episode">
      <img
        src={posters[index]}
        alt={`${episode.name}, ${episode.designation}`}
        loading="lazy"
        decoding="async"
        className="radio-episode__poster"
      />
      <div className="radio-episode__shade-top" />
      <div className="radio-episode__label">
        <span className="radio-episode__label-pill">
          Campus Radio
        </span>
      </div>
      <div className="radio-episode__shade-bottom" />
      <div className="radio-episode__content">
        <PlayBadge className="radio-episode__play-badge--card" />
        <p className="radio-episode__headline">
          {company || role}
        </p>
        <div className="radio-episode__name-row">
          <span className="radio-episode__name">
            {episode.name}
          </span>
        </div>
        <p className="radio-episode__role">
          {company ? role : ""}
        </p>
        <h3
          className="radio-episode__title"
          style={{ fontFamily: "'Fraunces', Georgia, serif" }}
        >
          {episode.title}
        </h3>
      </div>
    </div>
  );
}

function EpisodeVideoModal({
  episode,
  onClose,
}: {
  episode: CampusRadioEpisode;
  onClose: () => void;
}) {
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
      className="radio-player__modal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={episode.title}
    >
      <div
        className="radio-player__modal-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="radio-player__modal-close"
        >
          ✕
        </button>
        <div className="radio-player__modal-frame">
          <iframe
            className="radio-player__modal-video"
            src={`https://www.youtube.com/embed/${episode.id}?autoplay=1&rel=0`}
            title={episode.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="radio-player__modal-details">
          <p className="radio-player__modal-designation">
            {episode.designation}
          </p>
          <h3 className="radio-player__modal-title">
            {episode.name} — {episode.title}
          </h3>
        </div>
      </div>
    </div>
  );
}

export function CampusRadio() {
  const [activeEpisode, setActiveEpisode] = useState<CampusRadioEpisode | null>(null);
  const [index, setIndex] = useState(1);
  const list = topEpisodes.slice(0, 5);
  const current = list[index];
  const items = useMemo(() => list.map((episode, i) => ({ episode, index: i })), [list]);

  const step = (delta: number) => {
    setIndex((prev) => Math.max(0, Math.min(list.length - 1, prev + delta)));
  };

  return (
    <section
      id="campus-radio"
      className="radio-section"
    >
      <div className="radio-section__inner">
        <SectionHeading
          eyebrow="MU / 05"
          title="Campus Radio"
          lede="Candid campus conversations with the people building India Inc."
        />

        <div
          className="radio-player__stage"
          aria-live="polite"
        >
          {items.map(({ episode, index: n }) => {
            let offset = n - index;
            if (offset > list.length / 2) offset -= list.length;
            if (offset < -list.length / 2) offset += list.length;
            const isActive = offset === 0;
            const translateX = offset * 72;
            const rotation = offset * 2.2;
            return (
              <button
                key={episode.id}
                type="button"
                onClick={() => (isActive ? setActiveEpisode(episode) : setIndex(n))}
                aria-label={isActive ? `Play ${episode.title}` : `Show ${episode.title}`}
                aria-current={isActive ? "true" : undefined}
                className="group radio-player__slide"
                style={{
                  zIndex: 20 - Math.abs(offset),
                  opacity: Math.abs(offset) > 2 ? 0 : isActive ? 1 : 0.7,
                  filter: isActive ? "none" : "saturate(.78) brightness(.9)",
                  transform: `translate(calc(-50% + ${translateX}%), -50%) rotate(${rotation}deg) scale(${isActive ? 1 : 0.84})`,
                  pointerEvents: Math.abs(offset) > 2 ? "none" : "auto",
                }}
              >
                <EpisodeCard episode={episode} index={n} />
              </button>
            );
          })}
        </div>

        <div className="radio-player__controls">
          <div className="radio-player__info">
            <div className="radio-player__meta">
              <span className="radio-player__speaker">
                {current.name}
              </span>
              <span className="radio-player__designation">
                {current.designation}
              </span>
            </div>
            <p className="radio-player__episode-title">
              {current.title}
            </p>
          </div>

          <div className="radio-player__buttons">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Previous episode"
              className="radio-player__nav-button"
            >
              <ChevronGlyph direction="left" />
            </button>
            <p className="radio-player__counter">
              <strong className="radio-player__counter-current">
                {String(index + 1).padStart(2, "0")}
              </strong>
              {" / "}
              {String(list.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={index === list.length - 1}
              aria-label="Next episode"
              className="radio-player__nav-button"
            >
              <ChevronGlyph direction="right" />
            </button>
          </div>
        </div>

        <Link
          href="/campus-radio"
          className="group radio-section__link"
        >
          View all episodes{" "}
          <span className="radio-section__link-arrow">→</span>
        </Link>
      </div>

      {activeEpisode && (
        <EpisodeVideoModal episode={activeEpisode} onClose={() => setActiveEpisode(null)} />
      )}
    </section>
  );
}
