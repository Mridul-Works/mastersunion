"use client";

import { WidgetFrame } from "@/components/site/shared";
import { leadWidgets, primaryCtaLabel, trackCta, whatsappLink } from "@/lib/leads";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { ChapterShell, withAccent } from "@/components/home/story/ChapterShell";
import { Fact } from "@/components/home/story/Fact";
import { StoryButton, StoryLink } from "@/components/home/story/StoryButton";
import { CareerFilmSection, EntrepreneurshipFilmSection, SharkTankSection, VenturesBoard } from "@/components/home/HomeShowcase";
import { PlacementStatsSection, logoGroupsTech, type LogoGroup } from "@/components/home/showcase/core";
import { LogoWall, TestimonialFilmStrip } from "@/components/home/showcase/tiles";
import { getFact } from "@/data/home/facts";
import { primaryCta } from "@/data/home/story";
import { getStageOption, usePersona, type StoryPath } from "@/lib/persona";
import { loadGsap, motionTokens, useScrollScene } from "@/lib/motion";

/* Recruiter logos that HomeShowcase composes for the career section (kept in step with it). */
const pwcLogo = "/__l5e/assets-v1/cc1ab4d3-ddfe-4434-8043-6647a0d03269/PWC.png";
const servicenowLogo = "/__l5e/assets-v1/aa06a274-783c-4d47-a7b2-946c1c508b90/Servicenow.png";
const physicsWallahLogo = "/__l5e/assets-v1/5b7cdd1c-11ff-413c-920c-b35fcf521bee/PhysicsWallah.png";
const ipvLogo = "/__l5e/assets-v1/18e0cda1-e41c-4964-af92-6d36db8655a8/IPV.png";

const recruiterGroups: LogoGroup[] = [
  {
    label: "Recruiters",
    logos: [...logoGroupsTech.flatMap((group) => group.logos.slice(0, 4)), pwcLogo, servicenowLogo, physicsWallahLogo, ipvLogo],
  },
];

const pathTabs: { id: StoryPath; label: string; hint: string }[] = [
  { id: "build", label: "Build a company", hint: "Demo Day, funding, real revenue" },
  { id: "hired", label: "Get hired", hint: "Placements, recruiters, pay" },
];

type LenisWindow = Window & {
  __lenis?: { scrollTo: (target: Element, options?: { offset?: number }) => void };
};

/** Brings the chapter top back into view when the reader has scrolled into a path. */
function scrollToChapter(chapter: Element) {
  const lenis = (window as LenisWindow).__lenis;
  if (lenis) lenis.scrollTo(chapter, { offset: -80 });
  else chapter.scrollIntoView({ behavior: "smooth" });
}

function FellowshipCard({ onOtherPath, path }: { onOtherPath: () => void; path: StoryPath }) {
  const { stage } = usePersona();
  return (
    <div className="path-fork__fellowship">
      <div className="path-fork__fellowship-grid">
        <div className="path-fork__fellowship-copy">
          <p className="story-tag">And if it fails?</p>
          <h3 className="path-fork__headline">
            {withAccent("If your startup fails, we pay your rent while you figure it out.", "we pay your rent")}
          </h3>
          <p className="path-fork__body">
            {`The Founder's Fellowship pays ${getFact("fellowship.stipend").display} a month for a full year after graduation to keep building. If it doesn't work out, you sit for placements with the next batch.`}
          </p>
          <div className="path-fork__actions">
            <StoryLink href={primaryCta.href} cta={`fellowship-primary-${path}`}>
              {primaryCtaLabel(stage)}
            </StoryLink>
            <StoryButton variant="outline" onClick={onOtherPath} cta={`fellowship-other-path-${path}`}>
              See the other path
            </StoryButton>
          </div>
          <a
            href={whatsappLink(path === "hired" ? "hired" : "build", stage)}
            target="_blank"
            rel="noreferrer"
            className="story-cta__whatsapp path-fork__whatsapp"
            onClick={() => trackCta(`fellowship-whatsapp-${path}`)}
          >
            {path === "hired"
              ? "Ask admissions about placements on WhatsApp"
              : "Ask admissions about building a startup here on WhatsApp"}
          </a>
        </div>
        <Fact k="fellowship.stipend" size="lg" />
      </div>
    </div>
  );
}

/**
 * Chapter 05, "Where it leads": two paths in one ARIA tab set. The persona sets the default
 * until the reader picks a tab themselves. Both panels stay in the DOM; the inactive one is `hidden`.
 */
export function PathFork() {
  const { stage } = usePersona();
  const [chosen, setChosen] = useState<StoryPath | null>(null);
  const active: StoryPath = chosen ?? getStageOption(stage)?.path ?? "build";

  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<StoryPath, HTMLButtonElement | null>>({ build: null, hired: null });

  useScrollScene(
    rootRef,
    ({ gsap, ScrollTrigger, scope, reduced }) => {
      // The visible panel changed (tab click, persona pick or hydration), so every trigger
      // from here down needs re-measuring, including facts that were measured while hidden.
      requestAnimationFrame(() => ScrollTrigger.refresh());
      const panel = scope.querySelector<HTMLElement>(`[data-path-panel="${active}"]`);
      const line = lineRef.current;
      if (!panel) return;
      if (reduced) {
        if (line) gsap.set(line, { scaleX: 1 });
        return;
      }
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top 60%", end: "bottom 80%", scrub: true },
          },
        );
      }
      const items = Array.from(panel.querySelectorAll<HTMLElement>("[data-reveal]"));
      if (items.length === 0) return;
      gsap.set(items, { autoAlpha: 0, y: 32 });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: motionTokens.revealDuration,
            ease: motionTokens.revealEase,
            stagger: motionTokens.stagger,
            clearProps: "transform",
            overwrite: true,
          }),
      });
    },
    [active],
  );

  const choose = (next: StoryPath) => {
    trackCta("path-tab", { path: next });
    setChosen(next);
    const chapter = rootRef.current?.closest("section");
    if (chapter && chapter.getBoundingClientRect().top < 0) scrollToChapter(chapter);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = pathTabs.findIndex((tab) => tab.id === active);
    const last = pathTabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    const target = pathTabs[next].id;
    choose(target);
    tabRefs.current[target]?.focus({ preventScroll: true });
  };

  const otherPath: StoryPath = active === "build" ? "hired" : "build";

  return (
    <ChapterShell id="paths" title={withAccent("Two ways out. Both work.", "Both work.")} lede="Some students leave with a company. Some leave with an offer. Pick the one that sounds like you, then look at the other.">
      <div ref={rootRef} className="path-fork">
        <div role="tablist" aria-label="Choose a path" className="path-fork__tabs" onKeyDown={onTabKeyDown}>
          {pathTabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`path-fork-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`path-fork-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={selected ? "path-fork__tab path-fork__tab--active" : "path-fork__tab"}
                onClick={() => choose(tab.id)}
              >
                <span className="path-fork__tab-dot" aria-hidden />
                <span className="path-fork__tab-text">
                  <span className="path-fork__tab-label">{tab.label}</span>
                  <span className="path-fork__tab-hint">{tab.hint}</span>
                </span>
              </button>
            );
          })}
          <span className="path-fork__progress" aria-hidden>
            <span ref={lineRef} className="path-fork__progress-fill" />
          </span>
        </div>

        <div
          role="tabpanel"
          id="path-fork-panel-build"
          aria-labelledby="path-fork-tab-build"
          data-path-panel="build"
          hidden={active !== "build"}
          className="path-fork__panel"
        >
          <div className="path-fork__block" data-reveal>
            <p className="path-fork__kicker">Demo Day</p>
            <h3 className="path-fork__headline">
              {withAccent(
                `${getFact("ventures.demoDayVcs").display} VCs fly in to hear students pitch.`,
                "hear students pitch.",
              )}
            </h3>
            <p className="path-fork__body">
              Sequoia, Nexus, Antler and InfoEdge come to campus. Demo Day compresses months of investor access into one afternoon.
            </p>
            <div className="story-facts">
              <Fact k="ventures.demoDayVcs" countUp />
              <Fact k="ventures.grants" countUp />
              <Fact k="ventures.jobs" countUp />
            </div>
          </div>

          <div className="path-fork__block" data-reveal>
            <h3 className="path-fork__subhead">What they built</h3>
            <div className="story-facts">
              <Fact k="ventures.value" countUp showSource />
              <Fact k="ventures.revenue" countUp />
              <Fact k="ventures.sharkTank" countUp />
            </div>
          </div>

          <VenturesBoard />
          <SharkTankSection />
          <EntrepreneurshipFilmSection />

          <div className="path-fork__links" data-reveal>
            <StoryLink external href="https://ventures.mastersunion.org/" variant="outline" cta="build-mu-ventures">
              MU Ventures
            </StoryLink>
            <StoryLink
              external
              href="https://files.mastersunion.link/Report/Entrepreneurship_Report.pdf"
              variant="link"
              cta="build-entrepreneurship-report"
            >
              Download entrepreneurship report
            </StoryLink>
          </div>

          <FellowshipCard onOtherPath={() => choose(otherPath)} path={active} />
        </div>

        <div
          role="tabpanel"
          id="path-fork-panel-hired"
          aria-labelledby="path-fork-tab-hired"
          data-path-panel="hired"
          hidden={active !== "hired"}
          className="path-fork__panel"
        >
          <PlacementStatsSection />
          {/* The full placement report is lead-gated (LeadMatrix widget), as on mastersunion.org. */}
          <div className="path-fork__report" data-reveal>
            <p className="path-fork__report-copy">Every company, role and package from the Class of 2026.</p>
            <WidgetFrame
              widgetId={leadWidgets.placementReport}
              title="Download placement report"
              dark
              onOpen={() => trackCta("hired-placement-report")}
            >
              Download placement report
            </WidgetFrame>
          </div>
          <CareerFilmSection />
          <TestimonialFilmStrip />
          <div className="recruiter-wall__spacer" data-reveal>
            <LogoWall groups={recruiterGroups} size="sm" />
          </div>

          <div className="path-fork__salary" data-reveal>
            <h3 className="path-fork__headline">
              {withAccent("Salaries keep growing after you leave.", "keep growing")}
            </h3>
            <div className="path-fork__salary-row">
              <Fact k="careers.batch2021Start" countUp showSource />
              <span className="path-fork__salary-arrow" aria-hidden>
                <ArrowRight />
              </span>
              <Fact k="careers.batch2021Now" countUp showSource />
              <Fact k="careers.growth" />
            </div>
          </div>

          <FellowshipCard onOtherPath={() => choose(otherPath)} path={active} />
        </div>
      </div>
    </ChapterShell>
  );
}
