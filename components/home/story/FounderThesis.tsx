"use client";

/*
 * Chapter 02: why Masters' Union exists. The founder's line, revealed word by word as the
 * reader scrolls (scroll-scrubbed-word-reveal). The visible words are aria-hidden; the
 * heading carries the full sentence for screen readers.
 */

import { useRef } from "react";
import { ChapterEyebrow } from "@/components/home/story/ChapterShell";
import { breakpoints, useScrollScene } from "@/lib/motion";

const founderPhoto = "/__l5e/assets-v1/6495cfde-896d-4a76-83a1-4576ad81b69e/founder-pratham.webp";

const lead = "If education was working, we wouldn't have built";
const accent = "Masters' Union.";
const sentence = `${lead} ${accent}`;

const words = [
  ...lead.split(" ").map((text) => ({ text, accent: false })),
  ...accent.split(" ").map((text) => ({ text, accent: true })),
];

export function FounderThesis() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useScrollScene(rootRef, ({ gsap, ScrollTrigger, reduced }) => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (reduced || !root || !stage) return;
    const spans = Array.from(root.querySelectorAll<HTMLElement>(".thesis__word"));
    const attribution = root.querySelector<HTMLElement>(".thesis__attribution");
    const count = spans.length;

    const paint = (progress: number) => {
      // The last 15% of the range holds the finished sentence before it scrolls away.
      const reveal = Math.min(1, progress / 0.85);
      spans.forEach((span, index) => {
        const local = Math.min(1, Math.max(0, reveal * count - index));
        span.style.setProperty("--word-progress", local.toFixed(3));
      });
      if (attribution) attribution.style.setProperty("--word-progress", reveal >= 1 ? "1" : "0");
    };

    paint(0);
    const mm = gsap.matchMedia();
    mm.add(breakpoints.desktop, () => {
      ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: "+=120%",
        pin: true,
        scrub: true,
        onUpdate: (self) => paint(self.progress),
      });
    });
    mm.add(breakpoints.belowDesktop, () => {
      ScrollTrigger.create({
        trigger: stage,
        start: "top 75%",
        end: "bottom 45%",
        scrub: true,
        onUpdate: (self) => paint(self.progress),
      });
    });
    return () => {
      spans.forEach((span) => span.style.removeProperty("--word-progress"));
      attribution?.style.removeProperty("--word-progress");
    };
  });

  return (
    <section ref={rootRef} id="why" aria-labelledby="why-title" className="story-chapter thesis">
      <div ref={stageRef} className="thesis__stage">
        <div className="story-chapter__inner thesis__inner">
          <ChapterEyebrow id="why" />
          <h2 id="why-title" className="thesis__quote">
            <span className="story-sr-only">{sentence}</span>
            <span aria-hidden className="thesis__words">
              <span className="thesis__mark">&ldquo;</span>
              {words.map((word, index) => (
                <span key={index} className={word.accent ? "thesis__word thesis__word--accent" : "thesis__word"}>
                  {word.text}{" "}
                </span>
              ))}
            </span>
          </h2>
          <div className="thesis__attribution">
            <img src={founderPhoto} alt="" loading="lazy" decoding="async" className="thesis__photo" />
            <div>
              <p className="thesis__name">Pratham Mittal</p>
              <p className="thesis__role">Founder, Masters&apos; Union</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
