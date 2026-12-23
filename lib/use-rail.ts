"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useRail({ distance = 0.82, maxDistance = 700 }: { distance?: number; maxDistance?: number } = {}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const update = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 3);
    setCanScrollNext(el.scrollLeft < max - 3);
  }, []);

  const scrollBy = useCallback(
    (dir: number) => {
      const el = railRef.current;
      if (!el) return;
      el.scrollBy({ left: dir * Math.min(el.clientWidth * distance, maxDistance), behavior: "smooth" });
    },
    [distance, maxDistance],
  );

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const frame = window.requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("load", update);
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(el);
    Array.from(el.children).forEach((child) => resizeObserver.observe(child));
    const mutationObserver = new MutationObserver(() => {
      Array.from(el.children).forEach((child) => resizeObserver.observe(child));
      update();
    });
    mutationObserver.observe(el, { childList: true, subtree: true });
    return () => {
      window.cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("load", update);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [update]);

  return { railRef, canScrollPrev, canScrollNext, scrollBy, update };
}
