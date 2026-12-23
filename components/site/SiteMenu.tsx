"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  groupedLinks,
  isExternalHref,
  menuSections,
  schoolGroups,
  schoolImage,
  schoolObjectPosition,
  schoolSlugs,
  utilityLinks,
  type NavLink,
  type NavLinkGroup,
} from "@/data/site-nav";

export interface SiteMenuProps {
  open: boolean;
  onClose: () => void;
  logoUrl: string;
}

interface DrillTarget {
  kind: "school" | "qualification";
  title: string;
}

interface MenuTab {
  label: string;
  blurb?: string;
  photo?: string;
  mobilePhoto?: string;
  href?: string;
  groups?: NavLinkGroup[];
}

interface LenisControl {
  stop(): void;
  start(): void;
}

const menuTabs: MenuTab[] = menuSections;
// Tabs that open a list of groups (the link-only tabs go in the footer).
const sectionTabs = menuTabs.filter((tab) => tab.groups);
const footerLinkTabs = menuTabs.filter((tab) => !tab.groups && tab.href);

function externalLinkProps(href: string): { target?: string; rel?: string } {
  return isExternalHref(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

// Source: `mt` (SectionNav chunk line 2019)
function schoolPagePath(title: string): string | undefined {
  const slugs: Record<string, string> = schoolSlugs;
  return title in slugs ? `/${slugs[title]}` : undefined;
}

export function SiteMenu({ open, onClose, logoUrl }: SiteMenuProps) {
  const [activeLabel, setActiveLabel] = useState("Academics");
  const [drill, setDrill] = useState<DrillTarget | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const activeTab = sectionTabs.find((tab) => tab.label === activeLabel) ?? sectionTabs[0];

  // Lock page scroll, pause smooth scroll and close on Escape or on a resize to desktop.
  useEffect(() => {
    if (!open) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const lenis = (window as Window & { __lenis?: LenisControl }).__lenis;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.dataset.unionMenuOpen = "true";
    lenis?.stop();
    dialogRef.current?.querySelector<HTMLElement>('[aria-label="Close menu"]')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      delete document.body.dataset.unionMenuOpen;
      lenis?.start();
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  // Reset the drill-down when the tab or the open state changes (adjusted during render).
  const [drillScope, setDrillScope] = useState({ activeLabel, open });
  if (drillScope.activeLabel !== activeLabel || drillScope.open !== open) {
    setDrillScope({ activeLabel, open });
    setDrill(null);
  }

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [activeLabel, drill]);

  if (!open || typeof document === "undefined" || !activeTab) return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="home-dark union-m-menu"
    >
      <div className="union-m-head">
        <Link href="/" onClick={onClose} aria-label="Masters' Union home">
          <img
            src={logoUrl}
            alt="Masters' Union"
            width={142}
            height={28}
            loading="eager"
            decoding="async"
            className="site-menu__logo"
          />
        </Link>
        <Button variant="ghost" size="icon" aria-label="Close menu" onClick={onClose} className="union-m-close">
          <X className="site-menu__close-icon" />
        </Button>
      </div>
      <nav className="union-m-tabs" role="tablist" aria-label="Menu sections">
        {sectionTabs.map((tab) => (
          <Button
            key={tab.label}
            variant="ghost"
            role="tab"
            aria-selected={activeTab.label === tab.label}
            onClick={() => setActiveLabel(tab.label)}
            className="union-m-tab"
          >
            {tab.label}
          </Button>
        ))}
      </nav>
      <div ref={bodyRef} className="union-m-body" data-native-scroll={true} data-lenis-prevent={true}>
        {drill && activeTab.label === "Academics" ? (
          <DrillView drill={drill} onBack={() => setDrill(null)} close={onClose} />
        ) : (
          <>
            <div
              className="union-m-hero"
              data-banner={activeTab.mobilePhoto ? "" : undefined}
              aria-hidden="true"
            >
              <img src={activeTab.mobilePhoto ?? activeTab.photo ?? schoolImage(activeTab.label)} alt="" decoding="async" />
            </div>
            <h2 className="union-m-title">{activeTab.label}</h2>
            {activeTab.blurb ? <p className="union-m-blurb">{activeTab.blurb}</p> : null}
            {activeTab.label === "Academics" ? (
              <>
                <p className="union-m-eyebrow">Our schools</p>
                <SchoolsList onOpen={setDrill} />
                <p className="union-m-eyebrow">Browse by qualification</p>
                <QualificationsList onOpen={setDrill} />
              </>
            ) : (
              activeTab.groups?.map((group) => (
                <section key={group.title} className="union-m-group">
                  {(activeTab.groups?.length ?? 0) > 1 ? <h3>{group.title}</h3> : null}
                  {group.links.map((link) => (
                    <MenuLink key={link.label} link={link} close={onClose} />
                  ))}
                </section>
              ))
            )}
            <p className="union-m-eyebrow">Also explore</p>
            <div className="union-m-utility">
              {utilityLinks.map((link) => (
                <a key={link.label} href={link.href} {...externalLinkProps(link.href)} onClick={onClose}>
                  {link.label}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
      <nav className="union-m-foot" aria-label="Quick links">
        {footerLinkTabs.map((tab) => (
          <a key={tab.label} href={tab.href} {...externalLinkProps(tab.href ?? "/")} onClick={onClose}>
            {tab.label}
            {isExternalHref(tab.href ?? "") ? <ArrowUpRight className="site-menu__footer-icon" /> : null}
          </a>
        ))}
      </nav>
    </div>,
    document.body,
  );
}

function MenuLink({ link, close }: { link: { label: string; href?: string }; close: () => void }) {
  if (link.href) {
    return (
      <a href={link.href} {...externalLinkProps(link.href)} onClick={close} className="union-m-link">
        <span>{link.label}</span>
        <ArrowUpRight className="site-menu__link-icon" />
      </a>
    );
  }
  return (
    <span className="union-m-link site-menu__link--unavailable">
      <span>{link.label}</span>
      <span className="union-m-soon">Soon</span>
    </span>
  );
}

function SchoolsList({ onOpen }: { onOpen: (target: DrillTarget) => void }) {
  return (
    <div className="union-m-schools">
      {schoolGroups().map((school) => {
        const count = school.subGroups.reduce((total, group) => total + group.links.length, 0);
        return (
          <button
            key={school.title}
            type="button"
            onClick={() => onOpen({ kind: "school", title: school.title })}
            className="union-m-school"
          >
            <span className="union-m-school-thumb" aria-hidden="true">
              <img
                src={schoolImage(school.title)}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ objectPosition: schoolObjectPosition(school.title) }}
              />
            </span>
            <span className="union-m-school-text">
              <span className="union-m-school-name">{school.title}</span>
              <span className="union-m-school-meta">
                {count} programme{count === 1 ? "" : "s"}
              </span>
            </span>
            <ChevronRight className="site-menu__chevron" />
          </button>
        );
      })}
    </div>
  );
}

function QualificationsList({ onOpen }: { onOpen: (target: DrillTarget) => void }) {
  return (
    <div className="union-m-quals">
      {groupedLinks("qualification").map((group) => (
        <button
          key={group.title}
          type="button"
          onClick={() => onOpen({ kind: "qualification", title: group.title })}
          className="union-m-qual"
        >
          <span>{group.title}</span>
          <span className="union-m-count">{group.links.length}</span>
          <ChevronRight className="site-menu__chevron" />
        </button>
      ))}
    </div>
  );
}

function Disclosure({ group, defaultOpen, close }: { group: NavLinkGroup; defaultOpen: boolean; close: () => void }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <section className="union-m-disclosure" data-open={isOpen || undefined}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
        className="union-m-disclosure-head"
      >
        <span>{group.title}</span>
        <span className="union-m-count">{group.links.length}</span>
        <ChevronDown className="site-menu__chevron" />
      </button>
      {isOpen ? (
        <div className="union-m-disclosure-body">
          {group.links.map((link) => (
            <MenuLink key={`${link.label}-${link.href}`} link={link} close={close} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function DrillView({ drill, onBack, close }: { drill: DrillTarget; onBack: () => void; close: () => void }) {
  const isSchool = drill.kind === "school";
  const groups: NavLinkGroup[] = isSchool
    ? (schoolGroups().find((school) => school.title === drill.title)?.subGroups ?? [])
    : groupedLinks("qualification")
        .filter((group) => group.title === drill.title)
        .map((group) => ({ title: group.title, links: group.links }));
  const schoolHref = isSchool ? schoolPagePath(drill.title) : undefined;
  const count = groups.reduce((total, group) => total + group.links.length, 0);
  return (
    <div className="union-m-drill">
      <Button variant="ghost" onClick={onBack} className="union-m-back">
        <ChevronLeft className="site-menu__chevron" />
        {" Academics"}
      </Button>
      <p className="union-m-eyebrow">
        {isSchool ? "School" : "Qualification"} · {count} programme{count === 1 ? "" : "s"}
      </p>
      <h2 className="union-m-drill-title">{drill.title}</h2>
      {schoolHref ? (
        <a href={schoolHref} onClick={close} className="union-m-schoolcta">
          <span>Visit the school page</span>
          <ArrowUpRight className="site-menu__link-icon" />
        </a>
      ) : null}
      {groups.length > 1 ? (
        <div className="union-m-disclosures">
          {groups.map((group, index) => (
            <Disclosure key={group.title} group={group} defaultOpen={index === 0} close={close} />
          ))}
        </div>
      ) : (
        <div className="union-m-flat">
          {groups[0]?.links.map((link: NavLink) => (
            <MenuLink key={`${link.label}-${link.href}`} link={link} close={close} />
          ))}
        </div>
      )}
    </div>
  );
}
