"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionNav } from "@/components/site/SectionNav";
import { UnionTopBar } from "@/components/site/UnionTopBar";
import { TenThingsDeck } from "@/components/home/TenThingsDeck";
import { HomeSections } from "@/components/home/HomeSections";
import { ProspectusFab } from "@/components/home/ProspectusFab";
import { CursorTag, SelectionHandles } from "@/components/home/redesign/Decor";

const muLogoDarkImg = "/__l5e/assets-v1/06a0b1e4-f51c-47f5-a699-b9acc4792bcb/mu-logo-dark.png";
const campusFilmMp4 = "/__l5e/assets-v1/2e7eb638-b8f8-479d-bb0b-26f34d67eccc/campus-mobile.mp4";
const campusFilmWebm = "/__l5e/assets-v1/9f6f2485-9a32-4451-a244-e9f45c3f12e7/campus.webm";
const heroBuildingImg = "/assets/hero-building-light-Kw_lNmpq.webp";
const prospectusPdfUrl = "/__l5e/assets-v1/7252263f-1f0c-4e41-845e-16e21e1e6dce/mu-prospectus-2026-final.pdf";

const navItems = [
  { label: "About", id: "about", href: "/about-us" },
  { label: "News", id: "news" },
  { label: "Programmes", id: "programs" },
  { label: "Faculty", id: "faculty" },
  { label: "Careers", id: "career" },
  { label: "Ventures", id: "entrepreneurship" },
  { label: "Partners", id: "partnerships" },
  { label: "Campus Radio", id: "pedagogy" },
  { label: "Student Life", id: "student-life" },
];

export function HomePage() {
  // "inline" while the campus film plays in the hero. null when the hero is idle.
  const [heroVideoMode, setHeroVideoMode] = useState<"inline" | null>(null);
  const heroVideoOn = heroVideoMode !== null;
  const [heroVideoError, setHeroVideoError] = useState(false);
  const [prospectusOpen, setProspectusOpen] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroSentinelRef = useRef<HTMLDivElement | null>(null);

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
    <main className="home-dark home-page landing home-v2">
      <div className={`landing-nav ${heroVideoOn ? "landing-nav--hidden" : "landing-nav--visible"}`}>
        <SectionNav
          items={navItems.map((item) => ({ id: item.id, label: item.label, href: item.href }))}
          applyHref="/applications_center"
          darkTheme
          showApply={false}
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
                  <h1 className="home-hero-title landing-hero__title">
                    Learn by <br />
                    <span className="home-hero-title-end landing-hero__title-end">
                      Doing.
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 307 57"
                        fill="none"
                        className="landing-hero__squiggle"
                      >
                        <defs>
                          <linearGradient id="landing-hero-squiggle" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stopColor="#39B6D8" />
                            <stop offset="0.5" stopColor="#F7D344" />
                            <stop offset="1" stopColor="#E38330" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M5 33.4282C9.64256 29.9137 13.9204 26.2238 18.9482 22.9209C28.1897 16.8499 38.2108 10.8453 48.7744 5.72969C54.5929 2.91193 46.0226 7.22621 52.5066 5.13286C54.3636 4.53334 56.2854 4 58.3842 4C61.1578 4 57.0707 7.49692 56.5858 8.07831C45.6135 21.2357 43.8566 25.9835 33.949 39.489C29.2561 45.886 47.8547 41.8623 51.4938 40.7069C63.2504 36.9742 73.8488 31.4911 83.6886 25.9796C87.8385 23.6552 93.5378 19.0172 98.8649 17.7664C101.056 17.252 100.105 21.9524 100.093 22.3545C99.8333 30.9636 96.7412 39.5901 93.7769 47.9572C93.6829 48.2226 91.5566 53.7524 92.8558 52.9135C104.355 45.4887 114.153 36.9654 125.621 29.4915C128.689 27.4917 137.216 20.5917 142.639 20.9101C146.376 21.1294 146.782 28.7557 147.508 30.4544C148.728 33.3106 149.693 37.3169 154.57 38.4978C160.959 40.0449 167.439 37.0022 171.939 34.4195C175.741 32.2374 186.444 23.1916 191.721 27.9621C199.69 35.1657 208.119 35.2656 217.775 28.5852C224.165 24.1647 230.196 19.0894 239.662 17.4265C250.063 15.5995 259.191 19.7171 267.295 23.4307C276.575 27.683 289.81 37.2669 302.692 36.5436"
                          pathLength={1}
                          stroke="url(#landing-hero-squiggle)"
                          strokeWidth={6}
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </h1>
                  <p className="home-hero-subline landing-hero__subline">
                    You will have built a business, run a 5Cr fund and intern with top startups of the country before
                    you graduate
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
                    className="home-hero-play group landing-hero__play rd-sel"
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
                    <SelectionHandles label="Campus film" dim="Watch now" />
                  </Button>
                  {heroVideoError && (
                    <p role="alert" className="landing-hero__film-error">
                      The film couldn’t load. Please try again.
                    </p>
                  )}
                </div>
                <span aria-hidden="true" className="rd-tag rd-tag--solid landing-hero__tag">
                  Masters&apos; Union University / Gurugram
                </span>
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
            <CursorTag label="Builder" tone="yellow" className="landing-hero__cursor landing-hero__cursor--builder" />
            <CursorTag label="Founder" tone="green" className="landing-hero__cursor landing-hero__cursor--founder" />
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
          <TenThingsDeck />
          <HomeSections />
        </div>
      </div>
      {!heroVideoOn && !prospectusOpen && (
        <ProspectusFab
          onOpen={() => {
            // TODO(port): ProspectusFlipbook reader not ported; opens the PDF in a new tab instead.
            window.open(prospectusPdfUrl, "_blank", "noopener");
            setProspectusOpen(false);
          }}
        />
      )}
    </main>
  );
}
