"use client";

import { Suspense, useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type Lenis from "lenis";

import { SiteChrome } from "@/components/site/SiteChrome";

type LenisWindow = Window & { __lenis?: Lenis | null };

function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches)
      return;
    let lenis: Lenis | null = null;
    let frame = 0;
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
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    })();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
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
        {children}
        {/* SiteChrome reads the pathname; the boundary keeps dynamic routes from suspending the whole layout. */}
        <Suspense fallback={null}>
          <SiteChrome />
        </Suspense>
      </SmoothScroll>
    </QueryClientProvider>
  );
}
