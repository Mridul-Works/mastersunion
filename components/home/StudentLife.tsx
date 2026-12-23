"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CursorTag, SelectionHandles } from "@/components/home/redesign/Decor";

const campusLifeImage = "/__l5e/assets-v1/964eea3f-254f-4143-bd09-1fec937963da/campus-life-gurugram.png";
const accommodationImage = "/assets/widget-accommodation-a6UGtGOt.jpg";
const clubsFestsImage = "/__l5e/assets-v1/5c914b45-2bb0-48f5-85bc-a93e0529dda7/widget-clubs-fests-2026.jpg";

type StudentLifeSlide = {
  id: string;
  number: string;
  chapter: string;
  time: string;
  title: string;
  titleItalic: string;
  role: string;
  description: string;
  tags: string[];
  image: string;
};

const slides: StudentLifeSlide[] = [
  {
    id: "campus",
    number: "01",
    chapter: "Campus Life",
    time: "Gurugram · On-campus",
    title: "A campus built like",
    titleItalic: "a working city.",
    role: "Classrooms · Auditorium · Food court · Studios · Labs",
    description:
      "Set in the heart of Gurugram's business district, the MU campus is a compact, working city. Classrooms wired with real-time tech, an auditorium that hosts founders and CEOs every week, a food court that runs into late-night jam sessions, and Starbucks, KFC, Cafe Delhi Heights and Bikanervala on campus itself. The airport is 7.8 km away and Cyber City is a 750m walk.",
    tags: ["Cyber City · 750m", "Airport · 7.8 km", "On-campus F&B", "Gym & clinic on site"],
    image: campusLifeImage,
  },
  {
    id: "accommodation",
    number: "02",
    chapter: "Student Accommodation",
    time: "On-campus · 24/7",
    title: "Live where the",
    titleItalic: "campus never sleeps.",
    role: "On-campus residences · Centralised AC · Fully managed",
    description:
      "MU hostels sit steps from the classrooms, so a 2AM whiteboard session or a pre-dawn founder call is just a walk down the corridor. Rooms come with a personal study nook, centralised AC, ample storage and a tech-savvy setup. Community hubs, social areas, multi-purpose rooms, spacious parking, modern infrastructure, and round-the-clock staff and security keep the day moving without friction.",
    tags: ["Centralised AC rooms", "Community hubs", "24/7 staff & security", "Managed housekeeping"],
    image: accommodationImage,
  },
  {
    id: "activities",
    number: "03",
    chapter: "Clubs & Activities",
    time: "20+ Clubs · Year-round fests",
    title: "Clubs, fests,",
    titleItalic: "and studio nights.",
    role: "20+ student-run clubs · Annual fests · Sports leagues · Content studio",
    description:
      "The second campus runs on 20+ student-led clubs: Investment, Consulting, Product & Design, Marketing, Debate, Model UN, Sports, Music and more, each backed by a faculty mentor and shipping something every week. The calendar is stacked with the annual cultural fest, sports leagues, hackathons, pitch nights, and open-mic sessions in the content studio.",
    tags: ["20+ Clubs", "Annual fest", "Sports leagues", "Hackathons & open mics"],
    image: clubsFestsImage,
  },
];

const SLIDE_EASE: [number, number, number, number] = [0.7, 0, 0.2, 1];
const SLIDE_CLIP_DURATION = 0.9;
const SLIDE_LOCK_MS = 900;

export function StudentLife() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const lockedRef = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (target: number, dir: number) => {
      if (lockedRef.current) return;
      const next = Math.max(0, Math.min(slides.length - 1, target));
      if (next === index) return;
      lockedRef.current = true;
      setDirection(dir);
      setIndex(next);
      window.setTimeout(() => {
        lockedRef.current = false;
      }, SLIDE_LOCK_MS);
    },
    [index],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4) {
        if (event.key === "ArrowRight") goTo(index + 1, 1);
        else if (event.key === "ArrowLeft") goTo(index - 1, -1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, goTo]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch && event.touches.length === 1) {
        tracking = true;
        startX = touch.clientX;
        startY = touch.clientY;
      }
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
      if (dx < 0) goTo(index + 1, 1);
      else goTo(index - 1, -1);
    };
    const onTouchCancel = () => {
      tracking = false;
    };
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [index, goTo]);

  const slide = slides[index];

  return (
    <section
      id="student-life"
      className="home-section-rule campus-life"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <div className="campus-life__inner">
        <div className="campus-life__header">
          <div>
            <p className="campus-life__eyebrow">
              Student Life
            </p>
            <h2
              className="campus-life__title"
              style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            >
              A campus, a home, and a calendar{" "}
              <span
                className="campus-life__title-accent"
                style={{ fontFamily: "'Fraunces', Georgia, serif" }}
              >
                that never really stops.
              </span>
            </h2>
          </div>
          <div className="campus-life__intro">
            <p className="campus-life__intro-text">
              Classrooms, studios, labs and food court in Gurugram&apos;s business district. Residences sit steps from
              class. 20+ student-run clubs keep fests, leagues, hackathons and pitch nights running all year.
            </p>
          </div>
        </div>
      </div>

      <div ref={sectionRef} className="home-dark campus-life__stage">
        <div className="campus-life__counter">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="campus-life__counter-current"
            >
              {String(index + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
          <span className="campus-life__counter-separator">/</span>
          <span className="campus-life__counter-total">{String(slides.length).padStart(2, "0")}</span>
        </div>

        <div className="campus-life__chapter-label">
          <p className="campus-life__chapter-name">
            {slide.chapter}
            <span className="campus-life__chapter-time"> · {slide.time}</span>
          </p>
        </div>

        <AnimatePresence mode="popLayout" custom={direction}>
          <StudentLifeSlideView key={slide.id} slide={slide} direction={direction} index={index} />
        </AnimatePresence>

        <CursorTag label="You" tone="orange" className="campus-life__cursor" />

        <div className="campus-life__dots">
          <div className="campus-life__dots-row">
            {slides.map((item, i) => (
              <Button
                key={item.id}
                type="button"
                variant="ghost"
                onClick={() => goTo(i, i > index ? 1 : -1)}
                aria-label={`Go to ${item.chapter}`}
                aria-current={i === index ? "step" : undefined}
                className="group campus-life__dot"
              >
                <span
                  className={`campus-life__dot-bar ${i === index ? "campus-life__dot-bar--active" : "campus-life__dot-bar--inactive"}`}
                />
              </Button>
            ))}
          </div>
        </div>

        <div className="campus-life__swipe" aria-hidden="true">
          <span className="ten-things-swipe-track">
            <span className="ten-things-swipe-dot" />
          </span>
          <span className="campus-life__swipe-label">Swipe</span>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={() => goTo(index - 1, -1)}
          disabled={index === 0}
          aria-label="Previous slide"
          className="campus-life__nav campus-life__nav--prev"
        >
          <ArrowLeft aria-hidden="true" className="campus-life__nav-icon" strokeWidth={1.5} />
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => goTo(index + 1, 1)}
          disabled={index === slides.length - 1}
          aria-label="Next slide"
          className="campus-life__nav campus-life__nav--next"
        >
          <ArrowRight aria-hidden="true" className="campus-life__nav-icon" strokeWidth={1.5} />
        </Button>
      </div>
    </section>
  );
}

function StudentLifeSlideView({
  slide,
  direction,
  index,
}: {
  slide: StudentLifeSlide;
  direction: number;
  index: number;
}) {
  return (
    <motion.section
      className="student-life-slide campus-life-slide__frame rd-sel"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="campus-life-slide__media">
        <motion.div
          key={slide.image}
          custom={direction}
          initial={{ clipPath: direction === 1 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          exit={{
            clipPath: direction === 1 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
            transition: { duration: SLIDE_CLIP_DURATION * 0.85, ease: SLIDE_EASE },
          }}
          transition={{ duration: SLIDE_CLIP_DURATION, ease: SLIDE_EASE }}
          className="campus-life-slide__clip"
        >
          <motion.img
            src={slide.image}
            alt={slide.title}
            className={`campus-life-slide__image ${slide.id === "activities" ? "campus-life-slide__image--right" : "campus-life-slide__image--center"}`}
            initial={{ scale: 1.15, x: direction * 40 }}
            animate={{ scale: 1, x: 0 }}
            exit={{ scale: 1.05, x: -direction * 40 }}
            transition={{ duration: SLIDE_CLIP_DURATION * 1.2, ease: SLIDE_EASE }}
          />
          <div
            className="campus-life-slide__gradient-horizontal"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0) 35%, rgba(10,10,10,0) 60%, rgba(10,10,10,0.9) 100%)",
            }}
          />
          <div
            className="campus-life-slide__gradient-vertical"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0) 25%, rgba(10,10,10,0) 70%, rgba(10,10,10,0.95) 100%)",
            }}
          />
          <div className="campus-life-slide__fade" />
        </motion.div>
      </div>

      <div className="campus-life-slide__text">
        <div className="campus-life-slide__content">
          <SlideReveal delay={0.15} k={`meta-${index}`}>
            <p className="campus-life-slide__meta">
              {slide.number}
              <span className="campus-life-slide__meta-separator">·</span>
              {slide.chapter}
              <span className="campus-life-slide__meta-dot">·</span>
              {slide.time}
            </p>
          </SlideReveal>
          <SlideReveal delay={0.25} k={`title-${index}`}>
            <h3
              className="campus-life-slide__title"
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: "clamp(28px, 4.2vw, 56px)",
                lineHeight: 1.02,
                letterSpacing: "-0.015em",
              }}
            >
              {slide.title}{" "}
              {slide.titleItalic && (
                <span
                  className="campus-life-slide__title-accent"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  {slide.titleItalic}
                </span>
              )}
            </h3>
          </SlideReveal>
          <SlideReveal delay={0.38} k={`role-${index}`}>
            <p
              className="campus-life-slide__role"
              style={{ fontFamily: "'Fraunces', Georgia, serif" }}
            >
              {slide.role}
            </p>
          </SlideReveal>
          <SlideReveal delay={0.46} k={`desc-${index}`}>
            <p className="campus-life-slide__description" style={{ lineHeight: 1.6 }}>
              {slide.description}
            </p>
          </SlideReveal>
          <SlideReveal delay={0.56} k={`tags-${index}`}>
            <ul className="campus-life-slide__tags">
              {slide.tags.map((tag) => (
                <li key={tag} className="campus-life-slide__tag">
                  {tag}
                </li>
              ))}
            </ul>
          </SlideReveal>
          <SlideReveal delay={0.66} k={`cta-${index}`}>
            <Link href="/experience-mastersunion" className="group campus-life-slide__cta">
              <span className="campus-life-slide__cta-label">
                See life at Masters&apos; Union
                <span className="campus-life-slide__cta-underline" />
              </span>
              <ArrowRight className="campus-life-slide__cta-icon" />
            </Link>
          </SlideReveal>
        </div>
      </div>
      <SelectionHandles inset label={slide.chapter} dim={slide.time} />
    </motion.section>
  );
}

function SlideReveal({ children, delay = 0, k }: { children: ReactNode; delay?: number; k: string }) {
  return (
    <motion.div
      key={k}
      initial={{ y: 28, opacity: 0, filter: "blur(8px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      exit={{ y: -14, opacity: 0, filter: "blur(6px)", transition: { duration: 0.45 } }}
      transition={{ duration: 0.85, ease: SLIDE_EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
