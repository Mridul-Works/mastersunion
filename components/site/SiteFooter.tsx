"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createLucideIcon, type LucideIcon } from "lucide-react";

// Brand icons are not in lucide-react 1.x, so they are rebuilt from the same path data.
const Linkedin = createLucideIcon("linkedin", [
  ["path", { key: "a", d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }],
  ["rect", { key: "b", width: "4", height: "12", x: "2", y: "9" }],
  ["circle", { key: "c", cx: "4", cy: "4", r: "2" }],
]);
const Instagram = createLucideIcon("instagram", [
  ["rect", { key: "a", width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5" }],
  ["path", { key: "b", d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }],
  ["line", { key: "c", x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5" }],
]);
const Youtube = createLucideIcon("youtube", [
  [
    "path",
    {
      key: "a",
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
    },
  ],
  ["path", { key: "b", d: "m10 15 5-3-5-3z" }],
]);
const Twitter = createLucideIcon("twitter", [
  [
    "path",
    {
      d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
    },
  ],
]);

const logoUrl = "/__l5e/assets-v1/781a08eb-5a0a-4f3d-9ea4-4eb8f27ff761/mu-logo-light.png";

type LenisWindow = Window & { __lenis?: { scrollTo: (target: number, options?: { duration?: number }) => void } | null };

// Smooth-scrolls to a section id (through Lenis when it is running), or to the top.
function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  const lenis = (window as LenisWindow).__lenis;
  if (id === "top") {
    if (lenis?.scrollTo) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const top = window.scrollY + target.getBoundingClientRect().top - 12;
  if (lenis?.scrollTo) lenis.scrollTo(top, { duration: 1.2 });
  else window.scrollTo({ top, behavior: "smooth" });
}

type FooterLinkItem = { label: string; to?: string; hash?: string; href?: string };

const footerLinkClass = "footer-nav__link";

function FooterColumn({ title, links }: { title: string; links: FooterLinkItem[] }) {
  const pathname = usePathname();
  return (
    <div className="footer-nav__column">
      <p className="footer-nav__heading">{title}</p>
      <ul className="footer-nav__list">
        {links.map((link) => (
          <li key={`${link.to ?? link.href}-${link.label}`}>
            {link.href ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                {link.label}
              </a>
            ) : (
              <Link
                href={link.hash ? `${link.to}#${link.hash}` : (link.to ?? "/")}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  if (link.hash && pathname === link.to && document.getElementById(link.hash)) {
                    event.preventDefault();
                    scrollToSection(link.hash);
                  }
                }}
                className={footerLinkClass}
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const socialLinks: { Icon: LucideIcon; label: string; href: string }[] = [
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/masters.union/" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/school/mastersunion/" },
  { Icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@MastersUnion" },
  { Icon: Twitter, label: "X", href: "https://twitter.com/themastersunion" },
];

export function SiteFooter({ schoolBand = true }: { schoolBand?: boolean } = {}) {
  return (
    <>
      {/* TODO(port): schoolBand (source component ZA) renders the programme school band. It only
          shows on programme pages and returns null on the homepage, so it is not ported yet.
          The prop is accepted but has no effect. */}
      <footer className="site-footer home-section-rule footer-main">
        <div className="footer-main__inner">
          <div className="footer-main__grid">
            <div className="footer-brand">
              <img
                decoding="async"
                loading="lazy"
                src={logoUrl}
                alt="Masters' Union"
                className="footer-brand__logo"
              />
              <p className="footer-brand__address">
                Masters&apos; Union, DLF Cyberpark, Phase III
                <br />
                Gurugram 122002, Haryana, India
                <br />
                <a href="mailto:info@mastersunion.org" className="footer-brand__link">
                  info@mastersunion.org
                </a>
                <br />
                <a href="https://mastersunionuniversity.org" className="footer-brand__link" />
              </p>
              <div className="footer-social">
                {socialLinks.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="footer-social__link"
                  >
                    <Icon className="footer-social__icon" />
                  </a>
                ))}
              </div>
              <div className="footer-brand__accreditations">
                <p className="footer-brand__accreditations-title">
                  Accreditations &amp; Memberships
                </p>
                <img
                  decoding="async"
                  loading="lazy"
                  src="/media/accreditations/brands.webp"
                  alt="Masters' Union accreditations and memberships"
                  className="footer-brand__accreditations-logo"
                />
              </div>
            </div>
            <FooterColumn
              title="Programmes"
              links={[
                { label: "Undergraduate", to: "/", hash: "programs" },
                { label: "Postgraduate", to: "/", hash: "programs" },
                { label: "Executive", to: "/", hash: "programs" },
                { label: "Family Business", to: "/", hash: "programs" },
                { label: "Immersions", to: "/", hash: "programs" },
                { label: "Executive Coaching", to: "/", hash: "programs" },
              ]}
            />
            <FooterColumn
              title="Campus"
              links={[
                { label: "Faculty", to: "/faculty" },
                { label: "Startups & Ventures", to: "/student-entrepreneurship" },
                { label: "Food Lab", href: "https://foodlab.mastersunion.org/" },
                { label: "MU Ventures", to: "/mu-ventures" },
                { label: "Life at MU", to: "/experience-mastersunion" },
              ]}
            />
            <FooterColumn
              title="Connect"
              links={[
                { label: "Admissions & Events", to: "/events" },
                { label: "News & Media", to: "/news-and-media" },
                { label: "Newsletters & Publications", to: "/reports-and-publications" },
                { label: "About Masters' Union", to: "/about-us" },
              ]}
            />
          </div>
          <div className="footer-legal">
            <span className="footer-legal__copyright">© 2026 Masters&apos; Union University</span>
            <div className="footer-legal__links">
              <Link href="/privacy-policy" className="footer-legal__link">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="footer-legal__link">
                Terms &amp; Conditions
              </Link>
              <Link href="/cookie-policy" className="footer-legal__link">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
