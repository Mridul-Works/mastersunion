"use client";

import { trackCta } from "@/lib/leads";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionNav } from "@/components/site/SectionNav";
import { UnionTopBar } from "@/components/site/UnionTopBar";
import { ProspectusFab } from "@/components/home/ProspectusFab";
import { StoryChapters } from "@/components/home/story/StoryChapters";
import { StagePicker } from "@/components/home/story/StagePicker";
import { HeroCta } from "@/components/home/story/HeroCta";
import { prospectusPdfUrl } from "@/components/home/story/YourTurn";
import { primaryCta, storyChapters } from "@/data/home/story";

const muLogoDarkImg = "/__l5e/assets-v1/06a0b1e4-f51c-47f5-a699-b9acc4792bcb/mu-logo-dark.png";
const campusFilmMp4 = "/__l5e/assets-v1/2e7eb638-b8f8-479d-bb0b-26f34d67eccc/campus-mobile.mp4";
const campusFilmWebm = "/__l5e/assets-v1/9f6f2485-9a32-4451-a244-e9f45c3f12e7/campus.webm";
const heroBuildingImg = "/assets/hero-building-light-Kw_lNmpq.webp";

const navItems: { id: string; label: string; href?: string }[] = [
  { label: "About", id: "about", href: "/about-us" },
  ...storyChapters.map((chapter) => ({ id: chapter.id, label: chapter.navLabel })),
];

export function HomePage() {
  // "inline" while the campus film plays in the hero. null when the hero is idle.
  const [heroVideoMode, setHeroVideoMode] = useState<"inline" | null>(null);
  const heroVideoOn = heroVideoMode !== null;
  const [heroVideoError, setHeroVideoError] = useState(false);
  const [prospectusOpen, setProspectusOpen] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroSentinelRef = useRef<HTMLDivElement | null>(null);
  // The floating prospectus button steps aside while chapter 07 (your-turn) is on screen.
  const [yourTurnInView, setYourTurnInView] = useState(false);

  useEffect(() => {
    const target = document.getElementById("your-turn");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setYourTurnInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sentinel = heroSentinelRef.current;
    if (!sentinel) return;
    const onScroll = () => {
      if (sentinel.getBoundingClientRect().top <= 0) {
        setHeroVideoMode((mode) => {
          if (mode !== "inline") return mode;
          heroVideoRef.current?.pause();
          return null;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main className="home-dark home-page landing">
      <div className={`landing-nav ${heroVideoOn ? "landing-nav--hidden" : "landing-nav--visible"}`}>
        <SectionNav
          items={navItems.map((item) => ({ id: item.id, label: item.label, href: item.href }))}
          applyHref={primaryCta.href}
          applyLabel={primaryCta.label}
          darkTheme
          showApply
          showOnMobile
          siteMenu
        />
      </div>
      <div id="hero-curtain" className="landing__curtain">
        <div className={`landing-nav__top ${heroVideoOn ? "landing-nav__top--hidden" : "landing-nav__top--visible"}`}>
          <div
            className={`union-top-nav-wrap landing-nav__top-inner ${heroVideoOn ? "landing-nav__top-inner--inert" : "landing-nav__top-inner--interactive"}`}
          >
            <UnionTopBar logoUrl={muLogoDarkImg} />
          </div>
        </div>
        <section className={`home-hero landing-hero ${heroVideoOn ? "landing-hero--raised" : ""}`}>
          <img
            decoding="async"
            loading="eager"
            fetchPriority="high"
            src={heroBuildingImg}
            alt=""
            aria-hidden
            className={`landing-hero__image ${heroVideoOn ? "landing-hero__image--hidden" : "landing-hero__image--visible"}`}
          />
          <div className={`landing-hero__gradient ${heroVideoOn ? "landing-hero__gradient--hidden" : "landing-hero__gradient--visible"}`}>
            <div className="hero-gradient landing-hero__gradient-layer" />
            <div className="landing-hero__tint" />
          </div>
          <video
            ref={heroVideoRef}
            playsInline
            preload="none"
            aria-label="Campus film"
            data-native-scroll
            onEnded={() => setHeroVideoMode(null)}
            controls={heroVideoOn}
            controlsList="nofullscreen noremoteplayback"
            disablePictureInPicture
            className={`landing-hero__film ${heroVideoOn ? "landing-hero__film--playing" : "landing-hero__film--idle"}`}
          >
            <source src={campusFilmMp4} type="video/mp4" />
            <source src={campusFilmWebm} type="video/webm" />
          </video>
          <div className={`landing-hero__content ${heroVideoOn ? "landing-hero__content--hidden" : "landing-hero__content--visible"}`}>
            <div className="home-hero-layout landing-hero__layout">
              <div className="home-hero-top-slot landing-hero__top-slot">
                <Link href="/" aria-label="Masters’ Union University home" className="home-hero-brand landing-hero__brand">
                  <img
                    src={muLogoDarkImg}
                    alt="Masters’ Union University"
                    width={148}
                    height={48}
                    decoding="async"
                  />
                </Link>
              </div>
              <div className="home-hero-row landing-hero__row">
                <div className="home-hero-copy landing-hero__copy">
                  <h1
                    className="home-hero-title landing-hero__title"
                    style={{ fontFamily: `'Fraunces', serif` }}
                  >
                    Learn by <br />
                    <span className="home-hero-title-end landing-hero__title-end">Doing.</span>
                  </h1>
                  <p className="home-hero-subline landing-hero__subline">
                    You will have built a business, run a ₹5 Cr fund and interned with top startups before you graduate.
                  </p>
                  <p className="landing-hero__open-loop">
                    And if your startup fails? Keep scrolling.
                    <ArrowDown className="landing-hero__open-loop-arrow" aria-hidden />
                  </p>
                  <Button
                    variant="ghost"
                    type="button"
                    onClick={() => {
                      const video = heroVideoRef.current;
                      if (!video) return;
                      setHeroVideoError(false);
                      setHeroVideoMode("inline");
                      video.play().catch(() => {
                        video.load();
                        video.play().catch(() => {
                          setHeroVideoMode(null);
                          setHeroVideoError(true);
                        });
                      });
                    }}
                    aria-label="Play campus film"
                    className="home-hero-play group landing-hero__play"
                  >
                    <div className="landing-hero__play-disc">
                      <div className="landing-hero__play-ring" />
                      <div className="landing-hero__play-halo" />
                      <div className="mu-spin-slow landing-hero__play-spinner">
                        <svg
                          viewBox="0 0 100 100"
                          className="landing-hero__play-svg"
                        >
                          <path id="muCirclePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                          <text className="landing-hero__play-caption">
                            <textPath
                              xlinkHref="#muCirclePath"
                              style={{ fontFamily: `'Montserrat', sans-serif` }}
                            >
                              Masters&apos; Union Film • Campus Experience •
                            </textPath>
                          </text>
                        </svg>
                      </div>
                      <div className="landing-hero__play-button">
                        <div className="mu-gradient-shimmer landing-hero__play-shimmer" />
                        <div className="landing-hero__play-core">
                          <div className="landing-hero__play-tint" />
                          <svg
                            className="landing-hero__play-icon"
                            viewBox="0 0 24 24"
                            style={{ transform: `translateX(2px)` }}
                          >
                            <path d="M5 3l14 9-14 9V3z" />
                          </svg>
                        </div>
                      </div>
                      <div className="landing-hero__play-glow" />
                    </div>
                    <div className="landing-hero__play-label">
                      <span
                        className="landing-hero__play-kicker"
                        style={{ fontFamily: `'Montserrat', sans-serif` }}
                      >
                        Watch Now
                      </span>
                      <span
                        className="landing-hero__play-title"
                        style={{ fontFamily: `'Fraunces', serif` }}
                      >
                        Campus Film
                      </span>
                    </div>
                  </Button>
                  {heroVideoError && (
                    <p role="alert" className="landing-hero__film-error">
                      The film couldn’t load. Please try again.
                    </p>
                  )}
                  <StagePicker />
                  <HeroCta />
                </div>
              </div>
              <div className="home-hero-footer landing-hero__footer">
                <div className="landing-hero__scroll-cue">
                  <span
                    className="landing-hero__scroll-label"
                    style={{ fontFamily: `Inter, sans-serif` }}
                  >
                    Scroll
                  </span>
                  <div className="landing-hero__scroll-track">
                    <div className="mu-scroll-line landing-hero__scroll-line" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {heroVideoOn && (
            <div className="landing-hero__close-anchor">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => {
                  heroVideoRef.current?.pause();
                  setHeroVideoMode(null);
                }}
                aria-label="Close campus film"
                className="landing-hero__close-button"
              >
                <X className="landing-hero__close-icon" />
              </Button>
            </div>
          )}
        </section>
        <div ref={heroSentinelRef} className="landing__sheet">
          <StoryChapters />
        </div>
      </div>
      {!heroVideoOn && !prospectusOpen && (
        <ProspectusFab
          suppressed={yourTurnInView}
          onOpen={() => {
            // TODO(port): ProspectusFlipbook reader not ported; opens the PDF in a new tab instead.
            trackCta("prospectus-fab");
            window.open(prospectusPdfUrl, "_blank", "noopener");
            setProspectusOpen(false);
          }}
        />
      )}
    </main>
  );
}
