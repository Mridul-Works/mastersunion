"use client";

import { ChapterCta } from "@/components/home/story/ChapterCta";
import { useRef } from "react";
import { getFact, type FactKey } from "@/data/home/facts";
import { ChapterShell, withAccent } from "@/components/home/story/ChapterShell";
import { Fact } from "@/components/home/story/Fact";
import { StoryLink } from "@/components/home/story/StoryButton";
import { FacultyGrid } from "@/components/home/showcase/tiles";
import { ScholarVideoRail } from "@/components/home/showcase/core";
import { CampusRadio } from "@/components/home/CampusRadio";
import { useScrollScene } from "@/lib/motion";

/* Chapter 04: who teaches. Facts come from data/home/facts.ts only. */

const mix: { key: FactKey; tone: "blue" | "yellow" | "orange" }[] = [
  { key: "faculty.practitionerShare", tone: "blue" },
  { key: "faculty.fullTimeShare", tone: "yellow" },
  { key: "faculty.visitingShare", tone: "orange" },
];

/** Reads the percentage out of a fact's display text, e.g. "40%" -> 40. */
function sharePercent(key: FactKey) {
  const match = getFact(key).display.match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

export function WhoTeaches() {
  const mixRef = useRef<HTMLDivElement>(null);

  useScrollScene(mixRef, ({ gsap, scope, reduced }) => {
    if (reduced) return;
    const fills = scope.querySelectorAll<HTMLElement>(".who-teaches__mix-fill");
    gsap
      .timeline({ scrollTrigger: { trigger: scope, start: "top 80%", end: "top 40%", scrub: true } })
      .fromTo(fills, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.34, stagger: 0.33 });
  });

  return (
    <ChapterShell
      id="faculty"
      title={withAccent("Taught by people who actually did it.", "actually did it.")}
      lede="Practitioners run full courses, not guest lectures. The rest are full-time PhDs and visiting professors from universities abroad."
      aside={
        <StoryLink href="/faculty" variant="outline" cta="faculty-meet">
          Meet the faculty
        </StoryLink>
      }
    >
      <div className="story-facts who-teaches__facts">
        <Fact k="faculty.count" countUp />
        <Fact k="faculty.phds" countUp />
      </div>

      <div ref={mixRef} className="who-teaches__mix">
        <p className="who-teaches__mix-caption">Share of teaching</p>
        <div className="who-teaches__mix-bar" aria-hidden="true">
          {mix.map(({ key, tone }) => (
            <div
              key={key}
              className={`who-teaches__mix-seg who-teaches__mix-seg--${tone}`}
              style={{ flex: `${sharePercent(key)} 0 0` }}
            >
              <span className="who-teaches__mix-fill" />
            </div>
          ))}
        </div>
        <div className="who-teaches__mix-legend">
          {mix.map(({ key, tone }) => (
            <div key={key} className={`who-teaches__mix-item who-teaches__mix-item--${tone}`}>
              <Fact k={key} size="sm" />
            </div>
          ))}
        </div>
      </div>

      <div className="who-teaches__faculty">
        <FacultyGrid dark />
      </div>

      <div className="who-teaches__hear">
        <h3 className="who-teaches__subhead">{withAccent("Hear them", "them")}</h3>
        <div className="who-teaches__radio">
          <CampusRadio />
        </div>
        <div className="who-teaches__rail">
          <ScholarVideoRail bg="scholar-rail--white" />
        </div>
      </div>
      <ChapterCta
        context="faculty"
        line={withAccent("Sit in on a live session with admissions and faculty, free.", "free.")}
        secondary={{ label: "See live sessions", href: "#live-sessions", cta: "faculty-live-sessions" }}
      />
    </ChapterShell>
  );
}
