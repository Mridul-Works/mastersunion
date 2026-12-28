'use client';

// "10 things to know about Masters' Union": a full-screen layered slider.
// Layout and motion follow the doubleplay.studio #about section: stacked
// background photos that cross-fade, a row of titles that slides sideways with
// the active one centred (neighbours dimmed), an 01 / 10 counter with an
// autoplay progress bar, round prev/next buttons, swipe or drag to change.
// Autoplay runs only while the section is on screen and pauses while a title or
// button is hovered or focus is inside. The active photo zooms in slowly (CSS),
// replayed each time the section comes back into view. Reduced motion: no
// autoplay, no zoom, changes are instant.
import { useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";
import { TEN_THINGS } from "@/data/home/ten-things";

gsap.registerPlugin(CustomEase, Observer, useGSAP);

const AUTOPLAY_S = 3;
const TRANSITION_S = 1;
const TITLE_GAP = 0.5; // min distance between titles, share of the slider width
const TITLE_SPACING = 40; // px after the widest title
const INACTIVE_OPACITY = 0.4;

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg
      className={`ten-things__arrow${flip ? " ten-things__arrow--flip" : ""}`}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TenThings() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = TEN_THINGS.length;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const backgrounds = q(".ten-things__bg-item") as HTMLElement[];
      const titles = q(".ten-things__title-item") as HTMLElement[];
      const fill = q(".ten-things__progress-fill")[0] as HTMLElement | undefined;
      const prevBtn = q(".ten-things__nav-btn--prev")[0] as HTMLButtonElement | undefined;
      const nextBtn = q(".ten-things__nav-btn--next")[0] as HTMLButtonElement | undefined;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const ease = CustomEase.create("mu-ten-things", "M0,0 C0.625,0.05 0,1 1,1");
      const clamp = gsap.utils.clamp(0, 1);
      const wrap = (d: number) => d - count * Math.round(d / count); // shortest signed distance

      let titleStep = 0;
      const measure = () => {
        const widest = Math.max(...titles.map((t) => t.offsetWidth));
        titleStep = Math.max(root.clientWidth * TITLE_GAP, widest + TITLE_SPACING);
      };

      const state = { progress: 0 };
      let activeIndex = -1;

      const render = (progress: number) => {
        const centered = ((Math.round(progress) % count) + count) % count;
        for (let i = 0; i < count; i++) {
          const offset = wrap(i - progress);
          const o = clamp(1 - Math.abs(offset));
          gsap.set(backgrounds[i], { opacity: o, zIndex: Math.round(o * 100) });
          gsap.set(titles[i], {
            x: offset * titleStep,
            opacity: i === centered ? 1 : INACTIVE_OPACITY,
          });
        }
        if (centered !== activeIndex) {
          activeIndex = centered;
          setActive(centered);
        }
      };

      // Autoplay: fills the progress bar, then moves on.
      let visible = false;
      let hovering = 0;
      let autoTween: gsap.core.Tween | null = null;
      if (!reducedMotion && fill) {
        autoTween = gsap.fromTo(
          fill,
          { scaleX: 0 },
          { scaleX: 1, duration: AUTOPLAY_S, ease: "none", paused: true, onComplete: () => goTo(1) },
        );
      }
      const startAutoplay = () => {
        if (!autoTween) return;
        autoTween.restart();
        if (!visible || hovering > 0) autoTween.pause();
      };

      let slideTween: gsap.core.Tween | null = null;
      let current = 0;
      function goTo(delta: number) {
        current += delta;
        slideTween?.kill();
        slideTween = gsap.to(state, {
          progress: current,
          duration: reducedMotion ? 0 : TRANSITION_S,
          ease,
          onUpdate: () => render(state.progress),
        });
        startAutoplay();
      }
      const goToIndex = (i: number) => {
        const delta = wrap(i - current);
        if (delta !== 0) goTo(delta);
      };

      measure();
      render(0);

      // Swipe / drag sideways
      let gestureUsed = false;
      const observer = Observer.create({
        target: root,
        type: "touch,pointer",
        dragMinimum: 10,
        tolerance: 25,
        lockAxis: true,
        onDragStart: () => {
          gestureUsed = false;
        },
        onLeft: () => {
          if (!gestureUsed) {
            gestureUsed = true;
            goTo(1);
          }
        },
        onRight: () => {
          if (!gestureUsed) {
            gestureUsed = true;
            goTo(-1);
          }
        },
      });

      const onPrev = () => goTo(-1);
      const onNext = () => goTo(1);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft") goTo(-1);
        else if (e.key === "ArrowRight") goTo(1);
      };
      const onEnter = () => {
        hovering++;
        autoTween?.pause();
      };
      const onLeave = () => {
        hovering = Math.max(0, hovering - 1);
        if (visible && hovering === 0) autoTween?.resume();
      };
      const titleClicks = titles.map((title, i) => {
        const onClick = () => goToIndex(i);
        title.addEventListener("click", onClick);
        return () => title.removeEventListener("click", onClick);
      });
      const hoverTargets = [...titles, prevBtn, nextBtn].filter(Boolean) as HTMLElement[];

      prevBtn?.addEventListener("click", onPrev);
      nextBtn?.addEventListener("click", onNext);
      root.addEventListener("keydown", onKey);
      // Keyboard users: autoplay pauses while focus is inside the slider.
      root.addEventListener("focusin", onEnter);
      root.addEventListener("focusout", onLeave);
      hoverTargets.forEach((el) => {
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);
      });

      // Restart the active photo's CSS zoom: snap to scale 1, then let the
      // [data-active] transition run again.
      const replayZoom = () => {
        const img = backgrounds[activeIndex]?.querySelector<HTMLElement>(".ten-things__bg-img");
        if (!img) return;
        img.style.transition = "none";
        img.style.transform = "scale(1)";
        void img.offsetWidth;
        img.style.transition = "";
        img.style.transform = "";
      };

      const io = new IntersectionObserver(
        ([entry]) => {
          const wasVisible = visible;
          visible = entry.isIntersecting;
          if (visible && !wasVisible) replayZoom();
          if (!autoTween) return;
          if (visible && hovering === 0) autoTween.resume();
          else autoTween.pause();
        },
        { threshold: 0.4 },
      );
      io.observe(root);

      const onResize = () => {
        measure();
        render(state.progress);
      };
      window.addEventListener("resize", onResize);
      // Title widths change once the web font swaps in.
      document.fonts?.ready.then(onResize);

      return () => {
        observer.kill();
        io.disconnect();
        titleClicks.forEach((off) => off());
        prevBtn?.removeEventListener("click", onPrev);
        nextBtn?.removeEventListener("click", onNext);
        root.removeEventListener("keydown", onKey);
        root.removeEventListener("focusin", onEnter);
        root.removeEventListener("focusout", onLeave);
        hoverTargets.forEach((el) => {
          el.removeEventListener("pointerenter", onEnter);
          el.removeEventListener("pointerleave", onLeave);
        });
        window.removeEventListener("resize", onResize);
      };
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="ten-things"
      className="ten-things"
      data-header-tone="dark"
      aria-roledescription="carousel"
      aria-labelledby="ten-things-heading"
    >
      <div className="ten-things__bg">
        {TEN_THINGS.map((item, i) => (
          <div key={item.n} className="ten-things__bg-item" data-active={i === active ? "" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="ten-things__bg-img"
              src={item.image}
              alt=""
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "low" : undefined}
              decoding="async"
            />
          </div>
        ))}
      </div>
      <div className="ten-things__shade" />

      <div className="ten-things__titles">
        {TEN_THINGS.map((item, i) => (
          <div
            key={item.n}
            className="ten-things__title-item"
            aria-hidden={i !== active}
            data-active={i === active ? "" : undefined}
          >
            <h3 className="ten-things__title">{item.title}</h3>
          </div>
        ))}
      </div>

      <div className="ten-things__overlay">
        <div className="ten-things__overlay-top">
          <h2 id="ten-things-heading" className="ten-things__heading">
            10 things to know about <em className="ten-things__heading-accent">Masters&rsquo; Union</em>
          </h2>
          <div className="ten-things__counter" aria-hidden="true">
            <span className="ten-things__count">{pad(active + 1)}</span>
            <div className="ten-things__progress">
              <div className="ten-things__progress-fill" />
            </div>
            <span className="ten-things__count">{pad(count)}</span>
          </div>
        </div>
        <div className="ten-things__overlay-btm">
          <div className="ten-things__nav">
            <button type="button" className="ten-things__nav-btn ten-things__nav-btn--prev" aria-label="Show previous thing">
              <Arrow flip />
            </button>
            <button type="button" className="ten-things__nav-btn ten-things__nav-btn--next" aria-label="Show next thing">
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
