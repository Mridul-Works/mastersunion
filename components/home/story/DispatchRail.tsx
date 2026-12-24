"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRail } from "@/lib/use-rail";
import { campusStories } from "@/data/campus-stories";

/*
 * The campus stories rail ("In the news"), without the section wrapper or big header.
 * Keeps the campus-stories__* classes from HomeSections so the cards look the same.
 */
export function DispatchRail() {
  const { railRef, canScrollPrev, canScrollNext, scrollBy } = useRail({ distance: 0.82, maxDistance: 660 });

  return (
    <div className="beyond__dispatch">
      {campusStories.length > 1 ? (
        <div className="beyond__rail-controls">
          <div className="campus-stories__nav">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous campus stories"
              disabled={!canScrollPrev}
              onClick={() => scrollBy(-1)}
              className="campus-stories__nav-button"
            >
              <ChevronLeft className="campus-stories__nav-icon" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next campus stories"
              disabled={!canScrollNext}
              onClick={() => scrollBy(1)}
              className="campus-stories__nav-button"
            >
              <ChevronRight className="campus-stories__nav-icon" />
            </Button>
          </div>
        </div>
      ) : null}
      <div className="campus-stories__rail-wrap">
        <div ref={railRef} className="campus-stories__rail">
          {campusStories.map((story) => (
            <article key={story.title} className="group pastel-fill campus-stories__card">
              <div className="campus-stories__card-meta">
                <span className="campus-stories__tag">{story.tag}</span>
                <span className="campus-stories__date">
                  {story.month} {story.day} · {story.year}
                </span>
                <span className="campus-stories__date">{story.readTime}</span>
              </div>
              <div className="campus-stories__media">
                <img src={story.image} alt={story.title} loading="lazy" className="campus-stories__image" />
              </div>
              <h3 className="campus-stories__card-title" style={{ fontFamily: `'Inter', system-ui, sans-serif` }}>
                {story.title}
              </h3>
              <p className="campus-stories__card-summary">{story.summary}</p>
              <Link href={story.path} className="campus-stories__card-link">
                Read from campus
                <ArrowUpRight className="campus-stories__card-arrow" />
              </Link>
            </article>
          ))}
        </div>
      </div>
      <div className="campus-stories__footer">
        <Link href="/news-and-media" className="campus-stories__browse-link">
          Browse campus stories
        </Link>
      </div>
    </div>
  );
}
