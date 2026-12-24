"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";
import { trackCta } from "@/lib/leads";
import { cn } from "@/lib/utils";

export type StoryButtonVariant = "primary" | "outline" | "gradient" | "link";

/** Arrow inside a clipped box: on hover it slides out and a clone slides in (brand pill pattern). */
function SlidingArrow() {
  return (
    <span className="story-btn__arrow" aria-hidden>
      <ArrowUpRight className="story-btn__arrow-main" />
      <ArrowUpRight className="story-btn__arrow-clone" />
    </span>
  );
}

type CommonProps = {
  /** CTA id for lead tracking (lib/leads.ts trackCta). Every story CTA should set one. */
  cta?: string;
  variant?: StoryButtonVariant;
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function storyButtonClass(variant: StoryButtonVariant = "primary", size: "md" | "sm" = "md", className?: string) {
  return cn("story-btn", `story-btn--${variant}`, size === "sm" && "story-btn--sm", className);
}

/** Pill link. External links open in a new tab; hash and internal links use next/link. */
export function StoryLink({
  href,
  external,
  cta,
  onClick,
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  ...rest
}: CommonProps & { href: string; external?: boolean } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">) {
  const classes = storyButtonClass(variant, size, className);
  const track = (event: MouseEvent<HTMLAnchorElement>) => {
    if (cta) trackCta(cta, { href });
    onClick?.(event);
  };
  if (href.startsWith("#")) {
    // In-page chapter links scroll through Lenis, like the section nav, clearing the top bar.
    return (
      <a
        href={href}
        className={classes}
        {...rest}
        onClick={(event) => {
          track(event);
          const target = document.getElementById(href.slice(1));
          if (!target) return;
          event.preventDefault();
          const lenis = (window as Window & { __lenis?: { scrollTo: (el: HTMLElement, o: { offset: number }) => void } | null }).__lenis;
          if (lenis) lenis.scrollTo(target, { offset: -12 });
          else target.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", href);
        }}
      >
        {children}
        {arrow && <SlidingArrow />}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...rest} onClick={track}>
        {children}
        {arrow && <SlidingArrow />}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest} onClick={track}>
      {children}
      {arrow && <SlidingArrow />}
    </Link>
  );
}

export function StoryButton({
  cta,
  onClick,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  type = "button",
  ...rest
}: CommonProps & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">) {
  return (
    <button
      type={type}
      className={storyButtonClass(variant, size, className)}
      {...rest}
      onClick={(event) => {
        if (cta) trackCta(cta);
        onClick?.(event);
      }}
    >
      {children}
      {arrow && <SlidingArrow />}
    </button>
  );
}
