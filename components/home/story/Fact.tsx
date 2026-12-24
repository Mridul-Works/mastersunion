"use client";

import { useRef } from "react";
import { getFact, type FactKey } from "@/data/home/facts";
import { motionTokens, useScrollScene } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FactProps = {
  k: FactKey;
  size?: "sm" | "md" | "lg";
  /** Count the number up from zero the first time it scrolls into view. */
  countUp?: boolean;
  /** Show the source (and cohort) under the label, linked when the source has a URL. */
  showSource?: boolean;
  className?: string;
};

const NUMBER = /\d[\d,]*(?:\.\d+)?/;

/** One stat, read from data/home/facts.ts. Every number in the story renders through this. */
export function Fact({
  k,
  size = "md",
  countUp = false,
  showSource = false,
  className,
}: FactProps) {
  const fact = getFact(k);
  const rootRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useScrollScene(rootRef, ({ gsap, ScrollTrigger, reduced }) => {
    const el = valueRef.current;
    const root = rootRef.current;
    const match = fact.display.match(NUMBER);
    // "<1 hr" would count up through "<0 hr": only count values that start with a number or currency.
    if (!countUp || reduced || !el || !root || !match || /[<>~]/.test(fact.display.slice(0, match.index))) return;
    const raw = match[0];
    const target = Number(raw.replace(/,/g, ""));
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const grouped = raw.includes(",");
    const [before, after] = [
      fact.display.slice(0, match.index),
      fact.display.slice((match.index ?? 0) + raw.length),
    ];
    const state = { v: 0 };
    const format = (v: number) =>
      before +
      (grouped ? Math.round(v).toLocaleString("en-IN") : v.toFixed(decimals)) +
      after;
    // A fact inside a hidden tab panel has no layout; it must wait until it is shown
    // (the panel switch calls ScrollTrigger.refresh) instead of counting up unseen.
    const visible = () => root.getClientRects().length > 0;
    el.textContent = format(0);
    let done = false;
    // Killing a trigger inside a ScrollTrigger callback can make the refresh loop skip the
    // next trigger, so it is killed on the next tick instead.
    const finish = (self: { kill: () => void }) => {
      done = true;
      gsap.delayedCall(0, () => self.kill());
    };
    const play = (self: { kill: () => void }) => {
      if (done || !visible()) return;
      finish(self);
      gsap.to(state, {
        v: target,
        duration: motionTokens.countUp,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = format(state.v);
        },
        onComplete: () => {
          el.textContent = fact.display;
        },
      });
    };
    ScrollTrigger.create({
      trigger: root,
      start: "top 85%",
      // A refresh can move the trigger so the reader lands inside its range from below.
      onEnter: play,
      onEnterBack: play,
      onRefresh: (self) => {
        // Already scrolled past it when it became visible: show the final value.
        if (!done && visible() && self.scroll() > self.end) {
          el.textContent = fact.display;
          finish(self);
        }
      },
    });
    return () => {
      el.textContent = fact.display;
    };
  });

  return (
    <div
      ref={rootRef}
      className={cn("story-fact", `story-fact--${size}`, className)}
    >
      {/* The animated value is hidden from screen readers; the real value is always in the label. */}
      <span ref={valueRef} className="story-fact__value" aria-hidden>
        {fact.display}
      </span>
      <span className="story-fact__label">
        <span className="story-sr-only">{fact.display} </span>
        {fact.label}
      </span>
      {showSource && (
        <span className="story-fact__source">
          {fact.cohort ? `${fact.cohort} · ` : null}
          {fact.source.href ? (
            <a href={fact.source.href} target="_blank" rel="noreferrer">
              {fact.source.label}
            </a>
          ) : (
            fact.source.label
          )}
        </span>
      )}
    </div>
  );
}
