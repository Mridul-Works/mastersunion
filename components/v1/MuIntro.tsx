'use client';

// Logo loader for /v1. A white sheet of paper covers the page and shows the
// Masters' Union logo in its own colours; the page cannot scroll while it is
// up. The first scroll (wheel, swipe or a scrolling key) plays the loader out
// in about a second: the wordmark fades while the scribble mark slides to the
// centre and grows, the paper tears open along the scribble's strokes (the ink
// splits and the hero shows through the zigzag), and the tear grows until the
// paper is gone. The page is then at the top, on the hero, and scrolls as usual.
// With reduced motion the loader is not shown.
// The veil is one fixed SVG in screen pixels: a white paper rect and an
// off-white fibre rect, each masked by the scribble path drawn as a thick
// stroke (the paper's hole a little wider, so a ragged fibre rim shows at the
// edge), with fractal-noise displacement for the torn edge. The logo PNG is
// drawn twice, clipped into wordmark and scribble; the scribble and the tear
// share one transform (logo pixels to screen, plus the move to the centre),
// set in render() below.
// Styles: app/styles/v1/mu-intro.css. While the section has the
// mu-intro--loading class, the page does not scroll and the site header is
// hidden (CSS, so it holds before this script runs).
import { useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "@/app/styles/v1/mu-intro.css";

gsap.registerPlugin(useGSAP);

const LOGO_URL = "https://mastersunion.org/__l5e/assets-v1/06a0b1e4-f51c-47f5-a699-b9acc4792bcb/mu-logo-dark.png";
const LOGO = { w: 1484, h: 300 };

// The scribble's centre line, in the logo PNG's pixels (measured from a 4x
// render): it zigzags from the top right down to the bottom left. Its strokes
// are about 30px thick; INK is a little more, so the tear clears the ink.
const SCRIBBLE =
  "M197.5 16.3L51 71L191 72.5L16 121L221 139L32.5 164L188 197L45 210L190 203L41 281";
const INK = 34;
// The scribble's centre, and the part of the PNG each half takes (the
// scribble ends at x 240, the wordmark starts at 269).
const MARK = { x: 118, y: 148 };
const SPLIT_X = 252;
// How much the scribble grows when it comes to the centre.
const MARK_GROW = 2.6;
// How long the loader takes to play out once triggered, in seconds.
const PLAY_SECONDS = 1;

// Keys that would scroll the page: these trigger the loader too.
const SCROLL_KEYS = new Set([" ", "ArrowDown", "PageDown", "End", "Enter"]);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export default function MuIntro({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const done = () => el.classList.remove("mu-intro--loading");

      const mm = gsap.matchMedia();
      // Reduced motion: no loader.
      mm.add("(prefers-reduced-motion: reduce)", done);
      mm.add(MOTION_OK, () => {
        // Start at the top, even if the browser would restore an old scroll position.
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        window.scrollTo(0, 0);

        const textGroups = el.querySelectorAll<SVGGElement>(".mu-intro__xform--text");
        const markGroups = el.querySelectorAll<SVGGElement>(".mu-intro__xform--mark");
        const paperHole = el.querySelector<SVGPathElement>(".mu-intro__hole--paper")!;
        const fibreHole = el.querySelector<SVGPathElement>(".mu-intro__hole--fibre")!;
        const noise = {
          paper: el.querySelector<SVGFETurbulenceElement>("#muTornPaper feTurbulence")!,
          paperShift: el.querySelector<SVGFEDisplacementMapElement>("#muTornPaper feDisplacementMap")!,
          fibre: el.querySelector<SVGFETurbulenceElement>("#muTornFibre feTurbulence")!,
          fibreShift: el.querySelector<SVGFEDisplacementMapElement>("#muTornFibre feDisplacementMap")!,
        };

        // centre: 0 leaves the scribble in the logo, 1 has it in the middle of
        // the screen, bigger. open: the tear's width as a share of the ink.
        // grow: the tear widening past the screen.
        const state = { centre: 0, open: 0, grow: 0 };

        const render = () => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          // The whole logo, centred: 78% of the width, at most 640px.
          const s = Math.min(vw * 0.78, 640) / LOGO.w;
          const t = `translate(${vw / 2 - (LOGO.w / 2) * s} ${vh / 2 - (LOGO.h / 2) * s}) scale(${s})`;
          textGroups.forEach((g) => g.setAttribute("transform", t));

          // The scribble slides from its place in the logo to the logo's centre
          // (the screen's centre) and grows by MARK_GROW.
          const c = state.centre;
          const k = 1 + (MARK_GROW - 1) * c;
          const cx = MARK.x + (LOGO.w / 2 - MARK.x) * c;
          const cy = MARK.y + (LOGO.h / 2 - MARK.y) * c;
          const m = `${t} translate(${cx} ${cy}) scale(${k}) translate(${-MARK.x} ${-MARK.y})`;
          markGroups.forEach((g) => g.setAttribute("transform", m));
          const sm = s * k;

          // Opens to just past the ink, then widens until it covers the screen.
          const cover = (Math.hypot(vw, vh) * 1.6) / sm;
          const width = state.open * INK + state.grow * cover;
          paperHole.setAttribute("stroke-width", String(width));
          // The fibre rim: thin, at most about 9px a side on screen.
          fibreHole.setAttribute("stroke-width", String(Math.max(0, width - Math.min(width * 0.14 + 2, 18 / sm))));

          // The torn edge, sized on screen (the filters work in logo pixels):
          // fine teeth while the tear is small, coarser as it grows.
          const rough = 1 + width * sm * 0.012;
          noise.paper.setAttribute("baseFrequency", String(sm / (6 * rough)));
          noise.paperShift.setAttribute("scale", String((5 * rough) / sm));
          noise.fibre.setAttribute("baseFrequency", String(sm / (4 * rough)));
          noise.fibreShift.setAttribute("scale", String((7 * rough) / sm));
        };

        render();
        window.addEventListener("resize", render);

        // On load: the logo comes in.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".mu-intro__logo", { autoAlpha: 0, duration: 0.9 })
          .from(".mu-intro__hint", { autoAlpha: 0, y: 8, duration: 0.6 }, "-=0.3");

        // The play-out, in shares of PLAY_SECONDS.
        const out = gsap
          .timeline({ paused: true, defaults: { ease: "none" }, onComplete: done })
          .to(".mu-intro__hint", { autoAlpha: 0, duration: 0.06 }, 0)
          // The wordmark fades; the scribble moves to the centre and grows.
          .to(".mu-intro__text", { autoAlpha: 0, duration: 0.16, ease: "power1.out" }, 0)
          .to(state, { centre: 1, duration: 0.3, ease: "power2.inOut", onUpdate: render }, 0)
          // The paper tears along the scribble.
          .to(".mu-intro__svg", { "--tear-shadow": 1, duration: 0.06 }, 0.3)
          .to(state, { open: 1, duration: 0.22, ease: "power1.inOut", onUpdate: render }, 0.3)
          // The tear grows until the hero fills the screen.
          .to(state, { grow: 1, duration: 0.42, ease: "power3.in", onUpdate: render }, 0.52)
          .to(".mu-intro__veil", { autoAlpha: 0, duration: 0.06 }, 0.94);
        out.duration(PLAY_SECONDS);

        // The first scroll gesture plays it out, once.
        let touchY: number | null = null;
        const play = () => {
          if (out.progress() > 0) return;
          window.scrollTo(0, 0);
          out.play();
          unlisten();
        };
        const onWheel = (e: WheelEvent) => {
          if (e.deltaY > 0) play();
        };
        const onTouchStart = (e: TouchEvent) => {
          touchY = e.touches[0]?.clientY ?? null;
        };
        const onTouchMove = (e: TouchEvent) => {
          const y = e.touches[0]?.clientY;
          if (touchY !== null && y !== undefined && touchY - y > 8) play();
        };
        const onKey = (e: KeyboardEvent) => {
          if (SCROLL_KEYS.has(e.key)) play();
        };
        const unlisten = () => {
          window.removeEventListener("wheel", onWheel);
          window.removeEventListener("touchstart", onTouchStart);
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("keydown", onKey);
        };
        window.addEventListener("wheel", onWheel, { passive: true });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("keydown", onKey);

        return () => {
          unlisten();
          window.removeEventListener("resize", render);
          out.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="mu-intro mu-intro--loading" ref={root}>
      <noscript>
        <style>{".mu-intro__veil{display:none}html{overflow:auto!important}"}</style>
      </noscript>
      {children}
      <div className="mu-intro__veil" aria-hidden="true">
        <svg className="mu-intro__svg" width="100%" height="100%" focusable="false">
          <defs>
            {/* Torn edges: the hole's outline pushed about by fractal noise. */}
            <filter id="muTornPaper" filterUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
              <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="3" seed="3" />
              <feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="muTornFibre" filterUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
              <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="2" seed="9" />
              <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            {/* The logo PNG split in two, in its own pixels: the scribble and the wordmark. */}
            <clipPath id="muClipMark" clipPathUnits="userSpaceOnUse">
              <rect x="0" y="0" width={SPLIT_X} height={LOGO.h} />
            </clipPath>
            <clipPath id="muClipText" clipPathUnits="userSpaceOnUse">
              <rect x={SPLIT_X} y="0" width={LOGO.w - SPLIT_X} height={LOGO.h} />
            </clipPath>
            <mask id="muPaperMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fff" />
              <g className="mu-intro__xform--mark">
                <path className="mu-intro__hole mu-intro__hole--paper" d={SCRIBBLE} filter="url(#muTornPaper)" />
              </g>
            </mask>
            <mask id="muFibreMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fff" />
              <g className="mu-intro__xform--mark">
                <path className="mu-intro__hole mu-intro__hole--fibre" d={SCRIBBLE} filter="url(#muTornFibre)" />
              </g>
            </mask>
          </defs>
          <rect className="mu-intro__fibre" width="100%" height="100%" mask="url(#muFibreMask)" />
          <g mask="url(#muPaperMask)">
            <rect className="mu-intro__paper" width="100%" height="100%" />
            <g className="mu-intro__xform--text">
              <image
                className="mu-intro__logo mu-intro__text"
                href={LOGO_URL}
                width={LOGO.w}
                height={LOGO.h}
                clipPath="url(#muClipText)"
              />
            </g>
            <g className="mu-intro__xform--mark">
              <image className="mu-intro__logo" href={LOGO_URL} width={LOGO.w} height={LOGO.h} clipPath="url(#muClipMark)" />
            </g>
          </g>
        </svg>
        <p className="mu-intro__hint">
          <span>Scroll</span>
          <span className="mu-intro__hint-line" />
        </p>
      </div>
    </section>
  );
}
