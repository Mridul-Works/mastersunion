"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ApplyWidgetDialog } from "@/components/site/ApplyWidgetDialog";
import { ProgrammeDisclaimer } from "@/components/site/shared";
import { schoolName, useCountry } from "@/components/site/SectionNav";
import { fetchGlobalPrograms, pickProgramId } from "@/lib/server-fns";
import { trackCta, whatsappLink } from "@/lib/leads";
import { usePersona } from "@/lib/persona";
import { EventsSection } from "@/components/home/EventsSection";
import { ProgramChatDialog } from "@/components/home/ProgramChatDialog";

const schoolImage = "/assets/school-BSTIeYIp.webp";
const collegeImage = "/assets/college-5VtvQ4YX.webp";
const workImage = "/assets/work-DSxzWWQN.webp";
const ownerImage = "/assets/owner-CFJCfKRJ.webp";
const postgraduateEditorialImage = "/assets/editorial-postgraduate-k2jO_lNE.jpg";
const immersionsEditorialImage = "/assets/editorial-immersions-generated-CovEFQrG.jpg";
const executiveCoachingEditorialImage = "/assets/editorial-executive-coaching-generated-CllfJhwN.jpg";

type ApplyOption = {
  id?: string;
  idInr?: string;
  idRow?: string;
  name: string;
};

type Programme = {
  id?: string;
  slug?: string;
  name: string;
  globalName?: string | null;
  href?: string | null;
  menuOnly?: boolean;
  menuAlias?: boolean;
  isOpen: boolean;
  isActive?: boolean;
  round?: string | null;
  cohort?: string | null;
  deadline?: string | null;
  applyOptions: ApplyOption[];
  waitlistOptions?: ApplyOption[] | null;
};

type ProgrammeGroup = {
  slug: string;
  name: string;
  programs: Programme[];
};

type ProgrammeConfig = {
  headline: string;
  subhead: string;
  theme: string;
  image: string;
};

type ApplyTarget = {
  id?: string;
  title: string;
};

const programConfigs: Record<string, ProgrammeConfig> = {
  undergraduate: {
    headline: `Undergraduate`,
    subhead: `For students in Grade 11 & 12 ready to skip the textbook detour and start building.`,
    theme: `linear-gradient(135deg, #e8f0f5 0%, #d6e6e8 35%, #f0e6d8 70%, #e6d5c5 100%)`,
    image: schoolImage,
  },
  postgraduate: {
    headline: `Postgraduate`,
    subhead: `For undergraduates and fresh graduates trading the placement queue for real ventures.`,
    theme: `linear-gradient(135deg, #f5e6f0 0%, #f7d9c4 25%, #f8e8d4 50%, #d4e6e0 100%)`,
    image: collegeImage,
  },
  executive: {
    headline: `Executive`,
    subhead: `For working professionals levelling up, without pausing the paycheque.`,
    theme: `linear-gradient(135deg, #e6e8f0 0%, #d4dbe8 40%, #c8d5e8 70%, #b8c9e0 100%)`,
    image: workImage,
  },
  family_business: {
    headline: `Family Business`,
    subhead: `For founders, promoters and next-gen leaders scaling the business they already run.`,
    theme: `linear-gradient(135deg, #f5ebe0 0%, #ede3d5 35%, #e2d2c0 65%, #d6c2b0 100%)`,
    image: ownerImage,
  },
  Immersions: {
    headline: `Immersions`,
    subhead: `Short, travel-heavy programmes built inside real factories, markets and boardrooms.`,
    theme: `linear-gradient(135deg, #ece7dd 0%, #ded6c6 45%, #cfc3ad 100%)`,
    image: immersionsEditorialImage,
  },
  executive_coaching: {
    headline: `1:1 Coaching`,
    subhead: `One-to-one coaching for leaders who need presence, clarity and stage command.`,
    theme: `linear-gradient(135deg, #e9e6e1 0%, #d8d3ca 45%, #c3bcb0 100%)`,
    image: executiveCoachingEditorialImage,
  },
};

const defaultProgrammeConfig: ProgrammeConfig = {
  headline: `Programmes`,
  subhead: `Every live Masters' Union programme, straight from our admissions system.`,
  theme: `linear-gradient(135deg, #ece7dd 0%, #ded6c6 45%, #cfc3ad 100%)`,
  image: postgraduateEditorialImage,
};

function formatDeadline(value: string) {
  return new Date(value).toLocaleDateString(`en-GB`, { day: `2-digit`, month: `short`, year: `numeric` });
}

function ProgrammeCard({
  programme,
  index,
  country,
  onApply,
}: {
  programme: Programme;
  index: number;
  country: string | null | undefined;
  onApply: (target: ApplyTarget) => void;
}) {
  const [showOptions, setShowOptions] = useState(false);
  const href = programme.href;
  const applyOptions = programme.applyOptions;
  const waitlistOption = programme.waitlistOptions?.[0];
  const displayName =
    programme.menuOnly || programme.menuAlias
      ? programme.name
      : schoolName(programme.href, programme.globalName ?? programme.name);

  return (
    <li>
      <div className="group/row programme-card__row">
        <span className="programme-card__index">
          {String(index + 1).padStart(2, `0`)}
        </span>
        <div className="programme-card__body">
          {href ? (
            <a
              href={href}
              className="group/name programme-card__name-link"
            >
              <span className="finder-title-link programme-card__name">
                {displayName}
                <ArrowUpRight
                  className="programme-card__name-icon"
                  aria-hidden
                />
              </span>
            </a>
          ) : (
            <span className="programme-card__name-plain">
              {displayName}
            </span>
          )}
          {displayName === (programme.globalName ?? programme.name) &&
            programme.globalName &&
            programme.globalName !== programme.name && (
              <div className="programme-card__alias">{programme.name}</div>
            )}
          <div className="programme-card__meta">
            {programme.isOpen ? (
              <span className="programme-card__badge programme-card__badge--open">
                <span aria-hidden className="programme-card__badge-dot" />
                {programme.round ?? `Applications Open`}
              </span>
            ) : (
              <span className="programme-card__badge programme-card__badge--closed">
                {programme.menuOnly ? `Explore programme` : `Applications closed`}
              </span>
            )}
            {programme.cohort && <span className="programme-card__cohort">{programme.cohort}</span>}
            {programme.isOpen && programme.deadline && (
              <span className="programme-card__deadline">
                {`Closes `}
                <span className="programme-card__deadline-date">{formatDeadline(programme.deadline)}</span>
              </span>
            )}
          </div>
          {showOptions && applyOptions.length > 1 && (
            <div className="programme-card__options">
              {applyOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  data-mu-track="apply_click"
                  onClick={() => {
                    setShowOptions(false);
                    onApply({ id: pickProgramId(option, country), title: `${displayName}: ${option.name}` });
                  }}
                  className="programme-card__option"
                >
                  {option.name}
                </button>
              ))}
            </div>
          )}
        </div>
        {!programme.isOpen && waitlistOption ? (
          <button
            type="button"
            onClick={() =>
              onApply({
                id: pickProgramId(waitlistOption, country),
                title: `${displayName}: Waitlist`,
              })
            }
            className="programme-card__waitlist"
          >
            {`Join the Waitlist`}
            <ArrowUpRight className="programme-card__waitlist-icon" />
          </button>
        ) : programme.isActive ? (
          applyOptions.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                if (applyOptions.length === 1) {
                  onApply({ id: pickProgramId(applyOptions[0], country), title: displayName });
                } else {
                  setShowOptions((open) => !open);
                }
              }}
              className="cta-gradient-pill programme-card__apply"
            >
              {`Apply`}
              <ArrowUpRight className="programme-card__apply-icon" />
            </button>
          ) : href ? (
            <a
              href={href}
              aria-label={`Apply for ${displayName}`}
              className="cta-gradient-pill programme-card__apply"
            >
              {`Apply`}
              <ArrowUpRight className="programme-card__apply-icon" />
            </a>
          ) : null
        ) : href ? (
          <a
            href={href}
            aria-label={`Open ${displayName}`}
            className="programme-card__open"
          >
            <ArrowUpRight className="programme-card__open-icon" />
          </a>
        ) : (
          <span className="programme-card__spacer" />
        )}
      </div>
      <div className="programme-card__divider" />
    </li>
  );
}

export function ProgrammeFinder({ initialCategory }: { initialCategory?: string }) {
  // The visitor's own click wins. Until they click, the category suggested by initialCategory
  // (the stage they picked in the hero) is used, so it can arrive after mount.
  const [clickedSlug, setClickedSlug] = useState<string | null>(null);
  const [chatProgram, setChatProgram] = useState<string | null>(null);
  const [applyTarget, setApplyTarget] = useState<ApplyTarget | null>(null);
  const country = useCountry();
  const { stage } = usePersona();
  const { data, isLoading } = useQuery<ProgrammeGroup[]>({
    queryKey: [`global-programs`],
    queryFn: () => fetchGlobalPrograms(),
    staleTime: 300000,
  });
  const groups = data ?? [];
  const selectedSlug = clickedSlug ?? initialCategory ?? null;
  const selected: ProgrammeGroup | undefined = groups.find((group) => group.slug === selectedSlug) ?? groups[0];
  const config = (selected && programConfigs[selected.slug]) ?? defaultProgrammeConfig;
  const listRef = useRef<HTMLUListElement>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const updateHint = () => setShowScrollHint(list.scrollHeight - list.clientHeight > 8);
    updateHint();
    const observer = new ResizeObserver(updateHint);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selected?.slug, selected?.programs.length]);

  const openCount = selected?.programs.filter((programme) => programme.isOpen).length ?? 0;

  return (
    <section id="programs" className="home-section-rule programme-finder">
      <div className="programme-finder__inner">
        <div className="programme-finder__intro">
          <p className="programme-finder__kicker">
            Programme Finder
          </p>
          <h2
            className="programme-finder__title"
            style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
          >
            {"FIND "}
            <br />
            {" YOUR "}
            <br />
            <span className="programme-finder__title-accent" style={{ fontFamily: `'Fraunces', Georgia, serif` }}>
              Path.
            </span>
          </h2>
          <p className="programme-finder__lede">
            Every programme, its current round and its deadline, live from the admissions system.
          </p>
          <div className="programme-finder__categories" role="group" aria-label="Programme categories">
            {groups.map((group, index) => {
              const isActive = group.slug === (selected?.slug ?? ``);
              return (
                <button
                  key={group.slug}
                  onClick={() => setClickedSlug(group.slug)}
                  aria-pressed={isActive}
                  className={`programme-finder__category ${isActive ? `programme-finder__category--active` : `programme-finder__category--idle`}`}
                >
                  <span className="programme-finder__category-index">{String(index + 1).padStart(2, `0`)}</span>
                  {group.name}
                </button>
              );
            })}
          </div>
        </div>
        <div className="programme-finder__results">
          <div
            key={selected?.slug ?? `loading`}
            className="group programme-finder__spotlight"
            style={{ background: config.theme }}
          >
            <img
              loading="lazy"
              decoding="async"
              src={config.image}
              alt=""
              aria-hidden="true"
              className="programme-finder__spotlight-image"
            />
            <div className="programme-finder__spotlight-scrim" />
            <div className="programme-finder__spotlight-head">
              <p className="programme-finder__spotlight-eyebrow">Currently viewing</p>
              <h3
                className="programme-finder__spotlight-title"
                style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
              >
                {selected?.name ?? config.headline}.
              </h3>
            </div>
            <div className="programme-finder__spotlight-foot">
              <div className="programme-finder__spotlight-rule">
                <p className="programme-finder__spotlight-subhead">{config.subhead}</p>
                {openCount > 0 && (
                  <p className="programme-finder__spotlight-count">
                    {openCount} applications open
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="programme-finder__panel">
            <div className="programme-finder__panel-head">
              <div className="programme-finder__panel-heading">
                <p className="programme-finder__panel-kicker">Browse the list</p>
                <h3
                  className="programme-finder__panel-title"
                  style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
                >
                  Programmes
                </h3>
              </div>
              <span className="programme-finder__count">
                {String(selected?.programs.length ?? 0).padStart(2, `0`)} Total
              </span>
            </div>
            {isLoading && !selected ? (
              <div className="programme-finder__skeleton">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="programme-finder__skeleton-row" />
                ))}
              </div>
            ) : selected ? (
              <ul
                ref={listRef}
                data-lenis-prevent
                className="programme-finder__list"
              >
                {selected.programs.map((programme, index) => (
                  <ProgrammeCard
                    key={`${programme.slug}-${index}`}
                    programme={programme}
                    index={index}
                    country={country}
                    onApply={(target) => {
                      trackCta("apply-open", { programme: target.title });
                      setApplyTarget(target);
                    }}
                  />
                ))}
              </ul>
            ) : (
              <div className="programme-finder__empty">
                <p className="programme-finder__empty-text">
                  {"Live programme details aren't available right now."}
                </p>
                <a
                  href={whatsappLink("admissions", stage)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCta("finder-empty-whatsapp")}
                  className="cta-gradient-pill programme-finder__empty-link"
                >
                  Talk to admissions <ArrowRight className="programme-finder__empty-icon" />
                </a>
              </div>
            )}
            {showScrollHint && (
              <div className="programme-finder__scroll-hint">
                <span className="programme-finder__scroll-hint-text">Scroll to explore</span>
              </div>
            )}
          </div>
        </div>
        <ProgrammeDisclaimer className="programme-finder__disclaimer" />
        <div className="programme-finder__events">
          <EventsSection />
        </div>
      </div>
      <ProgramChatDialog program={chatProgram} onOpenChange={(open) => !open && setChatProgram(null)} />
      <ApplyWidgetDialog
        widgetId={applyTarget?.id ?? null}
        title={applyTarget?.title ?? null}
        onClose={() => setApplyTarget(null)}
      />
    </section>
  );
}
