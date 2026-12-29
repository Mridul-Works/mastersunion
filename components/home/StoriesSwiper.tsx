"use client";

// "Stories from inside the Union" on /stories: the heading on the left, the
// story cards in a sideways swiper on the right (swipe on touch, drag with a
// mouse, one card per arrow click, arrow keys when the rail has focus). Layout
// and card design follow the "pitches" section of tetr-mu.vercel.app
// (#pitches); fonts and colours are ours. Content: mastersunion.org #news,
// from data/home/campus-stories.ts.
import { CAMPUS_STORIES, CAMPUS_STORIES_URL } from "@/data/home/campus-stories";
import { useCardStep } from "@/lib/card-step";
import { useRailDrag } from "@/lib/rail-drag";
import { useRail } from "@/lib/use-rail";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  );
}

// `embedded` is for use as a section of a longer page (/v1, /test2): headings one
// level down, and less space above, as no site header sits over it at the start.
// /v1 passes id="news", the id its stories section has always had.
export default function StoriesSwiper({ embedded = false, id = "stories" }: { embedded?: boolean; id?: string }) {
  const Title = embedded ? "h2" : "h1";
  const Headline = embedded ? "h3" : "h2";
  const { railRef, canScrollPrev, canScrollNext } = useRail();
  const step = useCardStep(railRef, "li");
  useRailDrag(railRef, "li");

  return (
    <section id={id} className={`stories-swiper${embedded ? " stories-swiper--embedded" : ""}`} aria-labelledby="stories-swiper-title">
      <div className="stories-swiper__inner">
        <div className="stories-swiper__side">
          <Title id="stories-swiper-title" className="stories-swiper__title">
            Stories from inside the Union.
          </Title>
          <p className="stories-swiper__intro">Notes from campus: our people, experiments, milestones, and the ideas taking shape here.</p>
          <a className="stories-swiper__browse" href={CAMPUS_STORIES_URL}>
            Browse campus stories
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="stories-swiper__main">
          <div ref={railRef} className="stories-swiper__rail" tabIndex={0} role="group" aria-label="Stories, scroll sideways">
            <ol className="stories-swiper__cards">
              {CAMPUS_STORIES.map((story, i) => (
                <li key={story.href} className="stories-swiper__card">
                  <div className="stories-swiper__top">
                    <p className="stories-swiper__date">
                      {story.month} {story.day}
                      <span>{story.year}</span>
                    </p>
                    <span className="stories-swiper__rule" aria-hidden="true" />
                    <div className="stories-swiper__copy">
                      <p className="stories-swiper__tag">{story.tag}</p>
                      <Headline className="stories-swiper__headline">{story.title}</Headline>
                      <p className="stories-swiper__summary">{story.summary}</p>
                    </div>
                  </div>
                  <div className="stories-swiper__photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={story.image} alt="" loading={i === 0 && !embedded ? "eager" : "lazy"} decoding="async" />
                  </div>
                  <a className="stories-swiper__link" href={story.href} aria-label={`Read from campus: ${story.title}`}>
                    Read from campus
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div className="stories-swiper__nav">
            <button type="button" className="stories-swiper__btn" aria-label="Previous story" disabled={!canScrollPrev} onClick={() => step(-1)}>
              <Arrow dir="left" />
            </button>
            <button type="button" className="stories-swiper__btn" aria-label="Next story" disabled={!canScrollNext} onClick={() => step(1)}>
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
