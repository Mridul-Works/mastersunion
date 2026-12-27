// Site footer, matched to the live mastersunion.org homepage footer
// (<footer class="site-footer home-section-rule ...">, read from the rendered
// page on 2026-12-26). Tailwind utilities are replaced by the BEM classes in
// app/styles/site/footer.css. Links and images point at mastersunion.org because
// only "/" exists in this app. The live footer's empty link to
// mastersunionuniversity.org (no text) is left out.
import { inter } from "@/lib/fonts";

const SITE = "https://mastersunion.org";
const LOGO_URL = `${SITE}/__l5e/assets-v1/781a08eb-5a0a-4f3d-9ea4-4eb8f27ff761/mu-logo-light.png`;
const BRANDS_URL = `${SITE}/media/accreditations/brands.webp`;

type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Programmes",
    links: [
      { label: "Undergraduate", href: `${SITE}/#programs` },
      { label: "Postgraduate", href: `${SITE}/#programs` },
      { label: "Executive", href: `${SITE}/#programs` },
      { label: "Family Business", href: `${SITE}/#programs` },
      { label: "Immersions", href: `${SITE}/#programs` },
      { label: "Executive Coaching", href: `${SITE}/#programs` },
    ],
  },
  {
    title: "Campus",
    links: [
      { label: "Faculty", href: `${SITE}/faculty` },
      { label: "Startups & Ventures", href: `${SITE}/student-entrepreneurship` },
      { label: "Food Lab", href: "https://foodlab.mastersunion.org/", external: true },
      { label: "MU Ventures", href: `${SITE}/mu-ventures` },
      { label: "Life at MU", href: `${SITE}/experience-mastersunion` },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Admissions & Events", href: `${SITE}/events` },
      { label: "News & Media", href: `${SITE}/news-and-media` },
      { label: "Newsletters & Publications", href: `${SITE}/reports-and-publications` },
      { label: "About Masters' Union", href: `${SITE}/about-us` },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
  { label: "Terms & Conditions", href: `${SITE}/terms-and-conditions` },
  { label: "Cookie Policy", href: `${SITE}/cookie-policy` },
];

// Lucide icons, as the live footer renders them (24 viewBox, stroke 2).
const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/masters.union/",
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/mastersunion/",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@MastersUnion",
    icon: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
  {
    label: "X",
    href: "https://twitter.com/themastersunion",
    icon: (
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    ),
  },
];

export default function SiteFooter() {
  return (
    <footer className={`site-footer ${inter.variable}`} data-header-tone="dark">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="site-footer__logo" src={LOGO_URL} alt="Masters' Union" loading="lazy" decoding="async" />
            <p className="site-footer__address">
              Masters&apos; Union, DLF Cyberpark, Phase III
              <br />
              Gurugram 122002, Haryana, India
              <br />
              <a href="mailto:info@mastersunion.org" className="site-footer__address-link">
                info@mastersunion.org
              </a>
            </p>
            <div className="site-footer__social">
              {SOCIAL.map(({ label, href, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="site-footer__social-link">
                  <svg className="site-footer__social-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
            <div className="site-footer__accred">
              <p className="site-footer__accred-title">Accreditations &amp; Memberships</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="site-footer__accred-img" src={BRANDS_URL} alt="Masters' Union accreditations and memberships" loading="lazy" decoding="async" />
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title} className="site-footer__col">
              <p className="site-footer__heading">{col.title}</p>
              <ul className="site-footer__list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="site-footer__link" {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer__legal">
          <span className="site-footer__copyright">&copy; 2026 Masters&apos; Union University</span>
          <div className="site-footer__legal-links">
            {LEGAL.map((link) => (
              <a key={link.label} href={link.href} className="site-footer__legal-link">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
