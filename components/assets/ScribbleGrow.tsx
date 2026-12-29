'use client';

// One growing scribble. The line is the Figma "Scratch" component
// (wF0di4ebUYvSsMBnFi5oZZ, 1:8607), path and weight, in the "Soft" gradient
// (IGvOGREHUnPo4PC2JYHlF4, 6:351), on a light or a dark panel.
// The server renders the finished scribble; on the client each variant is a
// paused GSAP timeline that plays once when half the panel is on screen, and
// again from the Replay button. "rise" loops instead: it runs while it is on
// screen and has a Pause / Play button. With reduced motion the finished scribble stays.
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export type ScribbleVariant = "draw" | "swell" | "rise" | "zoom";
export type ScribbleTone = "light" | "dark";

const WEIGHT = 55.414;
/** The scribble's centre, which is also the centre of the 1280 x 720 view box. */
const CX = 580;
const CY = 302;
const VIEW_BOX = `${CX - 640} ${CY - 360} 1280 720`;
/** Swell starts from this weight; the pale ink needs a thicker line to show on white. */
const HAIRLINE = { light: 9, dark: 2 };
/** How much wider the line is when "rise" pulls it out straight. */
const STRETCHED = 1.08;
/** The zoom ends larger than the panel, so the line bleeds off the edges. */
const ZOOM_END = 1.6;

// The path as numbers (start point, then six per cubic curve), so "rise" can move them.
const START = [55.4141, 475.427];
const CURVES = [
  [131.929, 361.277, 346.19, 72.1212, 325.551, 167.309],
  [299.75, 286.293, 245.685, 424.076, 344.218, 299.969],
  [442.75, 175.863, 464.609, -36.3291, 462.543, 98.8836],
  [460.473, 234.1, 482.015, 586.364, 589.328, 545.245],
  [696.637, 504.126, 741.903, 118.241, 824.012, 276.94],
  [906.121, 435.639, 917.638, 479.552, 1104.59, 287.88],
];

/**
 * The scribble with each anchor's height scaled by its own amount: 0 is flat
 * on the centre line, 1 is the finished shape. `width` stretches the line
 * sideways from its middle. A curve handle moves with the
 * anchor it belongs to, so the line stays smooth while the amounts differ.
 */
export function scribblePath(height: (anchor: number) => number, width = 1) {
  const x = (value: number) => (CX + (value - CX) * width).toFixed(2);
  const y = (value: number, anchor: number) => (CY + (value - CY) * height(anchor)).toFixed(2);
  return CURVES.reduce(
    (d, [x1, y1, x2, y2, xEnd, yEnd], i) => `${d}C${x(x1)} ${y(y1, i)} ${x(x2)} ${y(y2, i + 1)} ${x(xEnd)} ${y(yEnd, i + 1)}`,
    `M${x(START[0])} ${y(START[1], 0)}`,
  );
}

const FINISHED = scribblePath(() => 1);

/** Shows the first `part` (0 to 1) of the line. The path has pathLength 1. */
function showPart(path: SVGPathElement, part: number) {
  if (part >= 1) path.removeAttribute("stroke-dasharray");
  else path.setAttribute("stroke-dasharray", `${part} 2`);
}

/** A dot lands, then the line is written from it. */
function draw(tl: gsap.core.Timeline, path: SVGPathElement) {
  const pen = { part: 0 };
  tl.fromTo(path, { attr: { "stroke-width": 0 } }, { attr: { "stroke-width": WEIGHT }, duration: 0.35, ease: "back.out(2)" });
  tl.fromTo(pen, { part: 0 }, { part: 1, duration: 1.7, ease: "power2.inOut" }, 0.25);
  // On the timeline, not the tween: a replay must hide the line again before this tween starts.
  tl.eventCallback("onUpdate", () => showPart(path, pen.part));
  showPart(path, 0);
}

/**
 * A hairline is written, then its weight grows in a wave from left to right.
 * One stroke has one weight, so the line is cut into short pieces for the
 * wave. Returns a function that takes the pieces out again.
 */
function swell(tl: gsap.core.Timeline, path: SVGPathElement, group: SVGGElement, hairline: number) {
  const PIECES = 150;
  const STEPS = 4;
  /** The share of the line that is swelling at any one time. */
  const WAVE = 0.45;
  const total = path.getTotalLength();
  const point = (i: number) => {
    const p = path.getPointAtLength((total * i) / (PIECES * STEPS));
    return `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  };
  const pieces = Array.from({ length: PIECES }, (_, i) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", `M${Array.from({ length: STEPS + 1 }, (_, s) => point(i * STEPS + s)).join("L")}`);
    group.append(el);
    return el;
  });
  const grow = gsap.parseEase("back.out(1.4)");
  const state = { line: 0, ink: 0 };
  const render = () => {
    pieces.forEach((el, i) => {
      const at = i / (PIECES - 1);
      const amount = gsap.utils.clamp(0, 1, (state.ink * (1 + WAVE) - at) / WAVE);
      el.setAttribute("stroke-width", String(hairline + (WEIGHT - hairline) * grow(amount)));
      el.style.visibility = at < state.line || state.line === 1 ? "visible" : "hidden";
    });
  };
  path.style.visibility = "hidden";
  tl.fromTo(state, { line: 0 }, { line: 1, duration: 0.8, ease: "power2.inOut", onUpdate: render });
  tl.fromTo(state, { ink: 0 }, { ink: 1, duration: 1.7, ease: "sine.inOut", onUpdate: render }, 0.55);
  render();
  return () => pieces.forEach((el) => el.remove());
}

/**
 * On a loop: a straight line springs up into the scribble, turn by turn,
 * holds, then is pulled out straight again. The line is written in only once,
 * before the first round. Each round ends as it starts, so the loop has no jump.
 */
function rise(tl: gsap.core.Timeline, path: SVGPathElement) {
  const pen = { part: 0 };
  const line = { width: STRETCHED };
  const heights = Array.from({ length: CURVES.length + 1 }, () => ({ value: 0 }));
  const render = () => {
    showPart(path, pen.part);
    path.setAttribute("d", scribblePath((i) => heights[i].value, line.width));
  };
  const round = gsap.timeline({ repeat: -1 });
  round.fromTo(heights, { value: 0 }, { value: 1, duration: 1.5, ease: "elastic.out(1, 0.5)", stagger: 0.09 }, 0);
  round.fromTo(line, { width: STRETCHED }, { width: 1, duration: 0.7, ease: "power3.out" }, 0);
  round.to(heights, { value: 0, duration: 1, ease: "back.inOut(1.4)", stagger: 0.04 }, 2.5);
  round.to(line, { width: STRETCHED, duration: 1.1, ease: "back.inOut(1.4)" }, 2.6);
  round.to({}, { duration: 0.3 });
  tl.fromTo(pen, { part: 0 }, { part: 1, duration: 0.7, ease: "power2.inOut" }, 0);
  tl.add(round, 0.7);
  tl.eventCallback("onUpdate", render);
  render();
}

/** The whole scribble grows from a small mark until it bleeds off the panel. */
function zoom(tl: gsap.core.Timeline, group: SVGGElement) {
  tl.fromTo(
    group,
    { scale: 0, rotation: -14, svgOrigin: `${CX} ${CY}` },
    { scale: 0.16, rotation: -10, duration: 0.45, ease: "back.out(2)" },
  );
  tl.to(group, { scale: ZOOM_END, rotation: 0, duration: 1.7, ease: "expo.inOut" }, 0.5);
}

type Props = { variant: ScribbleVariant; tone: ScribbleTone; name: string; note: string };

export default function ScribbleGrow({ variant, tone, name, note }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tlRef = useRef<gsap.core.Timeline>(null);
  const loops = variant === "rise";
  const inViewRef = useRef(false);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const svg = svgRef.current!;
      const group = groupRef.current!;
      const path = pathRef.current!;
      const tl = gsap.timeline({ paused: true });
      tlRef.current = tl;
      let removePieces: (() => void) | undefined;
      if (variant === "draw") draw(tl, path);
      else if (variant === "swell") removePieces = swell(tl, path, group, HAIRLINE[tone]);
      else if (variant === "rise") rise(tl, path);
      else zoom(tl, group);

      const io = new IntersectionObserver(
        (entries) => {
          if (loops) {
            // Starts at half in view, then runs until the panel has left the screen.
            const now = entries[entries.length - 1];
            inViewRef.current = now.isIntersecting && (inViewRef.current || now.intersectionRatio >= 0.5);
            tl.paused(!inViewRef.current || pausedRef.current);
            return;
          }
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          tl.play();
        },
        { threshold: loops ? [0, 0.5] : 0.5 },
      );
      io.observe(svg);

      // Back to the finished scribble (GSAP reverts what it set itself).
      return () => {
        io.disconnect();
        tlRef.current = null;
        removePieces?.();
        path.style.visibility = "";
        path.setAttribute("d", FINISHED);
        showPart(path, 1);
      };
    });
  }, { dependencies: [variant, tone] });

  const onButton = () => {
    if (!loops) {
      tlRef.current?.restart();
      return;
    }
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    tlRef.current?.paused(pausedRef.current || !inViewRef.current);
  };
  const action = !loops ? "Replay" : paused ? "Play" : "Pause";

  const gradient = `scribble-ink-${tone}-${variant}`;

  return (
    <figure className="scribbles__item">
      <svg ref={svgRef} className={`scribbles__panel scribbles__panel--${tone}`} viewBox={VIEW_BOX} role="img" aria-label={`Masters' Union scribble, ${name}, ${tone}`}>
        <defs>
          <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="55.4141" y1={CY} x2="1104.59" y2={CY}>
            <stop stopColor="#D7F0F7" />
            <stop offset="0.5" stopColor="#FEF6D6" />
            <stop offset="1" stopColor="#F9E6D6" />
          </linearGradient>
        </defs>
        <g
          ref={groupRef}
          fill="none"
          stroke={`url(#${gradient})`}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={variant === "zoom" ? `translate(${CX} ${CY}) scale(${ZOOM_END}) translate(${-CX} ${-CY})` : undefined}
        >
          <path ref={pathRef} d={FINISHED} pathLength={1} strokeWidth={WEIGHT} />
        </g>
      </svg>
      <figcaption className="scribbles__caption">
        <div>
          <h3 className="scribbles__name">{name}</h3>
          <p className="scribbles__note">{note}</p>
        </div>
        <button type="button" className="scribbles__replay" aria-label={`${action} ${name}, ${tone}`} onClick={onButton}>
          {action}
        </button>
      </figcaption>
    </figure>
  );
}
