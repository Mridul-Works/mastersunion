'use client';

import { useEffect, type ReactNode, type RefObject } from "react";
import { useRail } from "@/lib/use-rail";
import { MOBILE_SWIPE_QUERY, mountSwipeDeck } from "@/lib/swipe-deck";
import { CAMPUS_STORIES, CAMPUS_STORIES_URL } from "@/data/home/campus-stories";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="campus-stories__nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg className="campus-stories__link-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

// Below 768px the rail becomes a swipe deck, as on the live site (lib/swipe-deck.ts):
// the header arrows are hidden and the deck adds its own prev / count / next row.
function useMobileDeck(railRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const query = window.matchMedia(MOBILE_SWIPE_QUERY);
    let stop: (() => void) | null = null;
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      if (query.matches && !stop) {
        frame = requestAnimationFrame(() => {
          stop = mountSwipeDeck(rail);
        });
      } else if (!query.matches && stop) {
        stop();
        stop = null;
      }
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      query.removeEventListener("change", sync);
      stop?.();
    };
  }, [railRef]);
}

// The cards: a sideways snap rail with prev / next buttons, and the browse link
// under it. `header` is the section's headline block (rendered on the server
// in CampusStories.tsx); it sits on one row with the short line and the buttons.
export default function CampusStoriesRail({ header }: { header: ReactNode }) {
  const { railRef, canScrollPrev, canScrollNext, scrollBy } = useRail({ distance: 0.82, maxDistance: 660 });
  useMobileDeck(railRef);

  return (
    <div className="campus-stories__inner">
      <div className="campus-stories__top">
        {header}
        <div className="campus-stories__aside">
          <p className="campus-stories__lede">Notes from campus: our people, experiments, milestones, and the ideas taking shape here.</p>
          <div className="campus-stories__nav">
            <button
              type="button"
              className="campus-stories__nav-btn"
              aria-label="Previous campus stories"
              disabled={!canScrollPrev}
              onClick={() => scrollBy(-1)}
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              className="campus-stories__nav-btn"
              aria-label="Next campus stories"
              disabled={!canScrollNext}
              onClick={() => scrollBy(1)}
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>
      </div>

      <div className="campus-stories__rail-wrap">
        <div ref={railRef} className="campus-stories__rail">
          {CAMPUS_STORIES.map((story) => (
            <article key={story.title} className="campus-stories__card">
              <div className="campus-stories__meta">
                <span className="campus-stories__tag">{story.tag}</span>
                <span className="campus-stories__date">
                  {story.month} {story.day} · {story.year}
                </span>
              </div>
              <div className="campus-stories__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={story.image} alt={story.title} loading="lazy" className="campus-stories__image" />
              </div>
              <h3 className="campus-stories__card-title">{story.title}</h3>
              <p className="campus-stories__summary">{story.summary}</p>
              <a className="campus-stories__link" href={story.href}>
                Read from campus
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </div>

      <div className="campus-stories__more">
        <a className="campus-stories__browse" href={CAMPUS_STORIES_URL}>
          Browse campus stories
        </a>
      </div>
    </div>
  );
}
