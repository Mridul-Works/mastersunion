"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const Chev = () => (
  <svg className="mm__chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M2 3.75 5 6.75 8 3.75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// the phone menu: the same four destinations as the desktop bar
const MENU = [
  { label: "Programmes", href: "https://mastersunion.org/#programs" },
  { label: "Faculty", href: "https://mastersunion.org/faculty" },
  { label: "Student Life", href: "https://mastersunion.org/experience-mastersunion" },
  { label: "About", href: "https://mastersunion.org/about-us" },
];
const APPLY_URL = "https://mastersunion.org/applications_center";
const LOGO_URL = "https://mastersunion.org/__l5e/assets-v1/06a0b1e4-f51c-47f5-a699-b9acc4792bcb/mu-logo-dark.png";

/** Ported from tetr-mu (components/Header.tsx). MU's site-top: dark announcement bar + the header pill (wide at the top, glass pill once you scroll). */
export default function SiteHeader() {
  const topRef = useRef<HTMLDivElement>(null);
  const hdrRef = useRef<HTMLElement>(null);
  const [annOpen, setAnnOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // the phone menu closes on Escape, on a tap outside it, and when the screen grows past the burger
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: PointerEvent) => { if (!hdrRef.current?.contains(e.target as Node)) close(); };
    const wide = matchMedia("(min-width: 900px)");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  useEffect(() => {
    const top = topRef.current!, hdr = hdrRef.current!;
    let last = window.scrollY, down = 0, up = 0, condensed = false, dark = false, hidden = false, raf = 0;
    const ann = () => (top.querySelector(".announce") as HTMLElement | null)?.offsetHeight ?? 0;
    const setAnn = () => top.style.setProperty("--ann-h", `${ann()}px`);
    setAnn();
    const heroEnd = () => {
      const h = document.getElementById("hero");
      return h ? h.getBoundingClientRect().bottom + window.scrollY - 70 : 600;
    };
    const tick = () => {
      raf = 0;
      const y = window.scrollY, d = y - last;
      last = y;
      top.classList.toggle("is-scrolled", y > 40);
      if (y < 24) hdr.classList.add("is-top");
      else if (y > 56) hdr.classList.remove("is-top");
      let want = condensed;
      if (y <= heroEnd()) { down = up = 0; want = false; }
      else {
        if (d > 0) { down += d; up = 0; } else if (d < 0) { up -= d; down = 0; }
        if (down >= 24) want = true; else if (up >= 24) want = false;
      }
      if (want !== condensed) { condensed = want; hdr.classList.toggle("is-condensed", condensed); }
      // dark look while the pill's middle sits over a section marked data-header-tone="dark"
      const pill = hdr.querySelector("[data-pill]")!.getBoundingClientRect();
      const probe = pill.top + pill.height / 2;
      const v = Array.from(document.querySelectorAll('[data-header-tone="dark"]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      if (v !== dark) { dark = v; hdr.classList.toggle("is-dark", dark); }
      // slide the whole bar up while #ten-things fills the screen, back down once it is left
      const tt = document.getElementById("ten-things")?.getBoundingClientRect();
      const h = !!tt && tt.top <= 1 && tt.bottom > 1;
      if (h !== hidden) {
        hidden = h;
        top.classList.toggle("is-hidden", hidden);
        if (hidden) setMenuOpen(false);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onResize = () => { setAnn(); onScroll(); };
    hdr.classList.add("no-anim");
    tick();
    requestAnimationFrame(() => requestAnimationFrame(() => hdr.classList.remove("no-anim")));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [annOpen]);

  return (
    <div className="site-top" ref={topRef}>
      {annOpen && (
        <div className="announce" role="region" aria-label="Announcement">
          <p className="announce__text">
            <span>Meet the Masters&apos; Union team at an upcoming open house.</span>{" "}
            <a href="https://mastersunion.org/events" className="announce__link">See events</a>
          </p>
          <button type="button" className="announce__close" aria-label="Dismiss announcement" onClick={() => setAnnOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      )}
      <header className="site-header is-top" ref={hdrRef}>
        <div className="site-header__pill" data-pill>
          <span className="site-header__solo glass" aria-hidden="true"><span className="glass__tint" /></span>
          <Link href="/" className="site-header__logo" aria-label="Masters' Union, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_URL} alt="" />
          </Link>
          <nav className="site-header__nav" aria-label="Primary">
            <ul role="list" className="site-header__links">
              <li><button type="button" className="site-header__link mm__trigger">Programmes<Chev /></button></li>
              <li><a className="site-header__link" href={MENU[1].href}>Faculty</a></li>
              <li><a className="site-header__link" href={MENU[2].href}>Student Life</a></li>
              <li><button type="button" className="site-header__link mm__trigger">About<Chev /></button></li>
            </ul>
          </nav>
          <div className="site-header__actions">
            <a href={APPLY_URL} className="btn btn--primary btn--light site-header__apply"><span className="btn__label">Apply</span></a>
            <button type="button" className="site-header__burger" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mnav" onClick={() => setMenuOpen((v) => !v)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path className="burger__bars" d="M4 8.5h16M4 15.5h16" />
                <path className="burger__x" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav id="mnav" className="mnav" aria-label="Menu" hidden={!menuOpen}>
            <ul role="list">
              {MENU.map((m) => (
                <li key={m.label}>
                  <a href={m.href} onClick={() => setMenuOpen(false)}>
                    {m.label}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                  </a>
                </li>
              ))}
              <li className="mnav__apply"><a href={APPLY_URL} onClick={() => setMenuOpen(false)}>Apply</a></li>
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
}
