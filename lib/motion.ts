"use client";

/*
 * One motion system for the homepage story. Every scroll-linked animation goes through
 * useScrollScene (GSAP + ScrollTrigger, loaded on the client only) and these tokens.
 * Providers.tsx keeps ScrollTrigger in step with Lenis.
 */

import { useEffect, type DependencyList, type RefObject } from "react";
import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

export const motionTokens = {
  /** The house wipe, shared with the old Ten Things and Student Life decks. */
  wipeEase: "cubic-bezier(0.7, 0, 0.2, 1)",
  wipeDuration: 0.9,
  revealEase: "power3.out",
  revealDuration: 0.75,
  stagger: 0.055,
  countUp: 1.2,
} as const;

export const breakpoints = {
  desktop: "(min-width: 1024px)",
  belowDesktop: "(max-width: 1023.98px)",
  mobile: "(max-width: 767.98px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

export type Gsap = typeof GsapType;
export type ScrollTriggerStatic = typeof ScrollTriggerType;

let loaded: Promise<{ gsap: Gsap; ScrollTrigger: ScrollTriggerStatic }> | null = null;

/** Loads GSAP and registers ScrollTrigger once. Client only. */
export function loadGsap() {
  if (!loaded) {
    loaded = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, stModule]) => {
      const gsap = gsapModule.gsap ?? gsapModule.default;
      const ScrollTrigger = stModule.ScrollTrigger ?? stModule.default;
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  }
  return loaded;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(breakpoints.reducedMotion).matches;
}

export type SceneContext = {
  gsap: Gsap;
  ScrollTrigger: ScrollTriggerStatic;
  scope: HTMLElement;
  reduced: boolean;
};

/**
 * Runs `setup` inside a gsap.context scoped to `scope`, after GSAP has loaded.
 * Everything created in it (tweens, ScrollTriggers, matchMedia) is reverted on unmount
 * or when `deps` change. Return a function from `setup` for extra cleanup.
 */
export function useScrollScene(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: SceneContext) => void | (() => void),
  deps: DependencyList = [],
) {
  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      const root = scope.current;
      if (cancelled || !root) return;
      let extra: void | (() => void);
      const ctx = gsap.context(() => {
        extra = setup({ gsap, ScrollTrigger, scope: root, reduced: prefersReducedMotion() });
      }, root);
      revert = () => {
        if (typeof extra === "function") extra();
        ctx.revert();
      };
    });
    return () => {
      cancelled = true;
      revert?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
