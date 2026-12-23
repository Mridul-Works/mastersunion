"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowChip } from "@/components/home/redesign/Decor";
import { useRail } from "@/lib/use-rail";
import { campusStories } from "@/data/campus-stories";
import { ProgrammeFinder } from "@/components/home/ProgrammeFinder";
import { HomeShowcase } from "@/components/home/HomeShowcase";
import { CampusRadio } from "@/components/home/CampusRadio";
import { StudentLife } from "@/components/home/StudentLife";
import { SiteFooter } from "@/components/site/SiteFooter";

export function HomeSections() {
  const { railRef, canScrollPrev, canScrollNext, scrollBy } = useRail({ distance: 0.82, maxDistance: 660 });

  return (
    <div className="landing__sections" style={{ fontFamily: `'Inter', system-ui, sans-serif` }}>
      <section id="news" className="home-section-rule campus-stories">
        <div className="campus-stories__inner">
          <div className="campus-stories__header">
            <div>
              <p className="campus-stories__eyebrow">
                The Dispatch · Campus journal
              </p>
              <h2
                className="campus-stories__title"
                style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
              >
                Stories from
                <br />
                <span className="campus-stories__title-accent" style={{ fontFamily: `'Fraunces', Georgia, serif` }}>
                  inside the Union.
                </span>
              </h2>
            </div>
            <div className="campus-stories__aside">
              <p className="campus-stories__intro">
                Notes from campus: our people, experiments, milestones, and the ideas taking shape here.
              </p>
              {campusStories.length > 1 ? (
                <div className="campus-stories__nav">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Previous campus stories"
                    disabled={!canScrollPrev}
                    onClick={() => scrollBy(-1)}
                    className="campus-stories__nav-button rd-btn rd-btn--icon"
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
                    className="campus-stories__nav-button rd-btn rd-btn--icon"
                  >
                    <ChevronRight className="campus-stories__nav-icon" />
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="campus-stories__rail-wrap">
            <div
              ref={railRef}
              className="campus-stories__rail"
            >
              {campusStories.map((story) => (
                <article
                  key={story.title}
                  className="group pastel-fill campus-stories__card"
                >
                  <div className="campus-stories__card-meta">
                    <span className="campus-stories__tag">
                      {story.tag}
                    </span>
                    <span className="campus-stories__date">
                      {story.month} {story.day} · {story.year}
                    </span>
                  </div>
                  <div className="campus-stories__media">
                    <img
                      src={story.image}
                      alt={story.title}
                      loading="lazy"
                      className="campus-stories__image"
                    />
                  </div>
                  <h3
                    className="campus-stories__card-title"
                    style={{ fontFamily: `'Inter', system-ui, sans-serif` }}
                  >
                    {story.title}
                  </h3>
                  <p className="campus-stories__card-summary">{story.summary}</p>
                  <Link
                    href={story.path}
                    className="campus-stories__card-link rd-btn rd-btn--ghost rd-btn--sm"
                  >
                    <span className="rd-btn__label">Read from campus</span>
                    <ArrowChip direction="up-right" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
          <div className="campus-stories__footer">
            <Link
              href="/news-and-media"
              className="campus-stories__browse-link rd-btn"
            >
              <span className="rd-btn__label">Browse campus stories</span>
              <ArrowChip />
            </Link>
          </div>
        </div>
      </section>
      <ProgrammeFinder />
      <HomeShowcase />
      <PedagogySection />
      <StudentLife />
      <SiteFooter />
    </div>
  );
}

function PedagogySection() {
  return (
    <section id="pedagogy" className="home-section-rule landing__pedagogy">
      <CampusRadio />
    </section>
  );
}
