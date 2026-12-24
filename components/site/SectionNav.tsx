"use client";

import { trackCta } from "@/lib/leads";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ApplyWidgetDialog } from "@/components/site/ApplyWidgetDialog";
import { ChatNavButton } from "@/components/site/ChatNavButton";
import {
  QuickLinksMenu,
  navBarClass,
  navProgressClass,
  navRevealClass,
  navShadowClass,
  navVisibilityClass,
  useNavReady,
} from "@/components/site/QuickLinksMenu";
import { SiteMenu } from "@/components/site/SiteMenu";
import { Button } from "@/components/ui/button";
import { findProgramme, muLogoDarkUrl, muLogoLightUrl, schoolName } from "@/data/site-nav";
import { fetchProgramStatus, fetchVisitorCountry, pickProgramId } from "@/lib/server-fns";

export { schoolName };

export interface SectionNavItem {
  id: string;
  label: string;
  href?: string;
}

export interface SectionNavLink {
  label: string;
  href: string;
}

export interface SectionNavProps {
  items: SectionNavItem[];
  applyHref?: string;
  applyLabel?: string;
  extraLinks?: SectionNavLink[];
  darkTheme?: boolean;
  showApply?: boolean;
  showOnMobile?: boolean;
  siteMenu?: boolean;
  siteBar?: boolean;
}

interface ProgramWidgetConfig {
  listings: string[];
  widget?: RegExp;
  waitlist?: { india: RegExp; global: RegExp };
  globalTitle?: string;
}

interface ProgramOption {
  id?: string;
  idInr?: string;
  idRow?: string;
}

interface ProgramStatus {
  isOpen?: boolean;
  applyOptions?: ProgramOption[];
  waitlistOptions?: ProgramOption[];
  globalName?: string | null;
  name?: string | null;
  round?: string | null;
  cohort?: string | null;
  deadline?: string | null;
}

interface LenisInstance {
  stop(): void;
  start(): void;
  scrollTo?: (target: number, options?: { duration?: number }) => void;
}

// Visitor country: a country code, or null when unknown.
// Source: SectionNav chunk lines 1881-2014 (`Qe`, `et`, `tt`, `nt`, `rt`, `it`).
const timezoneCountries = new Set(["Asia/Kolkata", "Asia/Calcutta"]);

function normaliseCountry(code: unknown): string | null {
  if (typeof code !== "string") return null;
  const upper = code.trim().toUpperCase();
  return upper && upper !== "XX" && /^[A-Z]{2}$/.test(upper) ? upper : null;
}

// TODO(port): geo lookup stubbed. The source requests a Cloudflare trace from
// mastersunionv3.lovable.app here. Resolving null leaves the server and timezone fallbacks.
async function fetchGeoCountry(): Promise<string | null> {
  return null;
}

function timezoneCountry(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return zone && timezoneCountries.has(zone) ? "IN" : null;
  } catch {
    return null;
  }
}

function useVisitorCountry(): { country: string | null; ready: boolean } {
  const { data, isPending } = useQuery({
    queryKey: ["visitor-country"],
    queryFn: async () => {
      const [navCountry, geoCountry] = await Promise.all([
        fetchVisitorCountry().catch(() => null),
        fetchGeoCountry(),
      ]);
      return geoCountry ?? normaliseCountry(navCountry) ?? timezoneCountry();
    },
    staleTime: Infinity,
    retry: false,
  });
  return isPending ? { country: null, ready: false } : { country: data ?? null, ready: true };
}

export function useCountry(): string | null {
  return useVisitorCountry().country;
}

// Source: `ct`, `lt` (SectionNav chunk lines 1974-1983)
function normaliseProgramPath(path: string): string {
  const trimmed = path.trim().replace(/[?#].*$/, "").replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function programWidgetConfig(path: string): ProgramWidgetConfig | undefined {
  return st[normaliseProgramPath(path)];
}

// Source: `ut` (SectionNav chunk lines 1984-2011)
function useProgramApplicationStatus() {
  const pathname = usePathname();
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const { data, isPending } = useQuery({
    queryKey: ["program-application-status", slug],
    queryFn: () => fetchProgramStatus(slug),
    staleTime: 300000,
    enabled: !!slug,
  });
  const { country, ready } = useVisitorCountry();
  const status = data as ProgramStatus | undefined;
  const applyOption = status?.isOpen ? status.applyOptions?.[0] : undefined;
  const applyWidgetId = applyOption && ready ? (pickProgramId(applyOption, country) ?? null) : null;
  const waitlistOption = applyOption ? undefined : status?.waitlistOptions?.[0];
  const waitlistWidgetId = waitlistOption && ready ? (pickProgramId(waitlistOption, country) ?? null) : null;
  const option = applyOption ?? waitlistOption;
  const activeWidgetId = applyWidgetId ?? waitlistWidgetId;
  const globalTitle =
    option?.idRow && activeWidgetId === option.idRow && option.idRow !== option.idInr
      ? programWidgetConfig(`/${slug}`)?.globalTitle
      : undefined;
  return {
    widgetId: applyWidgetId,
    isOpen: !!applyWidgetId,
    waitlistWidgetId,
    isLoading: !!slug && (isPending || !ready),
    title: globalTitle ?? findProgramme(`/${slug}`)?.name ?? status?.globalName ?? status?.name ?? null,
    round: status?.round ?? null,
    cohort: status?.cohort ?? null,
    deadline: status?.deadline ?? null,
  };
}

// Source: `dt` (SectionNav chunk line 2012). Exported for other modules.
export function titleCase(value: string | null | undefined): string | null {
  return value ? value.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase()) : null;
}

// Source: `$` (SectionNav chunk lines 2355-2366)
export function scrollToSection(target: string): void {
  if (typeof window === "undefined") return;
  const lenis = getLenis();
  if (target === "top") {
    lenis?.scrollTo ? lenis.scrollTo(0, { duration: 1.2 }) : window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const element = document.getElementById(target);
  if (!element) return;
  const top = window.scrollY + element.getBoundingClientRect().top - 12;
  lenis?.scrollTo ? lenis.scrollTo(top, { duration: 1.2 }) : window.scrollTo({ top, behavior: "smooth" });
}

function getLenis(): LenisInstance | undefined {
  return (window as Window & { __lenis?: LenisInstance }).__lenis;
}

// Source: `xt` (SectionNav chunk lines 2367-2394)
function useNavScrollState(): { scrolled: boolean; progress: number } {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return { scrolled, progress };
}

// Source: `St` (SectionNav chunk lines 2395-2416)
function useActiveSection(
  ids: string[],
  lastClickRef: RefObject<number>,
): [string | null, (id: string) => void] {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join("|");
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lastClickRef.current) return;
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setActiveId(best.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
  return [activeId, setActiveId];
}

// Source: `Ct` (SectionNav chunk lines 2417-2429). Empty until mounted, so SSR and the
// first client render match.
function useClock(): string {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount-only sync with the browser clock so SSR and the first client render match
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now
    ? `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })} · ${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false })}`
    : "";
}

const at = `(?:\\s*-?\\s*(?:apply now|application))?`,
  Y = (e: string) => RegExp(`^${e}${at}\\s*$`, `i`),
  ot = /^PGD GM\s+Join the wait\s*-?\s*list\s*$/i,
  X = /^PGD GM\s+Global\s+Join the wait\s*-?\s*list\s*$/i,
  st: Record<string, ProgramWidgetConfig> = {
    "/ug-technology-and-business-management": { listings: [`UG-TBM26`, `UG-2026`], widget: Y(`UG TBM`) },
    "/ug-psychology-and-marketing": {
      listings: [`ug-programme-in-psychology-and-marketing`],
      widget: Y(`UG P&M`),
    },
    "/ug-finance-and-economics": { listings: [`ug-programme-in-finance-and-economics`], widget: Y(`UG FNE`) },
    "/ug-data-science-and-artificial-intelligence": { listings: [`UG-DSAI26`], widget: Y(`UG DSAI`) },
    "/ug-computer-science-and-ai": { listings: [`UG-DSAI26`], widget: Y(`UG CS&AI`) },
    "/ug-robotics-and-ai": { listings: [`UG-DSAI26`], widget: Y(`UG Programme in Robotics & AI`) },
    "/ug-bioscience": { listings: [`UG-DSAI26`], widget: Y(`UG Biosciences?`) },
    "/pgd-technology-and-business-management": { listings: [`pgp-tbm-2026`] },
    "/pgd-human-resources-organisation-strategy": { listings: [`PGP-HR&OS26`] },
    "/pgd-sports-management-gaming": { listings: [`PGP-SBM`], widget: Y(`PGP SMG`) },
    "/pgp-sustainability-and-business-management": { listings: [`PGP-SBM26`] },
    "/pgp-in-applied-ai-and-agentic-systems": { listings: [`PGP-AI26`] },
    "/masters-in-ai": { listings: [`PGP-AI26`] },
    "/pgd-rise-general-management": {
      listings: [`PGP-GM-26`],
      widget: Y(`PGP Rise GM\\s*(?:\\(Global\\))?`),
      waitlist: { india: ot, global: X },
      globalTitle: `PGP Rise: General Management (Global)`,
    },
    "/pgd-rise-general-management-global": {
      listings: [`PGP-Global-26`, `PGP-GM-26`],
      widget: Y(`PGP Rise GM\\s*\\(Global\\)`),
      waitlist: { india: X, global: X },
    },
    "/pgd-in-capital-markets-and-trading": { listings: [`CMT-IN`], widget: Y(`CMT`) },
    "/pgp-us-capital-markets-and-trading": {
      listings: [`PGP-CMTUS`, `PGP-CMTIN`],
      widget: RegExp(`^PGP in (?:US )?Capital Markets & Trading${at}(?:\\s*\\((?:IN|US)\\))?\\s*$`, `i`),
    },
    "/pgc-in-entrepreneurship-business-acceleration": { listings: [`PGP-EBA26`] },
    "/executive-leadership-ai-and-gcc-transformation": { listings: [`PGP-AI-GCC`] },
    "/bloomberg": { listings: [`BERP-26`] },
    "/d2c-brand-bootcamp": { listings: [`D2C-Brand`], widget: Y(`D2C`) },
    "/pgp-rise-owners-and-promoters-management": { listings: [`PGP-OPM`], widget: Y(`PGP Rise OPM`) },
    "/executive-presence-programme": {
      listings: [`EPPS-US26`, `Executive Presence and Public Speaking`],
      widget: Y(`Exec Presence(?: US)?`),
    },
  };


export function SectionNav({
  items,
  applyHref = "#apply",
  applyLabel = "Apply Now",
  extraLinks = [],
  darkTheme,
  showApply = true,
  showOnMobile = false,
  siteMenu = false,
  siteBar = false,
}: SectionNavProps) {
  const { scrolled, progress } = useNavScrollState();
  const navReady = useNavReady();
  const lastClickRef = useRef<number>(0);
  const [activeId, setActiveId] = useActiveSection(
    items.map((item) => item.id),
    lastClickRef,
  );
  const clock = useClock();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const scrollToId = useCallback(
    (id: string) => {
      lastClickRef.current = Date.now() + 1400;
      setActiveId(id);
      scrollToSection(id);
    },
    [setActiveId],
  );
  const { widgetId, title } = useProgramApplicationStatus();
  const [applyOpen, setApplyOpen] = useState(false);
  const logoUrl = darkTheme ? muLogoLightUrl : muLogoDarkUrl;

  return (
    <header
      data-site-bottomnav={siteBar ? "" : undefined}
      data-page-bottom-nav={siteBar ? undefined : ""}
      className={`homepage-tablet-nav section-nav__frame ${showOnMobile ? "section-nav__frame--shown-on-mobile" : "section-nav__frame--hidden-on-mobile"} ${siteBar ? "section-nav__frame--site-bar" : ""} ${navRevealClass} ${navVisibilityClass(navReady || menuOpen)}`}
    >
      <div
        className={`${navBarClass} quick-links-nav-shell section-nav__bar ` + (scrolled ? navShadowClass : "section-nav__bar--top")}
      >
        <span aria-hidden={true} className={navProgressClass} style={{ transform: `scaleX(${progress})` }} />
        <div className="quick-links-nav-left section-nav__left">
          <Link href="/" className="section-nav__home-link" aria-label="Masters' Union home">
            <img
              decoding="async"
              loading="eager"
              src={logoUrl}
              alt="Masters' Union"
              className="section-nav__logo"
            />
            <span className="section-nav__divider" />
            <span className="section-nav__clock">
              {clock}
            </span>
          </Link>
          <nav
            aria-label="Sections"
            className="section-nav__links"
          >
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                onClick={(event) => {
                  if (!item.href) {
                    event.preventDefault();
                    scrollToId(item.id);
                  }
                }}
                className={
                  `section-nav__link ` +
                  (!item.href && activeId === item.id ? "section-nav__link--active" : "section-nav__link--idle")
                }
              >
                {item.label}
              </a>
            ))}
            {extraLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="section-nav__extra-link"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <QuickLinksMenu />
        <div className="section-nav__actions">
          <ChatNavButton />
          {items.length || siteMenu ? (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Sections menu"
              className="section-nav__menu-button"
            >
              <span aria-hidden={true} className="section-nav__menu-icon">
                {menuOpen ? "✕" : "☰"}
              </span>
              Menu
            </Button>
          ) : null}
          {showApply && (
            <a
              href={applyHref}
              onClick={(event) => {
                trackCta("nav-primary", { label: applyLabel });
                if (widgetId) {
                  event.preventDefault();
                  setApplyOpen(true);
                  return;
                }
                if (applyHref.startsWith("#")) {
                  event.preventDefault();
                  scrollToSection(applyHref.slice(1));
                }
              }}
              className="cta-gradient-pill home-nav-apply group section-nav__apply"
            >
              {applyLabel}
              <span className="home-nav-apply-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          )}
        </div>
      </div>
      <ApplyWidgetDialog
        widgetId={applyOpen ? widgetId : null}
        title={title ?? null}
        onClose={() => setApplyOpen(false)}
      />
      {menuOpen && !siteMenu ? (
        <nav
          aria-label="Sections"
          data-native-scroll={true}
          className="section-nav__sheet"
        >
          {[
            ...items.map((item) => ({
              key: item.id,
              label: item.label,
              id: item.href ? undefined : item.id,
              href: item.href,
            })),
            ...extraLinks.map((link) => ({ key: link.href, label: link.label, id: undefined, href: link.href })),
          ].map((entry) => (
            <a
              key={entry.key}
              href={entry.href ?? `#${entry.id}`}
              onClick={(event) => {
                setMenuOpen(false);
                if (entry.id) {
                  event.preventDefault();
                  scrollToId(entry.id);
                }
              }}
              className={
                `section-nav__sheet-link ` +
                (entry.id && activeId === entry.id ? "section-nav__sheet-link--active" : "section-nav__sheet-link--idle")
              }
            >
              {entry.label}
            </a>
          ))}
        </nav>
      ) : null}
      {siteMenu ? <SiteMenu open={menuOpen} onClose={closeMenu} logoUrl={logoUrl} /> : null}
    </header>
  );
}
