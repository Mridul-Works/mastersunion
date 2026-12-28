'use client';

// Logo intro for /v1. A white sheet of paper shows the Masters' Union logo in
// its own colours. The logo stays where it is; scrolling tears the paper open
// along the strokes of its scribble mark (the ink splits and the hero shows
// through the zigzag), and the tear grows until the paper is gone and the
// homepage hero fills the screen.
// The hero (children) and the intro share one sticky, one-screen stage; the
// section's extra height is the scroll distance. With reduced motion the
// intro is not shown and the hero sits at the top as usual.
// The veil is one SVG in screen pixels: a white paper rect and an off-white
// fibre rect, each masked by the scribble path drawn as a thick stroke (the
// paper's hole a little wider, so a ragged fibre rim shows at the edge), with
// fractal-noise displacement for the torn edge. The logo image and the masks
// share one transform (logo pixel units to screen), set in render() below.
// Styles: app/styles/v1/mu-intro.css. The site header is hidden while the
// intro plays.
import { useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "@/app/styles/v1/mu-intro.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LOGO_URL = "https://mastersunion.org/__l5e/assets-v1/06a0b1e4-f51c-47f5-a699-b9acc4792bcb/mu-logo-dark.png";
const LOGO = { w: 1484, h: 300 };

// The scribble's centre line, in the logo PNG's pixels (measured from a 4x
// render): it zigzags from the top right down to the bottom left. Its strokes
// are about 30px thick; INK is a little more, so the tear clears the ink.
const SCRIBBLE =
  "M197.5 16.3L51 71L191 72.5L16 121L221 139L32.5 164L188 197L45 210L190 203L41 281";
const INK = 34;

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export default function MuIntro({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current!;
        const html = document.documentElement;
        html.classList.add("mu-intro-on");

        const groups = el.querySelectorAll<SVGGElement>(".mu-intro__xform");
        const paperHole = el.querySelector<SVGPathElement>(".mu-intro__hole--paper")!;
        const fibreHole = el.querySelector<SVGPathElement>(".mu-intro__hole--fibre")!;
        const noise = {
          paper: el.querySelector<SVGFETurbulenceElement>("#muTornPaper feTurbulence")!,
          paperShift: el.querySelector<SVGFEDisplacementMapElement>("#muTornPaper feDisplacementMap")!,
          fibre: el.querySelector<SVGFETurbulenceElement>("#muTornFibre feTurbulence")!,
          fibreShift: el.querySelector<SVGFEDisplacementMapElement>("#muTornFibre feDisplacementMap")!,
        };

        // open: the tear's width as a share of the ink. grow: the tear widening
        // past the screen.
        const state = { open: 0, grow: 0 };

        const render = () => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          // The whole logo, centred and still: 78% of the width, at most 640px.
          const s = Math.min(vw * 0.78, 640) / LOGO.w;
          const t = `translate(${vw / 2 - (LOGO.w / 2) * s} ${vh / 2 - (LOGO.h / 2) * s}) scale(${s})`;
          groups.forEach((g) => g.setAttribute("transform", t));

          // Opens to just past the ink, then widens until it covers the screen
          // (from the scribble, the far corner can be a whole diagonal away).
          const cover = (Math.hypot(vw, vh) * 2.2) / s;
          const width = state.open * INK + state.grow * cover;
          paperHole.setAttribute("stroke-width", String(width));
          // The fibre rim: thin, at most about 9px a side on screen.
          fibreHole.setAttribute("stroke-width", String(Math.max(0, width - Math.min(width * 0.14 + 2, 18 / s))));

          // The torn edge, sized on screen (the filters work in logo pixels):
          // fine teeth while the tear is small, coarser as it grows.
          const rough = 1 + width * s * 0.012;
          noise.paper.setAttribute("baseFrequency", String(s / (6 * rough)));
          noise.paperShift.setAttribute("scale", String((5 * rough) / s));
          noise.fibre.setAttribute("baseFrequency", String(s / (4 * rough)));
          noise.fibreShift.setAttribute("scale", String((7 * rough) / s));
        };

        render();
        window.addEventListener("resize", render);

        // On load: the logo comes in.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".mu-intro__logo", { autoAlpha: 0, duration: 0.9 })
          .from(".mu-intro__hint", { autoAlpha: 0, y: 8, duration: 0.6 }, "-=0.3");

        // On scroll, across the section.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              onUpdate: (self) => html.classList.toggle("mu-intro-on", self.progress < 0.9),
            },
          })
          .to(".mu-intro__hint", { autoAlpha: 0, duration: 0.06 }, 0)
          // The logo stays put; the paper tears along the scribble.
          .to(".mu-intro__svg", { "--tear-shadow": 1, duration: 0.08 }, 0.04)
          .to(state, { open: 1, duration: 0.36, ease: "power1.inOut", onUpdate: render }, 0.04)
          // The tear grows until the hero fills the screen.
          .to(state, { grow: 1, duration: 0.52, ease: "power3.in", onUpdate: render }, 0.44)
          .to(".mu-intro__svg", { autoAlpha: 0, duration: 0.04 }, 0.96);

        return () => {
          window.removeEventListener("resize", render);
          html.classList.remove("mu-intro-on");
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="mu-intro" ref={root}>
      <noscript>
        <style>{".mu-intro__veil{display:none}"}</style>
      </noscript>
      <div className="mu-intro__stage">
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
              <mask id="muPaperMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <rect width="100%" height="100%" fill="#fff" />
                <g className="mu-intro__xform">
                  <path className="mu-intro__hole mu-intro__hole--paper" d={SCRIBBLE} filter="url(#muTornPaper)" />
                </g>
              </mask>
              <mask id="muFibreMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <rect width="100%" height="100%" fill="#fff" />
                <g className="mu-intro__xform">
                  <path className="mu-intro__hole mu-intro__hole--fibre" d={SCRIBBLE} filter="url(#muTornFibre)" />
                </g>
              </mask>
            </defs>
            <rect className="mu-intro__fibre" width="100%" height="100%" mask="url(#muFibreMask)" />
            <g mask="url(#muPaperMask)">
              <rect className="mu-intro__paper" width="100%" height="100%" />
              <g className="mu-intro__xform">
                <image className="mu-intro__logo" href={LOGO_URL} width={LOGO.w} height={LOGO.h} />
              </g>
            </g>
          </svg>
          <p className="mu-intro__hint">
            <span>Scroll</span>
            <span className="mu-intro__hint-line" />
          </p>
        </div>
      </div>
    </section>
  );
}
