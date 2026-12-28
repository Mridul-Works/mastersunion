'use client';

// Breather band between the hero and Ten Things: the four figures that used
// to sit at the foot of the hero, on white, with room around them. Each figure
// counts up once, the first time the band scrolls into view (not with reduced
// motion). The full value is in the markup, so it reads right before hydration.
import { useEffect, useRef } from "react";
import { HERO_PROOF } from "@/data/home/hero-proof";

export default function HeroProof() {
  const listRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const figures = Array.from(list.querySelectorAll<HTMLElement>("[data-to]"));
    const write = (el: HTMLElement, value: number) => {
      el.textContent = `${el.dataset.pre ?? ""}${value}${el.dataset.post ?? ""}`;
    };
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1800);
          const eased = 1 - Math.pow(1 - p, 3);
          figures.forEach((el) => write(el, Math.round(Number(el.dataset.to) * eased)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(list);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero-proof" aria-label="Masters' Union in numbers">
      <div className="hero-proof__inner">
        <dl ref={listRef} className="hero-proof__list">
          {HERO_PROOF.map((item) => (
            <div key={item.label} className="hero-proof__item">
              <dt className="hero-proof__label">{item.label}</dt>
              <dd className="hero-proof__figure" data-to={item.to} data-pre={item.pre} data-post={item.post}>
                {item.pre}
                {item.to}
                {item.post}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
