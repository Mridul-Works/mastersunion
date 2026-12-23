"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SelectionHandles } from "@/components/home/redesign/Decor";
import { tenThingsChapters, type TenThingsChapter } from "@/data/home/ten-things";

const tenThingsCoverImg = "/__l5e/assets-v1/7d748fcf-9c01-49bb-b6a4-745ba0259e7f/ten-things-cover.jpg";

const easeCurve: [number, number, number, number] = [0.7, 0, 0.2, 1];
const pageDuration = 0.95;
const navLockMs = 900;

type Direction = 1 | -1;

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M19 12H5M5 12L12 19M5 12L12 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TenThingsDeck() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const isLockedRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = section?.querySelector<HTMLElement>("[data-chapter-copy]");
    if (!section || !copy) return;
    const setCopyHeight = () =>
      section.style.setProperty("--chapter-copy-height", `${copy.offsetHeight + 112}px`);
    const observer = new ResizeObserver(setCopyHeight);
    observer.observe(copy);
    setCopyHeight();
    return () => observer.disconnect();
  }, [index]);

  const goTo = useCallback(
    (target: number, dir: Direction) => {
      if (isLockedRef.current) return;
      const next = Math.max(0, Math.min(tenThingsChapters.length - 1, target));
      if (next === index) return;
      isLockedRef.current = true;
      window.setTimeout(() => {
        isLockedRef.current = false;
      }, navLockMs);
      setDirection(dir);
      setIndex(next);
    },
    [index],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let isVisible = false;
    const observer = new IntersectionObserver(
      ([entry]) => (isVisible = entry.isIntersecting && entry.intersectionRatio > 0.4),
      { threshold: [0, 0.4, 1] },
    );
    observer.observe(section);
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isVisible) return;
      if (event.key === "ArrowRight") goTo(index + 1, 1);
      else if (event.key === "ArrowLeft") goTo(index - 1, -1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [index, goTo]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let startX = 0;
    let startY = 0;
    let isTracking = false;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest("a,button,input,select")) return;
      isTracking = true;
      startX = event.clientX;
      startY = event.clientY;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!isTracking) return;
      isTracking = false;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) <= Math.abs(dy)) return;
      if (dx < 0) goTo(index + 1, 1);
      else goTo(index - 1, -1);
    };
    const onPointerCancel = () => {
      isTracking = false;
    };
    section.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    return () => {
      section.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
    };
  }, [index, goTo]);

  const chapter = tenThingsChapters[index];

  return (
    <section
      ref={sectionRef}
      className="home-chapter-deck chapter-deck"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <div className="chapter-deck__counter">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="chapter-deck__counter-current"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
        <span className="chapter-deck__counter-separator">/</span>
        <span className="chapter-deck__counter-total">{String(tenThingsChapters.length).padStart(2, "0")}</span>
      </div>

      <AnimatePresence mode="popLayout" custom={direction}>
        {index === 0 ? (
          <IntroSlide
            key="intro"
            chapter={chapter}
            direction={direction}
            index={index}
            onStart={() => goTo(1, 1)}
          />
        ) : (
          <ChapterSlide key={chapter.n} chapter={chapter} direction={direction} index={index} />
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => goTo(index - 1, -1)}
        disabled={index === 0}
        aria-label="Previous chapter"
        className="ten-things-nav chapter-deck__nav chapter-deck__nav--prev"
      >
        <ArrowLeftIcon />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1, 1)}
        disabled={index === tenThingsChapters.length - 1}
        aria-label="Next chapter"
        className="ten-things-nav chapter-deck__nav chapter-deck__nav--next"
      >
        <ArrowRightIcon />
      </button>

      <div className="chapter-deck__swipe-hint" aria-hidden="true">
        <span className="ten-things-swipe-track">
          <span className="ten-things-swipe-dot" />
        </span>
        <span className="chapter-deck__swipe-label">Swipe</span>
      </div>

      <div className="chapter-deck__dots">
        <div className="chapter-deck__dots-row">
          {tenThingsChapters.map((item, i) => (
            <Button
              key={`${item.n}-${i}`}
              type="button"
              variant="ghost"
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Go to chapter ${i + 1}`}
              aria-current={i === index ? "step" : undefined}
              className="chapter-deck__dot"
            >
              <span
                className={`chapter-deck__dot-bar ${i === index ? "chapter-deck__dot-bar--active" : "chapter-deck__dot-bar--inactive"}`}
              />
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

type IntroSlideProps = {
  chapter: TenThingsChapter;
  direction: Direction;
  index: number;
  onStart: () => void;
};

function IntroSlide({ chapter, direction, index, onStart }: IntroSlideProps) {
  return (
    <motion.div
      className="chapter-slide"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        custom={direction}
        initial={{ clipPath: direction === 1 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0 0 0)" }}
        exit={{
          clipPath: direction === 1 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
          transition: { duration: pageDuration * 0.85, ease: easeCurve },
        }}
        transition={{ duration: pageDuration, ease: easeCurve }}
        className="chapter-slide__clip"
      >
        <motion.img
          src={tenThingsCoverImg}
          alt="Students collaborating at Masters' Union"
          loading="eager"
          decoding="async"
          className="chapter-slide__cover"
          initial={{ scale: 1.12, x: direction * 36 }}
          animate={{ scale: 1, x: 0 }}
          exit={{ scale: 1.04, x: -direction * 36 }}
          transition={{ duration: pageDuration * 1.2, ease: easeCurve }}
        />
        <div className="chapter-slide__tint" />
        <div
          className="chapter-slide__gradient-horizontal"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,10,10,0.04) 0%, rgba(10,10,10,0.18) 45%, rgba(10,10,10,0.88) 100%)",
          }}
        />
        <div
          className="chapter-slide__gradient-vertical"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0) 30%, rgba(10,10,10,0) 55%, rgba(10,10,10,0.92) 100%)",
          }}
        />
        <div
          className="chapter-slide__gradient-mobile"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.05) 25%, rgba(10,10,10,0.15) 42%, rgba(10,10,10,0.6) 62%, rgba(10,10,10,0.88) 80%, rgba(10,10,10,0.97) 100%)",
          }}
        />
        <div className="chapter-slide__watermark-frame">
          <span
            aria-hidden
            className="chapter-slide__watermark"
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: "clamp(160px, 26vw, 360px)",
              WebkitTextStroke: "2px rgba(241,239,231,0.35)",
              mixBlendMode: "overlay",
            }}
          >
            {chapter.n}
          </span>
        </div>
      </motion.div>

      <div className="chapter-slide__layout">
        <div className="chapter-slide__spacer" />
        <div className="chapter-slide__panel">
          <div aria-hidden className="chapter-slide__panel-spacer" />
          <div data-chapter-copy className="chapter-slide__copy">
            <Reveal delay={0.28}>
              <h3
                className="chapter-slide__headline"
                style={{
                  fontSize: "clamp(30px, 4.2vw, 58px)",
                  lineHeight: 1.04,
                  letterSpacing: "-0.01em",
                }}
              >
                {chapter.headline}
              </h3>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="chapter-slide__intro-body">{chapter.body}</p>
            </Reveal>
            <Reveal delay={0.5}>
              <div className="chapter-slide__rule" />
              <div className="chapter-slide__stat-row">
                <div className="chapter-slide__stat-value">{chapter.stat}</div>
                <div className="chapter-slide__stat-label">{chapter.label}</div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.6}>
            <button type="button" onClick={onStart} className="group chapter-slide__cta">
              <span className="chapter-slide__cta-label">
                {chapter.cta}
                <span className="chapter-slide__cta-underline" />
              </span>
              <span className="chapter-slide__cta-arrow">
                <ArrowRightIcon className="chapter-slide__cta-icon" />
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </motion.div>
  );
}

type ChapterSlideProps = {
  chapter: TenThingsChapter;
  direction: Direction;
  index: number;
};

function ChapterSlide({ chapter, direction, index }: ChapterSlideProps) {
  return (
    <motion.div
      className="chapter-slide chapter-slide--chapter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="chapter-slide__media rd-sel">
        <motion.div
          custom={direction}
          initial={{ clipPath: direction === 1 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          exit={{
            clipPath: direction === 1 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
            transition: { duration: pageDuration * 0.85, ease: easeCurve },
          }}
          transition={{ duration: pageDuration, ease: easeCurve }}
          className="chapter-slide__clip"
        >
          <motion.div
            className="ten-things-photo chapter-slide__photo"
            initial={{ scale: 1.12, x: direction * 36 }}
            animate={{ scale: 1, x: 0 }}
            exit={{ scale: 1.04, x: -direction * 36 }}
            transition={{ duration: pageDuration * 1.2, ease: easeCurve }}
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0 2px, transparent 2px 12px)",
            }}
          >
            {chapter.tag === "Food Lab" && chapter.images && chapter.images.length >= 1 ? (
              <FoodLabImage chapter={chapter} />
            ) : chapter.images && chapter.images.length > 0 ? (
              <div className="chapter-slide__gallery">
                {chapter.images.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${chapter.tag}, Masters' Union`}
                    loading="lazy"
                    decoding="async"
                    className={`chapter-slide__image ${chapter.tag === "Entrepreneurship" ? "chapter-slide__image--shifted" : "chapter-slide__image--centered"}`}
                  />
                ))}
              </div>
            ) : (
              <div className="chapter-slide__placeholder">
                <span
                  className="chapter-slide__placeholder-number"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    fontSize: "clamp(90px, 16vw, 220px)",
                    lineHeight: 1,
                  }}
                >
                  {chapter.n}
                </span>
                <span className="chapter-slide__placeholder-caption">{chapter.tag} image</span>
              </div>
            )}
          </motion.div>
          <div
            className="chapter-slide__gradient-horizontal"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0) 30%, rgba(10,10,10,0.15) 55%, rgba(10,10,10,0.6) 78%, rgba(10,10,10,1) 96%)",
            }}
          />
          <div
            className="chapter-slide__gradient-vertical"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0) 28%, rgba(10,10,10,0) 68%, rgba(10,10,10,0.95) 100%)",
            }}
          />
          <div
            className="chapter-slide__gradient-mobile"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.08) 16%, rgba(10,10,10,0.3) 36%, rgba(10,10,10,0.78) 54%, rgba(10,10,10,0.93) 70%, rgba(10,10,10,0.97) 100%)",
            }}
          />
        </motion.div>
        <SelectionHandles
          inset
          label={chapter.tag}
          dim={`${chapter.n} / ${String(tenThingsChapters.length).padStart(2, "0")}`}
        />
      </div>
      <div className="chapter-slide__text">
        <div data-chapter-copy className="chapter-slide__chapter-copy">
          <Reveal delay={0.15}>
            <p className="chapter-slide__eyebrow">
              {chapter.n}
              <span className="chapter-slide__eyebrow-separator">·</span>
              {chapter.tag}
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <h3
              className="chapter-slide__headline chapter-slide__headline--spaced"
              style={{
                fontSize: "clamp(28px, 4vw, 54px)",
                lineHeight: 1.04,
                letterSpacing: "-0.01em",
              }}
            >
              {chapter.headline}
            </h3>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="chapter-slide__body" style={{ lineHeight: 1.6 }}>
              {chapter.body}
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <div className="chapter-slide__stats">
              {chapter.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="chapter-slide__stat-value">{stat.value}</div>
                  <div className="chapter-slide__stat-caption">{stat.label}</div>
                </div>
              ))}
            </div>
            {chapter.footerNote ? <p className="ten-things-final-note chapter-slide__footer-note">{chapter.footerNote}</p> : null}
          </Reveal>
          {index === 1 && chapter.external ? (
            <Reveal delay={0.62}>
              <a
                href={chapter.external.href}
                target="_blank"
                rel="noreferrer"
                className="group chapter-slide__external-link"
              >
                {chapter.external.label}
                <ArrowUpRight className="chapter-slide__external-icon" aria-hidden="true" />
              </a>
            </Reveal>
          ) : null}
          <Reveal delay={0.58}>
            <ul className="chapter-slide__chips">
              {chapter.chips.slice(0, 3).map((chip) => (
                <li key={chip} className="chapter-slide__chip">
                  {chip}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </motion.div>
  );
}

function FoodLabImage({ chapter }: { chapter: TenThingsChapter }) {
  return (
    <div className="chapter-slide__food-lab">
      <img
        src={chapter.images?.[0]}
        alt={`${chapter.tag}, Masters' Union`}
        loading="lazy"
        decoding="async"
        className="chapter-slide__food-lab-image"
      />
    </div>
  );
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ y: 26, opacity: 0, filter: "blur(8px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      exit={{ y: -14, opacity: 0, filter: "blur(6px)", transition: { duration: 0.45 } }}
      transition={{ duration: 0.85, ease: easeCurve, delay }}
    >
      {children}
    </motion.div>
  );
}
