"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type Lenis from "lenis";

import { SiteChrome } from "@/components/site/SiteChrome";
import { loadGsap } from "@/lib/motion";
import { PersonaProvider } from "@/lib/persona";

type LenisWindow = Window & { __lenis?: Lenis | null };

function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches)
      return;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let removeTick: (() => void) | null = null;
    let cancelled = false;
    (async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;
      lenis = new LenisCtor({
        autoResize: true,
        prevent: (node) => !!(node as Element).closest('[role="dialog"], [data-native-scroll]'),
        allowNestedScroll: true,
        duration: 1.4,
        smoothWheel: true,
        wheelMultiplier: 0.6,
        touchMultiplier: 0.8,
        easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      });
      (window as LenisWindow).__lenis = lenis;
      lenis.on("scroll", () => window.dispatchEvent(new Event("nav:scroll")));
      window.dispatchEvent(new CustomEvent("lenis:ready", { detail: lenis }));
      // GSAP's ticker drives Lenis, and every Lenis scroll updates ScrollTrigger, so pinned
      // and scrubbed story chapters move in the same frame as the smooth scroll.
      const { gsap, ScrollTrigger } = await loadGsap();
      // The cleanup below has already destroyed Lenis if we were cancelled meanwhile.
      if (cancelled) return;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      removeTick = () => {
        if (tick) gsap.ticker.remove(tick);
      };
      ScrollTrigger.refresh();
    })();
    return () => {
      cancelled = true;
      removeTick?.();
      try {
        lenis?.destroy?.();
      } catch {}
      (window as LenisWindow).__lenis = null;
    };
  }, []);

  return <>{children}</>;
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll>
        <PersonaProvider>
          {children}
          {/* SiteChrome reads the pathname; the boundary keeps dynamic routes from suspending the whole layout. */}
          <Suspense fallback={null}>
            <SiteChrome />
          </Suspense>
        </PersonaProvider>
      </SmoothScroll>
    </QueryClientProvider>
  );
}
