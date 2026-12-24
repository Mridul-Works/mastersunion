"use client";

import { ChapterCta } from "@/components/home/story/ChapterCta";
import { useRef } from "react";
import { ChapterShell, withAccent } from "@/components/home/story/ChapterShell";
import { Fact } from "@/components/home/story/Fact";
import { StoryLink } from "@/components/home/story/StoryButton";
import { LogoWall } from "@/components/home/showcase/tiles";
import { logoGroupsAcademic } from "@/data/home/showcase-core";
import { DispatchRail } from "@/components/home/story/DispatchRail";
import { motionTokens, useScrollScene } from "@/lib/motion";

/* Chapter 06: beyond campus. Facts come from data/home/facts.ts only. */

const immersionImage = "/__l5e/assets-v1/af9d6106-19e6-4b7f-bc00-4b9e702db2e1/immersion-slide.webp";

export function BeyondCampus() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useScrollScene(scopeRef, ({ gsap, ScrollTrigger, scope, reduced }) => {
    if (reduced) return;
    const figure = scope.querySelector<HTMLElement>(".beyond__figure");
    const route = scope.querySelector<SVGPathElement>(".beyond__route-path");
    const blocks = Array.from(scope.querySelectorAll<HTMLElement>(".beyond__block"));

    if (figure && route) {
      gsap.fromTo(
        route,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: figure, start: "top 80%", end: "bottom 40%", scrub: true } },
      );
    }

    if (blocks.length) {
      gsap.set(blocks, { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch(blocks, {
        start: "top 85%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: motionTokens.revealDuration,
            ease: motionTokens.revealEase,
            stagger: motionTokens.stagger,
            overwrite: true,
          }),
      });
    }
  });

  return (
    <ChapterShell
      className="beyond"
      id="beyond"
      title={withAccent("The world is the classroom.", "classroom.")}
      lede="Terms on the road across India and abroad, and partners who open their boardrooms, factories and trading floors."
      aside={
        <StoryLink href="/immersions" variant="outline" cta="beyond-immersions">
          Immersion programmes
        </StoryLink>
      }
    >
      <div ref={scopeRef} className="beyond__stack">
        <div className="beyond__block beyond__immersion">
          <figure className="beyond__figure">
            <img src={immersionImage} alt="Students on the Bharat Immersion" loading="lazy" className="beyond__image" />
            <svg className="beyond__route" viewBox="0 0 600 500" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="beyond-route-gradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#39b6d8" />
                  <stop offset="0.5" stopColor="#f7d344" />
                  <stop offset="1" stopColor="#e38330" />
                </linearGradient>
              </defs>
              <path
                className="beyond__route-path"
                pathLength={1}
                d="M40 470 C140 380 60 300 170 250 S330 150 300 90 S420 40 560 60"
                fill="none"
                stroke="url(#beyond-route-gradient)"
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray={1}
              />
            </svg>
          </figure>

          <div className="beyond__copy">
            <h3 className="beyond__subhead">{withAccent("A term travelling 7,000 km across India.", "across India.")}</h3>
            <p className="beyond__body">
              The Bharat Immersion covers 8 hubs and 20+ cities, from Chandni Chowk to Darjeeling&apos;s tea estates, with
              academic credit. Abroad, credit-bearing terms at Imperial, SMU and CUHK come with certificates from the host
              institution.
            </p>
            <div className="story-facts beyond__facts">
              <Fact k="immersion.bharatKm" countUp />
              <Fact k="immersion.cities" countUp />
              <Fact k="immersion.cxo" countUp />
            </div>
          </div>
        </div>

        <div className="beyond__block beyond__partners">
          <h3 className="beyond__subhead">Partners</h3>
          <LogoWall groups={logoGroupsAcademic} withFilter size="sm" even />
        </div>

        <div className="beyond__block beyond__news">
          <h3 className="beyond__subhead">{withAccent("The world noticed.", "noticed.")}</h3>
          <DispatchRail />
        </div>
      </div>
      <ChapterCta
        context="immersion"
        line={withAccent("Every one of these programmes starts with one application.", "one application.")}
        secondary={{ label: "Immersion programmes", href: "/immersions", cta: "beyond-immersions-cta" }}
      />
    </ChapterShell>
  );
}
