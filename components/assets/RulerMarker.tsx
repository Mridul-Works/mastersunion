'use client';

// A vertical ruler: a gradient bar, tick marks, and a line with a dot that
// marks a position. The marker follows the page scroll while the panel crosses
// the screen, or the mouse while it is over the panel. The server renders it
// halfway down. With reduced motion it moves straight to its place, with no
// easing and no spring.
import { useEffect, useRef } from "react";
import { scribblePath, type ScribbleTone } from "@/components/assets/ScribbleGrow";

export type RulerVariant = "ruler" | "wave" | "fill" | "scribble";

const W = 240;
const H = 480;
const BAR = 40;
/** The marker's highest and lowest point. */
const TOP = 48;
const BOTTOM = H - 48;
const TICKS = Array.from({ length: 19 }, (_, i) => 24 + i * 24);
/** The scribble marker: the brand scribble at this scale, its first point on the bar. */
const MINI = 0.11;
const MINI_START = 55.4141;
const MINI_END = 1104.59;
const MINI_MIDDLE = 302;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** One tick's length and strength with the marker at height `at`. */
function tick(variant: RulerVariant, y: number, at: number) {
  // The marks fade towards both ends of the ruler.
  const fade = 0.3 + 0.7 * clamp(Math.min(y, H - y) / 110);
  if (variant === "wave") {
    const near = Math.exp(-(((y - at) / 52) ** 2));
    return { length: 14 + 58 * near, opacity: fade * (0.45 + 0.55 * near) };
  }
  if (variant === "fill") {
    const passed = clamp((at - y) / 24 + 0.5);
    return { length: 14 + 16 * passed, opacity: passed + (1 - passed) * fade * 0.45 };
  }
  return { length: 26, opacity: fade * 0.6 };
}

/** Where the marker's line ends and the dot sits. */
const REACH: Record<RulerVariant, number> = { ruler: 68, wave: 96, fill: 68, scribble: 0 };

/** The scribble line at height `at`: `shape` 0 is straight, 1 is the full scribble. */
function mini(at: number, shape: number) {
  return {
    d: scribblePath(() => shape),
    transform: `translate(${(BAR - 2 - MINI_START * MINI).toFixed(2)} ${(at - MINI_MIDDLE * MINI).toFixed(2)}) scale(${MINI})`,
    dotX: (BAR - 2 + (MINI_END - MINI_START) * MINI).toFixed(2),
    // The scribble ends a little above its middle.
    dotY: (at - 14.12 * MINI * shape).toFixed(2),
  };
}

/** Moves everything in the drawing to a new marker height. */
function paint(svg: SVGSVGElement, variant: RulerVariant, at: number, shape: number) {
  svg.querySelectorAll(".rulers__tick").forEach((el, i) => {
    const { length, opacity } = tick(variant, TICKS[i], at);
    el.setAttribute("x2", (BAR + length).toFixed(2));
    el.setAttribute("opacity", opacity.toFixed(3));
  });
  const line = svg.querySelector(".rulers__line");
  const dot = svg.querySelector(".rulers__dot");
  if (variant === "scribble") {
    const m = mini(at, shape);
    line?.setAttribute("d", m.d);
    line?.setAttribute("transform", m.transform);
    dot?.setAttribute("cy", m.dotY);
    return;
  }
  line?.setAttribute("y1", at.toFixed(2));
  line?.setAttribute("y2", at.toFixed(2));
  dot?.setAttribute("cy", at.toFixed(2));
  if (variant === "fill") svg.querySelector(".rulers__bar")?.setAttribute("height", at.toFixed(2));
}

export default function RulerMarker({ variant, tone, name }: { variant: RulerVariant; tone: ScribbleTone; name: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let at = H / 2;
    let target = at;
    let shape = 1;
    let shapeSpeed = 0;
    let mouseY: number | null = null;
    let raf = 0;
    let last = 0;

    const step = (now: number) => {
      // A frame can be stamped earlier than the event that started it.
      const dt = Math.min(0.032, Math.max(0, (now - last) / 1000));
      last = now;
      at += (target - at) * (1 - Math.exp(-dt * 9));
      // The scribble is straight while the marker travels and springs back near its place.
      const wanted = Math.abs(target - at) > 5 ? 0 : 1;
      shapeSpeed += ((wanted - shape) * 190 - shapeSpeed * 13) * dt;
      shape += shapeSpeed * dt;
      const done = Math.abs(target - at) < 0.05 && Math.abs(1 - shape) < 0.002 && Math.abs(shapeSpeed) < 0.02;
      if (done) {
        at = target;
        shape = 1;
        shapeSpeed = 0;
      }
      paint(svg, variant, at, shape);
      raf = done ? 0 : requestAnimationFrame(step);
    };

    const moveTo = (part: number) => {
      target = TOP + (BOTTOM - TOP) * clamp(part);
      if (reduced.matches) {
        cancelAnimationFrame(raf);
        raf = 0;
        at = target;
        shape = 1;
        shapeSpeed = 0;
        paint(svg, variant, at, shape);
      } else if (!raf && target !== at) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    // Level with the mouse while it is over the panel. Otherwise from top to
    // bottom while the panel crosses the middle of the screen, or by the end of
    // the page if that comes first (tall windows).
    const follow = () => {
      const box = svg.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      if (mouseY !== null) {
        moveTo((((mouseY - box.top) / box.height) * H - TOP) / (BOTTOM - TOP));
        return;
      }
      const span = innerHeight + box.height;
      const left = Math.max(0, document.documentElement.scrollHeight - innerHeight - scrollY);
      const end = Math.max(0.21, Math.min(0.8, (innerHeight - box.top + left) / span));
      moveTo(((innerHeight - box.top) / span - 0.2) / (end - 0.2));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseY = e.clientY;
      follow();
    };
    const onLeave = () => {
      mouseY = null;
      follow();
    };

    follow();
    addEventListener("scroll", follow, { passive: true });
    addEventListener("resize", follow);
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", follow);
      removeEventListener("resize", follow);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  const id = `ruler-ink-${tone}-${variant}`;
  const ink = `url(#${id})`;
  const middle = H / 2;
  const scribble = mini(middle, 1);

  return (
    <svg
      ref={svgRef}
      className={`scribbles__panel scribbles__panel--${tone} rulers__panel`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Ruler marker, ${name}, ${tone}`}
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={H}>
          <stop stopColor="#D7F0F7" />
          <stop offset="0.5" stopColor="#FEF6D6" />
          <stop offset="1" stopColor="#F9E6D6" />
        </linearGradient>
      </defs>
      {TICKS.map((y) => {
        const { length, opacity } = tick(variant, y, middle);
        return (
          <line key={y} className="rulers__tick" x1={BAR} x2={(BAR + length).toFixed(2)} y1={y} y2={y} opacity={opacity.toFixed(3)} stroke="#fff" strokeWidth={1.25} />
        );
      })}
      {variant === "scribble" ? (
        <path className="rulers__line" d={scribble.d} transform={scribble.transform} fill="none" stroke="#FEF6D6" strokeWidth={3.5 / MINI} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <line className="rulers__line" x1={BAR} x2={BAR + REACH[variant]} y1={middle} y2={middle} stroke={ink} strokeWidth={2} />
      )}
      <circle className="rulers__dot" cx={variant === "scribble" ? scribble.dotX : BAR + REACH[variant]} cy={variant === "scribble" ? scribble.dotY : middle} r={7} fill={ink} />
      {variant === "fill" && <rect className="rulers__track" width={BAR} height={H} />}
      <rect className="rulers__bar" width={BAR} height={variant === "fill" ? middle : H} fill={ink} />
    </svg>
  );
}
