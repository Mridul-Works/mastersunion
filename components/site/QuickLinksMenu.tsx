"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { MessageCircle, Sparkles, X, createLucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  WHATSAPP_URL,
  isAiSummitPath,
  isHomePath,
  isSuppressedButtonClick,
  loadQuickLinksExtras,
} from "@/lib/quick-links";

// Brand icons are not in lucide-react 1.x, so their paths are kept here.
const InstagramIcon = createLucideIcon("instagram", [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }],
]);

const YoutubeIcon = createLucideIcon("youtube", [
  [
    "path",
    {
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4",
    },
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }],
]);

export const navRevealClass = "nav-reveal";
export const navBarClass = "nav-bar";
export const navShadowClass = "nav-bar--scrolled";
export const navProgressClass = "sage-nav-gradient-progress nav-progress-bar";

const REVEAL_SCROLL_PX = 12;
const MENU_NAV_KEYS = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"];

type LenisLike = {
  scroll?: number;
  on?: (event: "scroll", handler: () => void) => void;
  off?: (event: "scroll", handler: () => void) => void;
};

type LenisWindow = Window & { __lenis?: LenisLike };

// True once the page has scrolled past the reveal threshold (Lenis or native scroll).
export function useNavReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lenis: LenisLike | null = null;

    const update = () => {
      frame = 0;
      const scrolled =
        (typeof lenis?.scroll === "number" ? lenis.scroll : window.scrollY) > REVEAL_SCROLL_PX ||
        window.scrollY > REVEAL_SCROLL_PX;
      setReady((prev) => (prev === scrolled ? prev : scrolled));
    };

    const schedule = () => {
      frame ||= window.requestAnimationFrame(update);
    };

    const attach = (instance: LenisLike | undefined) => {
      if (instance?.on && instance !== lenis) {
        lenis?.off?.("scroll", schedule);
        lenis = instance;
        instance.on("scroll", schedule);
        schedule();
      }
    };

    const onLenisReady = (event: Event) => {
      attach((event as CustomEvent<LenisLike | undefined>).detail);
    };

    update();
    attach((window as LenisWindow).__lenis);

    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (!lenis) attach((window as LenisWindow).__lenis);
      update();
      if (attempts >= 20) window.clearInterval(timer);
    }, 250);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("pageshow", schedule);
    window.addEventListener("nav:scroll", schedule);
    window.addEventListener("lenis:ready", onLenisReady);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      window.removeEventListener("nav:scroll", schedule);
      window.removeEventListener("lenis:ready", onLenisReady);
      lenis?.off?.("scroll", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ready;
}

export function navVisibilityClass(visible: boolean): string {
  return visible ? "nav-reveal--shown" : "nav-reveal--hidden";
}

export function QuickLinksMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(() => isSuppressedButtonClick(false, "page-open"));
  const [desktop, setDesktop] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const homepageDesktop = desktop && isHomePath(pathname);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  // Close on route change (adjusted during render, not in an effect).
  const [openPathname, setOpenPathname] = useState(pathname);
  if (openPathname !== pathname) {
    setOpenPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) close();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
      const menu = menuRef.current;
      if (!MENU_NAV_KEYS.includes(event.key) || !menu || !menu.contains(document.activeElement)) return;
      event.preventDefault();
      const items = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]'));
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? items.length - 1
            : (index + (event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
      items[next]?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  if (isAiSummitPath(pathname)) return null;

  const menu = (
    <div
      ref={menuRef}
      className={`quick-links${homepageDesktop ? " quick-links--homepage-desktop" : ""}`}
      data-open={open}
      data-outside={isHomePath(pathname)}
    >
      <div
        id={menuId}
        className="quick-links__fan"
        role="menu"
        aria-label="Quick links"
        aria-hidden={!open}
        inert={!open}
      >
        <Button
          asChild
          variant="reference"
          className="quick-links__action quick-links__action--1"
        >
          <a
            role="menuitem"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
            onClick={() => setTimeout(close, 0)}
          >
            <MessageCircle strokeWidth={1.6} />
          </a>
        </Button>
        <Button
          asChild
          variant="reference"
          className="quick-links__action quick-links__action--2"
        >
          <a
            role="menuitem"
            href="https://www.instagram.com/masters.union/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Instagram"
            title="Instagram"
            onClick={() => setTimeout(close, 0)}
          >
            <InstagramIcon strokeWidth={1.6} />
          </a>
        </Button>
        <Button
          asChild
          variant="reference"
          className="quick-links__action quick-links__action--3"
        >
          <a
            role="menuitem"
            href="https://www.youtube.com/@MastersUnion"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open YouTube"
            title="YouTube"
            onClick={() => setTimeout(close, 0)}
          >
            <YoutubeIcon strokeWidth={1.6} />
          </a>
        </Button>
        <Button
          variant="reference"
          role="menuitem"
          className="quick-links__action quick-links__action--4"
          aria-label="Open AI assistant"
          title="AI assistant"
          onClick={() => {
            void loadQuickLinksExtras();
            close();
          }}
        >
          <Sparkles strokeWidth={1.6} />
        </Button>
      </div>
      <Button
        ref={triggerRef}
        variant="reference"
        className="quick-links__trigger"
        aria-label={open ? "Close quick links" : "Open quick links"}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => {
          if (open) close();
          else setOpen((prev) => isSuppressedButtonClick(prev, "button-click"));
        }}
      >
        {open ? (
          <X strokeWidth={1.8} />
        ) : (
          <svg
            className="quick-links__scribble"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 4.5 17 3.5 6 8.5 18 7.5 6 13 18 12 6.5 17.5 16 16.5 9 20.5" />
          </svg>
        )}
      </Button>
    </div>
  );

  if (homepageDesktop) {
    return (
      <>
        <span className="quick-links quick-links--placeholder" data-outside="true" aria-hidden="true" />
        {createPortal(menu, document.body)}
      </>
    );
  }

  return menu;
}
