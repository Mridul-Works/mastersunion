"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navBarClass, navProgressClass } from "@/components/site/QuickLinksMenu";

type ProgrammeMode = "school" | "qualification";

type UnionProgramme = {
  id: number;
  name: string;
  school?: string;
  category: string;
  href: string;
  hidden?: boolean;
  canonical?: boolean;
  aliases?: string[];
};

type NavLink = { label: string; href?: string };

type NavGroup = { title: string; links: NavLink[] };

type ProgrammeCategory = { title: string; links: NavLink[] };

type ProgrammeSchoolGroup = {
  title: string;
  subGroups: { title: string; links: NavLink[] }[];
};

type UnionSection = {
  label: string;
  blurb?: string;
  photo?: string;
  mobilePhoto?: string;
  href?: string;
  groups?: NavGroup[];
};

type BarBox = {
  top: number;
  left: number;
  width: number;
  paddingLeft: string;
  paddingRight: string;
};

type LenisWindow = Window & { __lenis?: { start: () => void; stop: () => void } | null };

const programmeSchools = [`School of Business`, `School of Emerging Technologies`, `School of Family Businesses`];
const [schoolBusiness, schoolEmergingTechnologies, schoolFamilyBusinesses] = programmeSchools;

const unionProgrammes: UnionProgramme[] = [
    {
      id: 1,
      name: `BBA - Technology & Business Management`,
      school: schoolBusiness,
      category: `Undergraduate`,
      href: `/ug-technology-and-business-management`,
    },
    {
      id: 2,
      name: `BBA - Marketing & Psychology`,
      school: schoolBusiness,
      category: `Undergraduate`,
      href: `/ug-psychology-and-marketing`,
    },
    {
      id: 4,
      name: `BBA - Finance & Economics`,
      school: schoolBusiness,
      category: `Undergraduate`,
      href: `/ug-finance-and-economics`,
    },
    {
      id: 5,
      name: `BBA - Design & AI`,
      school: schoolBusiness,
      category: `Undergraduate`,
      href: `https://muds.mastersunion.org/`,
      hidden: true,
    },
    {
      id: 3,
      name: `B.Tech - Data Science & AI`,
      school: schoolEmergingTechnologies,
      category: `Undergraduate`,
      href: `/ug-data-science-and-artificial-intelligence`,
    },
    {
      id: 6,
      name: `B.Tech - Robotics & AI`,
      school: schoolEmergingTechnologies,
      category: `Undergraduate`,
      href: `/ug-robotics-and-ai`,
    },
    {
      id: 7,
      name: `B.Tech - Computer Science & AI`,
      school: schoolEmergingTechnologies,
      category: `Undergraduate`,
      href: `/ug-computer-science-and-ai`,
    },
    { id: 8, name: `B.Tech - Biotechnology`, school: schoolEmergingTechnologies, category: `Undergraduate`, href: `/ug-bioscience` },
    {
      id: 12,
      name: `MBA - Tech & Business Management`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `/pgd-technology-and-business-management`,
    },
    {
      id: 13,
      name: `MBA (Finance)* with CFA Pathway`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `https://mba-in-finance.mastersunion.org/`,
    },
    {
      id: 11,
      name: `PG Diploma - Tech & Business Management`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `/pgd-technology-and-business-management`,
      canonical: true,
    },
    {
      id: 14,
      name: `PG Diploma - HR and Organisation Strategy`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `/pgd-human-resources-organisation-strategy`,
    },
    {
      id: 15,
      name: `PG Diploma - Sports Management and Gaming`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `/pgd-sports-management-gaming`,
    },
    {
      id: 18,
      name: `PG Diploma - Sustainability & Business Management`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `/pgp-sustainability-and-business-management`,
    },
    {
      id: 19,
      name: `PG Diploma - Four Nations`,
      school: schoolBusiness,
      category: `Postgraduate`,
      href: `https://fournationsmba.mastersunion.org/`,
    },
    {
      id: 16,
      name: `Masters in AI`,
      school: schoolEmergingTechnologies,
      category: `Postgraduate`,
      href: `/masters-in-ai`,
      hidden: true,
    },
    {
      id: 35,
      name: `Masters in Applied AI`,
      school: schoolEmergingTechnologies,
      category: `Postgraduate`,
      href: `/masters-in-applied-ai`,
      hidden: true,
    },
    {
      id: 20,
      name: `PG Diploma - Rise General Management`,
      school: schoolBusiness,
      category: `Executive`,
      href: `/pgd-rise-general-management`,
    },
    {
      id: 21,
      name: `PG Diploma - Capital Markets & Trading`,
      school: schoolBusiness,
      category: `Executive`,
      href: `/pgd-in-capital-markets-and-trading`,
    },
    {
      id: 22,
      name: `PG Program - US Capital Markets & Trading`,
      school: schoolBusiness,
      category: `Executive`,
      href: `/pgp-us-capital-markets-and-trading`,
    },
    {
      id: 23,
      name: `PG Program - Entrepreneurship & Business Acceleration`,
      school: schoolBusiness,
      category: `Executive`,
      href: `/pgc-in-entrepreneurship-business-acceleration`,
    },
    {
      id: 26,
      name: `Bloomberg Equity Research Bootcamp`,
      school: schoolBusiness,
      category: `Bootcamp`,
      href: `/bloomberg`,
      hidden: true,
    },
    {
      id: 31,
      name: `D2C Brand Bootcamp`,
      school: schoolBusiness,
      category: `Bootcamp`,
      href: `/d2c-brand-bootcamp`,
      hidden: true,
    },
    {
      id: 27,
      name: `PG Program - Owners & Promoters Management`,
      school: schoolFamilyBusinesses,
      category: `Family Business`,
      href: `/pgp-rise-owners-and-promoters-management`,
    },
    {
      id: 28,
      name: `PG Program in Entrepreneurship & Business Acceleration`,
      school: schoolFamilyBusinesses,
      category: `Family Business`,
      href: `/pgc-in-entrepreneurship-business-acceleration`,
      canonical: true,
    },
    {
      id: 29,
      name: `PGP Bharat`,
      school: schoolBusiness,
      category: `Travel-Based`,
      href: `/pgc-bharat-immersion-driven-programme`,
    },
    {
      id: 30,
      name: `Bharat Summer Fellowship`,
      school: schoolBusiness,
      category: `Travel-Based`,
      href: `https://mastersunion.org/bharat-summer-fellowship-immersion-driven-programme`,
      hidden: true,
    },
    {
      id: 32,
      name: `Coaching in Executive Presence & Public Speaking`,
      school: schoolBusiness,
      category: `1:1 Executive Coaching`,
      href: `https://executivepresence.mastersunion.org`,
      aliases: [`/executive-presence-programme`],
    },
    { id: 33, name: `Enterprise Education`, school: schoolBusiness, category: `Corporate L&D`, href: `/enterprise-home` },
    {
      id: 34,
      name: `AI School for Enterprises`,
      category: `Corporate L&D`,
      href: `https://aischool.mastersunion.org/`,
    },
  ];

function visibleProgrammes(): UnionProgramme[] {
  return unionProgrammes.filter((programme) => !programme.hidden);
}

function programmeCategories(mode: ProgrammeMode): ProgrammeCategory[] {
  const programmes = visibleProgrammes();
  const titles =
    mode === "school" ? programmeSchools : [...new Set(programmes.map((programme) => programme.category))];
  return titles.map((title) => ({
    title,
    links: programmes
      .filter((programme) => (mode === "school" ? programme.school === title : programme.category === title))
      .map((programme) => ({ label: programme.name, href: programme.href })),
  }));
}

function programmeSchoolGroups(): ProgrammeSchoolGroup[] {
  return programmeSchools.map((school) => {
    const programmes = visibleProgrammes().filter((programme) => programme.school === school);
    return {
      title: school,
      subGroups: [...new Set(programmes.map((programme) => programme.category))].map((category) => ({
        title: category,
        links: programmes
          .filter((programme) => programme.category === category)
          .map((programme) => ({ label: programme.name, href: programme.href })),
      })),
    };
  });
}

function isExternalUrl(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function externalLinkProps(href: string): { target?: string; rel?: string } {
  return isExternalUrl(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

const siteOrigin = `https://mastersunion.org`;

const aboutMenuPhoto = `/__l5e/assets-v1/7a2beafc-3a57-4fbe-90ee-89451a3dedc2/about-menu-speaker-v4.webp`;
const aboutMenuPhotoMobile = `/__l5e/assets-v1/153b5bfc-c28d-4c14-bedc-ddb08738882b/about-menu-speaker-mobile-v3.webp`;
const academicsMenuPhoto = `/assets/ch-02-DvY0ecO4.jpg`;
const academicsMenuPhotoMobile = `/__l5e/assets-v1/9b5097df-3d72-4c4a-9718-e85d92c473c8/academics-menu-students-mobile.webp`;
const studentLifeMenuPhoto = `/__l5e/assets-v1/26ada40a-21b1-42cb-a9bf-b208c86dd9f2/student-life-menu-concert.webp`;
const studentLifeMenuPhotoMobile = `/__l5e/assets-v1/4e3464ad-9c3b-4268-9e39-2f590e321b3f/student-life-menu-concert-mobile.webp`;
const innovationMenuPhoto = `/__l5e/assets-v1/bba3a010-7ae7-4f84-8b71-c49aef8a4051/innovation-menu-workshop.webp`;
const innovationMenuPhotoMobile = `/__l5e/assets-v1/ac7dac40-64fa-4ee9-bf50-fb9e80d5b419/innovation-menu-workshop-mobile.webp`;
const campusBuildingImage = `/__l5e/assets-v1/822ab09c-327d-4042-8b78-7154999cdab7/mu-campus-building.png`;
const newsAndMediaImage = `/__l5e/assets-v1/20d408e7-17e1-491f-909c-674fd9b297ef/news-media-hero.webp`;
const hostelImage = `/__l5e/assets-v1/82d8a640-9689-48b8-9ef5-0de3aff26c22/hostel-evening.jpg`;
const lifeAtMuImage = `/__l5e/assets-v1/69d4ac2e-2761-42a9-9714-dab0af2298b5/campus-lunch.webp`;
const campusImage = `/__l5e/assets-v1/aa4ac7fd-cb36-40e7-b519-8c0bae304c93/campus-build.jpg`;
const awardsImage = `/__l5e/assets-v1/f27b2cd0-961b-4d61-a229-49dce2ad8ed6/careers-graduation.webp`;
const schoolBusinessImage = `/__l5e/assets-v1/cb0ea92a-3f57-47ee-99b7-e5e2aaded40f/school-of-business-menu.webp`;
const schoolEmergingTechnologiesImage = `/__l5e/assets-v1/88d7dab2-68eb-478d-9214-763607058f4c/school-emerging-technologies.jpg`;
const schoolFamilyBusinessesImage = `/__l5e/assets-v1/2de84b73-7825-4893-b332-2232ac609c2d/school-of-family-businesses.jpg`;
const corporateLdImage = `/__l5e/assets-v1/9a8bef24-30cb-4644-aa8b-dfab2c9ebba6/corporate-ld-menu.webp`;

const unionSections: UnionSection[] = [
    {
      label: `About Us`,
      blurb: `The story, people and recognition behind a university run by practitioners.`,
      photo: aboutMenuPhoto,
      mobilePhoto: aboutMenuPhotoMobile,
      groups: [
        {
          title: `About us`,
          links: [
            { label: `Our Story`, href: `/about-us` },
            { label: `Sustainability & Impact`, href: `/sustainability` },
            { label: `News & Media`, href: `/news-and-media` },
            { label: `Awards & Accreditations`, href: `/awards-rankings-and-accreditations` },
            { label: `Reports & Publications`, href: `/reports-and-publications` },
            { label: `Jobs`, href: `/jobs` },
          ],
        },
      ],
    },
    {
      label: `Academics`,
      blurb: `Undergraduate, postgraduate, executive and immersion programmes taught by industry leaders.`,
      photo: academicsMenuPhoto,
      mobilePhoto: academicsMenuPhotoMobile,
      groups: programmeCategories(`qualification`),
    },
    {
      label: `Student Life`,
      blurb: `Where you live, learn and build — campus, hostel, clubs and fests.`,
      photo: studentLifeMenuPhoto,
      mobilePhoto: studentLifeMenuPhotoMobile,
      groups: [
        {
          title: `Student Life`,
          links: [
            { label: `Hostel`, href: `${siteOrigin}/hostel` },
            { label: `Campus`, href: `/student-life-campus` },
            { label: `Clubs & Activities`, href: `/student-life-clubs-and-activities` },
            { label: `Life at MU`, href: `/experience-mastersunion` },
            { label: `Alumni Portal`, href: `https://alumni.mastersunion.org/` },
          ],
        },
      ],
    },
    {
      label: `Innovation`,
      blurb: `Student ventures shaping what comes next.`,
      photo: innovationMenuPhoto,
      mobilePhoto: innovationMenuPhotoMobile,
      groups: [
        {
          title: `Innovation`,
          links: [{ label: `Student Entrepreneurship`, href: `/student-entrepreneurship` }],
        },
      ],
    },
    { label: `Faculty`, href: `/faculty` },
    { label: `Events`, href: `/events` },
    { label: `MU Ventures`, href: `https://ventures.mastersunion.org/` },
];

const groupedSections = unionSections.filter((section) => section.groups);

const menuPhotos: Record<string, string> = {
  "Our Story": campusBuildingImage,
  "Experiences at the Union": `/assets/ch-01-CNYri9Eu.jpg`,
  "New Initiatives": `/assets/entrepreneurship-venture-lab-Cf1buVBW.jpg`,
  "News & Media": newsAndMediaImage,
  "Awards & Accreditations": awardsImage,
  "Reports & Publications": `/assets/ch-03-1-AMzRWk.jpg`,
  Hostel: hostelImage,
  Campus: campusImage,
  "Clubs & Activities": `/assets/ch-05-BILU63Ky.jpg`,
  "Life at MU": lifeAtMuImage,
  "Corporate L&D": corporateLdImage,
  "School of Business": schoolBusinessImage,
  "School of Emerging Technologies": schoolEmergingTechnologiesImage,
  "School of Family Businesses": schoolFamilyBusinessesImage,
};

const menuPhotoPositions: Record<string, string> = {
  "School of Family Businesses": `right center`,
  "School of Business": `62% top`,
  "1:1 Executive Coaching": `63% center`,
  Executive: `65% center`,
};

const schoolSlugs: Record<string, string> = {
  "School of Business": `school-of-business`,
  "School of Emerging Technologies": `school-of-emerging-technologies`,
  "School of Family Businesses": `school-of-family-businesses`,
};

function menuPhotoFor(label: string): string {
  return menuPhotos[label] ?? campusBuildingImage;
}

function menuPhotoPosition(label: string): string {
  return menuPhotoPositions[label] ?? "center";
}

function MenuLink({ link, close }: { link: NavLink; close: () => void }) {
  return link.href ? (
    <a href={link.href} {...externalLinkProps(link.href)} onClick={close} className="union-full-link">
      <span>{link.label}</span>
      <ArrowUpRight className="top-bar__menu-icon" />
    </a>
  ) : (
    <span className="union-full-link top-bar__menu-link--muted">
      {link.label}
      <span className="top-bar__menu-note">Coming soon</span>
    </span>
  );
}

function SchoolProgrammeBrowser({ close, onPick }: { close: () => void; onPick: (title: string) => void }) {
  const [mode, setMode] = useState<ProgrammeMode>("school");
  const [selectedTitle, setSelectedTitle] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const categories = programmeCategories(mode);
  const activeCategory = categories.find((category) => category.title === selectedTitle) ?? categories[0];
  const schoolGroup = programmeSchoolGroups().find((group) => group.title === activeCategory?.title);
  const groups =
    mode === "school"
      ? (schoolGroup?.subGroups ?? [])
      : activeCategory
        ? [{ title: activeCategory.title, links: activeCategory.links }]
        : [];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [mode, selectedTitle]);

  useEffect(() => {
    if (activeCategory?.title) onPick(activeCategory.title);
  }, [activeCategory?.title]);

  return (
    <div className="union-programme-browser">
      <div className="union-browse-modes" role="tablist" aria-label="Browse programmes">
        {(["qualification", "school"] as const).map((option) => (
          <Button
            key={option}
            variant="ghost"
            role="tab"
            aria-selected={mode === option}
            className="union-direct-tab"
            onClick={() => {
              setMode(option);
              setSelectedTitle("");
            }}
          >
            By {option === "school" ? "School" : "Qualification"}
          </Button>
        ))}
      </div>
      <div className="union-category-tabs" aria-label={mode === "school" ? "Schools" : "Qualifications"}>
        {categories.map((category) => (
          <Button
            key={category.title}
            variant="ghost"
            aria-pressed={activeCategory?.title === category.title}
            className="union-direct-tab"
            onClick={() => setSelectedTitle(category.title)}
          >
            {category.title}
          </Button>
        ))}
      </div>
      <h2 className="union-full-title">
        {mode === "school" && activeCategory && activeCategory.title in schoolSlugs ? (
          <a
            href={`/${schoolSlugs[activeCategory.title]}`}
            onClick={close}
            className="academics-menu__school-link"
          >
            {activeCategory.title}
            <ArrowUpRight className="academics-menu__school-link-icon" />
          </a>
        ) : (
          activeCategory?.title
        )}
      </h2>
      <div
        ref={scrollRef}
        className="union-programme-scroll"
        data-native-scroll
        data-lenis-prevent
        tabIndex={0}
        role="region"
        aria-label="Programme list"
      >
        {groups.map((group) => (
          <section key={group.title} className="union-qualification-group">
            <h3>{group.title}</h3>
            {group.links.map((link) => (
              <MenuLink key={link.label} link={link} close={close} />
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function UnionTopBar({ logoUrl }: { logoUrl: string }) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [academicsTitle, setAcademicsTitle] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const [barBox, setBarBox] = useState<BarBox | null>(null);

  const measureBar = () => {
    const bar = shellRef.current?.querySelector<HTMLElement>(".union-top-bar");
    const rect = bar?.getBoundingClientRect();
    if (!bar || !rect || rect.width === 0) {
      setBarBox(null);
      return;
    }
    const style = getComputedStyle(bar);
    setBarBox({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      paddingLeft: style.paddingLeft,
      paddingRight: style.paddingRight,
    });
  };

  const openMenu = (label: string) => {
    measureBar();
    setAcademicsTitle("");
    setOpenLabel(label);
  };

  const closeMenu = () => setOpenLabel(null);

  const openSection = groupedSections.find((section) => section.label === openLabel);
  const photo = openSection
    ? openLabel === "Academics" && academicsTitle
      ? menuPhotoFor(academicsTitle)
      : (openSection.photo ?? menuPhotoFor(openLabel ?? ""))
    : "";
  const photoPosition =
    openSection && openLabel === "Academics" && academicsTitle ? menuPhotoPosition(academicsTitle) : "center";

  const isMenuOpen = !!openLabel;
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const lenis = (window as LenisWindow).__lenis;
    // eslint-disable-next-line react-hooks/immutability -- scroll lock is a DOM side effect; document.body is also the portal target
    document.body.style.overflow = "hidden";
    // eslint-disable-next-line react-hooks/immutability -- same DOM side effect as the scroll lock above
    document.body.dataset.unionMenuOpen = "true";
    lenis?.stop();
    menuRef.current?.querySelector<HTMLElement>(`[aria-label="Close menu"]`)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(`a[href], button, [tabindex="0"]`) ?? [],
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first && last) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last && first) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth < 1024) closeMenu();
      else measureBar();
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      delete document.body.dataset.unionMenuOpen;
      lenis?.start();
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isMenuOpen]);

  const renderBar = (isMenu: boolean) => (
    <header
      className={`union-top-bar ${navBarClass}`}
      style={isMenu && barBox ? { paddingLeft: barBox.paddingLeft, paddingRight: barBox.paddingRight } : undefined}
    >
      <span className={navProgressClass} aria-hidden="true" />
      <Link href="/" onClick={closeMenu} aria-label="Masters' Union home" className="union-top-logo">
        <img
          src={logoUrl}
          alt="Masters' Union"
          width={142}
          height={28}
          loading="eager"
          decoding="async"
          className="top-bar__logo-image"
        />
      </Link>
      <nav aria-label={isMenu ? "Menu navigation" : "Main navigation"} className="union-top-links">
        {groupedSections.map((section) => (
          <Button
            key={section.label}
            variant="ghost"
            aria-expanded={openLabel === section.label}
            onClick={() => openMenu(section.label)}
            className="union-top-link"
          >
            {section.label}
          </Button>
        ))}
        <a href="/faculty" onClick={closeMenu} className="union-top-link">
          Faculty
        </a>
        <a href="/events" onClick={closeMenu} className="union-top-link">
          Events
        </a>
      </nav>
      {isMenu ? (
        <Button
          variant="ghost"
          aria-label="Close menu"
          onClick={closeMenu}
          className="union-top-link union-top-toggle"
        >
          Close
          <X aria-hidden="true" className="top-bar__toggle-icon" />
        </Button>
      ) : (
        <Button variant="ghost" onClick={() => openMenu("Academics")} className="union-top-link union-top-toggle">
          Menu
          <span aria-hidden="true" className="union-menu-lines" />
        </Button>
      )}
    </header>
  );

  return (
    <>
      <div ref={shellRef} className="union-top-shell top-bar__shell">
        {renderBar(false)}
      </div>
      {openSection &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${openSection.label} menu`}
            className="home-dark union-full-menu"
          >
            <div className="union-full-photo" aria-hidden="true">
              <img src={photo} alt="" width={1000} height={1400} decoding="async" style={{ objectPosition: photoPosition }} />
              <span />
            </div>
            <div
              className="union-full-top"
              style={barBox ? { top: barBox.top, left: barBox.left, right: "auto", width: barBox.width } : undefined}
            >
              {renderBar(true)}
            </div>
            <div className="union-full-layout">
              <nav className="union-section-rail" aria-label="Menu sections">
                {unionSections.map((section) =>
                  section.groups ? (
                    <Button
                      key={section.label}
                      variant="ghost"
                      aria-pressed={openLabel === section.label}
                      onClick={() => {
                        setAcademicsTitle("");
                        setOpenLabel(section.label);
                      }}
                      className="union-section-link"
                    >
                      {section.label}
                    </Button>
                  ) : (
                    <a
                      key={section.label}
                      href={section.href ?? "/"}
                      {...externalLinkProps(section.href ?? "/")}
                      onClick={closeMenu}
                      className="union-section-link"
                    >
                      {section.label}
                    </a>
                  ),
                )}
              </nav>
              {openSection.label === "Academics" ? (
                <SchoolProgrammeBrowser close={closeMenu} onPick={setAcademicsTitle} />
              ) : (
                <div className="union-other-browser">
                  <h2 className="union-full-title">{openSection.label}</h2>
                  <div className="union-other-links">
                    {openSection.groups?.map((group) => (
                      <section key={group.title}>
                        {openSection.groups && openSection.groups.length > 1 && <h3>{group.title}</h3>}
                        {group.links.map((link) => (
                          <MenuLink key={link.label} link={link} close={closeMenu} />
                        ))}
                      </section>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
