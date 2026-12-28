// Arrival motion for "Built by students" (components/home/BuiltByStudents.tsx) and Arrive.tsx, after the MU design system
// board "UI and motion" (see app/styles/home/built-by-students.css):
// each part arrives once, when a quarter of it is on screen (or it fills a
// quarter of the screen, so a very tall block still arrives), and does not play
// again; lines draw in 900ms on the stroke curve; words and cards rise 24px in
// 600ms on the settle curve, 80ms apart; big numbers count up once in 900ms.
// With reduced motion nothing moves and everything shows its final state.
import { useEffect, useRef } from "react";

// Every 1% up to a quarter, so a tall block is measured often enough.
const ARRIVE_STEPS = Array.from({ length: 26 }, (_, i) => i / 100);

// The design system's speeds (ms).
export const MOTION = { enter: 600, draw: 900, count: 900, stagger: 80 };

/**
 * Arrive once. On mount it sets data-motion="ready" on the element (the CSS
 * hides what will arrive), and when a quarter of it is on screen it sets
 * data-motion="in" (the CSS plays the transitions) and counts every [data-to]
 * inside it up, each after its own data-delay (ms). With reduced motion it
 * does nothing, so the server-rendered final state stays.
 */
export function useArriveOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.dataset.motion = "ready";
    const stops: Array<() => void> = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting && (e.intersectionRatio >= 0.25 || e.intersectionRect.height >= window.innerHeight * 0.25))) return;
        io.disconnect();
        root.dataset.motion = "in";
        root.querySelectorAll<HTMLElement>("[data-to]").forEach((el) => {
          stops.push(countUp(el, Number(el.dataset.delay ?? 0)));
        });
      },
      { threshold: ARRIVE_STEPS },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      stops.forEach((stop) => stop());
      delete root.dataset.motion;
    };
  }, []);
  return ref;
}

// The settle curve, cubic-bezier(0.22, 1, 0.36, 1), for the count.
const easeSettle = cubicBezier(0.22, 1, 0.36, 1);

/** Counts one figure up from 0 in 900ms on the settle curve, once. Returns a cancel function. */
function countUp(el: HTMLElement, delay: number) {
  const to = Number(el.dataset.to);
  let raf = 0;
  writeFigure(el, 0);
  const timer = window.setTimeout(() => {
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / MOTION.count);
      writeFigure(el, Math.round(to * easeSettle(p)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }, delay);
  return () => {
    window.clearTimeout(timer);
    cancelAnimationFrame(raf);
    writeFigure(el, to);
  };
}

function writeFigure(el: HTMLElement, value: number) {
  el.textContent = `${el.dataset.pre ?? ""}${value}${el.dataset.post ?? ""}`;
}

/** A CSS cubic-bezier(x1, y1, x2, y2) as a function of time (0 to 1). */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const bez = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (bez(x1, x2, mid) < x) lo = mid;
      else hi = mid;
    }
    return bez(y1, y2, (lo + hi) / 2);
  };
}
