'use client';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/* =========================================================================
   Site navbar. Structure and links follow the live site (mastersunion.org, Dec 2026):
   About Us · Academics · Student Life · Innovation (dropdowns) · Faculty · Events (links) · Apply.
     desktop  a floating glass pill. One dropdown serves every group: it morphs its width and
              height to the group you point at, slides the content left or right, and a caret
              follows the item. Academics has a schools rail that swaps the programme list.
              Scrolling: the bar tightens, hides going down, returns going up; a progress line.
     phones   a full-screen sheet: groups as accordions, Apply pinned at the bottom.
     search   a command palette (the Search button, Ctrl/⌘ K or /) over every programme, school and
              page: type to filter, arrows to move, Enter to go. On phones it opens from the sheet.
     intent   a group opens only when the pointer settles (sweeping across the bar doesn't flash
              menus); the schools rail waits a beat so a diagonal move to a programme doesn't switch.
              The page dims behind an open dropdown.
     keys     Enter/Space or Arrow Down opens a group (Arrow Down moves into it), Esc closes and
              hands focus back, leaving the nav closes it.
   Styles: styles/components/nav.css.
   ========================================================================= */
const M = 'https://mastersunion.org';
const L = 'https://mastersunion.org/__l5e/assets-v1/';
const LOCAL = ['/about-us'];   // pages built in this app
const href = h => (h.startsWith('http') ? h : LOCAL.includes(h) ? h : M + h);

const SCHOOLS = [
  { id: 'business', name: 'School of Business', href: '/school-of-business', groups: [
    ['Undergraduate', [
      ['BBA · Technology & Business Management', '/ug-technology-and-business-management'],
      ['BBA · Marketing', '/ug-psychology-and-marketing'],
      ['BBA · Finance & Economics', '/ug-finance-and-economics']]],
    ['Postgraduate', [
      ['MBA · Tech & Business Management', '/pgd-technology-and-business-management'],
      ['MBA (Finance)* with CFA Pathway', 'https://mba-in-finance.mastersunion.org/'],
      ['PG Diploma · Tech & Business Management', '/pgd-technology-and-business-management'],
      ['PG Diploma · HR & Organisation Strategy', '/pgd-human-resources-organisation-strategy'],
      ['PG Diploma · Sports Management & Gaming', '/pgd-sports-management-gaming'],
      ['PG Diploma · Sustainability & Business Mgmt', '/pgp-sustainability-and-business-management'],
      ['PG Diploma · Four Nations', 'https://fournationsmba.mastersunion.org/']]],
    ['Executive', [
      ['PG Diploma · Rise General Management', '/pgd-rise-general-management'],
      ['PG Diploma · Capital Markets & Trading', '/pgd-in-capital-markets-and-trading'],
      ['PG Program · US Capital Markets & Trading', '/pgp-us-capital-markets-and-trading'],
      ['PG Program · Entrepreneurship & Business Acceleration', '/pgc-in-entrepreneurship-business-acceleration'],
      ['PGP Bharat · travel-based', '/pgc-bharat-immersion-driven-programme']]],
    ['Coaching & L&D', [
      ['Executive Presence & Public Speaking', 'https://executivepresence.mastersunion.org'],
      ['Enterprise Education', '/enterprise-home']]]] },
  { id: 'tech', name: 'School of Engineering & Technology', href: '/school-of-emerging-technologies', groups: [
    ['Undergraduate', [
      ['B.Tech · Data Science & AI', '/ug-data-science-and-artificial-intelligence'],
      ['B.Tech · Robotics & AI', '/ug-robotics-and-ai'],
      ['B.Tech · Computer Science & AI', '/ug-computer-science-and-ai'],
      ['B.Tech · Biotechnology', '/ug-bioscience']]]] },
  { id: 'family', name: 'School of Family Businesses', href: '/school-of-family-businesses', groups: [
    ['Postgraduate', [
      ['PG Program · Owners & Promoters Management', '/pgp-rise-owners-and-promoters-management'],
      ['PG Program · Entrepreneurship & Business Acceleration', '/pgc-in-entrepreneurship-business-acceleration']]]] }
];

const GROUPS = [
  { id: 'about', label: 'About Us', links: [
      ['Our Story', '/about-us'], ['Sustainability & Impact', '/sustainability'], ['News & Media', '/news-and-media'],
      ['Awards & Accreditations', '/awards-rankings-and-accreditations'], ['Reports & Publications', '/reports-and-publications'], ['Jobs', '/jobs']],
    feature: { img: M + '/assets/hero-building-light-Kw_lNmpq.webp', k: 'About', t: 'Our story', href: '/about-us' } },
  { id: 'academics', label: 'Academics' },
  { id: 'life', label: 'Student Life', links: [
      ['Campus', '/student-life-campus'], ['Hostel', '/hostel'], ['Clubs & Activities', '/student-life-clubs-and-activities'],
      ['Life at MU', '/experience-mastersunion'], ['Alumni Portal', 'https://alumni.mastersunion.org/']],
    feature: { img: L + '964eea3f-254f-4143-bd09-1fec937963da/campus-life-gurugram.png', k: 'Student life', t: 'Life at MU', href: '/experience-mastersunion' } },
  { id: 'innovation', label: 'Innovation', links: [
      ['Student Entrepreneurship', '/student-entrepreneurship'], ['MU Ventures', 'https://ventures.mastersunion.org/'],
      ['Food Lab', 'https://foodlab.mastersunion.org/'], ['Campus Radio', '/campus-radio']],
    feature: { img: L + '7d0e6423-61b6-4d80-a31e-963f2745a9b2/entrepreneurship-students.webp', k: 'Innovation', t: 'MU Ventures', href: 'https://ventures.mastersunion.org/' } }
];
const DIRECT = [['Faculty', '/faculty'], ['Events', '/events']];

/* everything the palette can find: schools, programmes (with school · level), pages */
const INDEX = (() => {
  const out = [], seen = new Set();
  const add = (t, h, kind, meta) => { const k = t + '|' + h; if (seen.has(k)) return; seen.add(k); out.push({ t, h: href(h), kind, meta }); };
  SCHOOLS.forEach(s => {
    add(s.name, s.href, 'School', 'Academics');
    s.groups.forEach(([g, items]) => items.forEach(([t, h]) => add(t, h, 'Programme', s.name.replace('School of ', '') + ' · ' + g)));
  });
  GROUPS.forEach(g => g.links && g.links.forEach(([t, h]) => add(t, h, 'Page', g.label)));
  DIRECT.forEach(([t, h]) => add(t, h, 'Page', 'Masters’ Union'));
  return out;
})();
const POPULAR = ['BBA · Technology & Business Management', 'MBA · Tech & Business Management', 'B.Tech · Computer Science & AI',
  'PG Diploma · Capital Markets & Trading', 'Faculty', 'Life at MU', 'MU Ventures'];
const KINDS = [['Programme', 'Programmes'], ['School', 'Schools'], ['Page', 'Pages']];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function Mark({ text, toks }) {
  if (!toks.length) return text;
  const parts = text.split(new RegExp('(' + toks.map(esc).join('|') + ')', 'ig'));
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

function Finder({ onClose }) {
  const [q, setQ] = useState('');
  const [at, setAt] = useState(0);
  const input = useRef(null), list = useRef(null);
  const toks = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);
  const hits = useMemo(() => {
    if (!toks.length) return POPULAR.map(t => INDEX.find(x => x.t === t)).filter(Boolean).map(x => ({ ...x, group: 'Popular' }));
    return INDEX
      .map((x, i) => {
        const hay = (x.t + ' ' + x.meta + ' ' + x.kind).toLowerCase();
        if (!toks.every(t => hay.includes(t))) return null;
        const title = x.t.toLowerCase();
        const score = (title.startsWith(toks[0]) ? 4 : 0) + toks.filter(t => title.includes(t)).length * 2 - i / 1000;
        return { ...x, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40)
      .sort((a, b) => KINDS.findIndex(k => k[0] === a.kind) - KINDS.findIndex(k => k[0] === b.kind))
      .map(x => ({ ...x, group: KINDS.find(k => k[0] === x.kind)[1] }));
  }, [toks]);
  useEffect(() => { setAt(0); }, [q]);
  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { list.current?.querySelector('[data-on="true"]')?.scrollIntoView({ block: 'nearest' }); }, [at]);
  const go = x => { if (x) window.location.href = x.h; };
  const key = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAt(a => (hits.length ? (a + 1) % hits.length : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAt(a => (hits.length ? (a - 1 + hits.length) % hits.length : 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); go(hits[at]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'Tab') e.preventDefault();
  };
  let last = null;
  return (
    <div className="mf" role="dialog" aria-modal="true" aria-label="Search Masters’ Union" onPointerDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mf__box">
        <div className="mf__in">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m13.5 13.5 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <input ref={input} value={q} onChange={e => setQ(e.target.value)} onKeyDown={key} placeholder="Search programmes, schools, pages…"
            role="combobox" aria-expanded="true" aria-controls="mfList" aria-activedescendant={hits[at] ? 'mf' + at : undefined} autoComplete="off" spellCheck="false" />
          <button type="button" className="mf__esc" onClick={onClose}>Esc</button>
        </div>
        <ul className="mf__list" id="mfList" role="listbox" ref={list}>
          {hits.length === 0 && (
            <li className="mf__none">No matches for “{q}”. Try “MBA”, “AI”, “finance” or “hostel”.</li>
          )}
          {hits.map((x, i) => {
            const head = x.group !== last; last = x.group;
            return (
              <li key={x.h + x.t} role="presentation">
                {head && <p className="mf__k">{x.group}</p>}
                <a id={'mf' + i} role="option" aria-selected={i === at} data-on={i === at} href={x.h} onPointerMove={() => setAt(i)}>
                  <span className={'mf__ico is-' + x.kind.toLowerCase()} aria-hidden="true" />
                  <span className="mf__t"><b><Mark text={x.t} toks={toks} /></b><small>{x.meta}</small></span>
                  <i aria-hidden="true">↵</i>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mf__foot" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span><span className="mf__n">{INDEX.length} programmes, schools &amp; pages</span></div>
      </div>
    </div>
  );
}

const Arrow = ({ s = 12 }) => (
  <svg viewBox="0 0 14 14" width={s} height={s} aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Chev = () => (
  <svg className="mn__chev" viewBox="0 0 10 10" width="9" height="9" aria-hidden="true">
    <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Academics({ school, setSchool }) {
  const s = SCHOOLS.find(x => x.id === school);
  const wait = useRef(0);
  useEffect(() => () => clearTimeout(wait.current), []);
  const aim = id => { clearTimeout(wait.current); wait.current = setTimeout(() => setSchool(id), 120); };
  return (
    <div className="mn__acad">
      <ul className="mn__rail" role="list">
        {SCHOOLS.map(x => (
          <li key={x.id}>
            <a href={href(x.href)} className={x.id === school ? 'is-on' : ''} onPointerEnter={() => aim(x.id)} onPointerLeave={() => clearTimeout(wait.current)} onFocus={() => setSchool(x.id)}>
              <span>{x.name}</span><Arrow s={11} />
            </a>
          </li>
        ))}
      </ul>
      <div className="mn__progs" key={school}>
        {s.groups.map(([g, items]) => (
          <div className="mn__grp" key={g}>
            <p className="mn__k">{g}</p>
            <ul role="list">
              {items.map(([t, h]) => <li key={t + h}><a href={href(h)}>{t}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pane({ g }) {
  return (
    <div className="mn__list">
      <ul role="list">
        {g.links.map(([t, h]) => (
          <li key={t}><a href={href(h)}><span>{t}</span><Arrow s={11} /></a></li>
        ))}
      </ul>
      <a className="mn__feat" href={href(g.feature.href)}>
        <img src={g.feature.img} alt="" loading="lazy" decoding="async" />
        <span className="mn__feat__t"><small>{g.feature.k}</small><b>{g.feature.t}</b></span>
        <i aria-hidden="true"><Arrow s={12} /></i>
      </a>
    </div>
  );
}

export default function SiteNav() {
  const root = useRef(null), bar = useRef(null), linksRef = useRef(null), panes = useRef({}), btns = useRef({});
  const [open, setOpen] = useState(null);          // id of the open group, or null
  const [prev, setPrev] = useState(null);
  const [fresh, setFresh] = useState(true);        // first frame of an opening: place, don't morph
  const [box, setBox] = useState({ w: 0, h: 0, x: 0, c: 0 });
  const [lamp, setLamp] = useState(null);
  const [school, setSchool] = useState('business');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [acc, setAcc] = useState(null);
  const [find, setFind] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timer = useRef(0), openRef = useRef(null);
  const [mod, setMod] = useState('⌘K');
  useEffect(() => { setMounted(true); if (!/Mac|iPhone|iPad/.test(navigator.platform)) setMod('Ctrl K'); }, []);
  useEffect(() => { openRef.current = open; }, [open]);

  const show = useCallback(id => {
    clearTimeout(timer.current);
    setOpen(o => { if (o !== id) { setPrev(o); if (!o) setFresh(true); } return id; });
  }, []);
  // intent: from closed, open only once the pointer settles; between groups, switch at once
  const intent = useCallback(id => {
    clearTimeout(timer.current);
    if (openRef.current) show(id);
    else timer.current = setTimeout(() => show(id), 140);
  }, [show]);
  const hide = useCallback((delay = 160) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setOpen(null); setPrev(null); }, delay);
  }, []);

  // size and place the dropdown to the open pane (and keep it there if the pane changes size)
  useLayoutEffect(() => {
    if (!open) return;
    const pane = panes.current[open], btn = btns.current[open], b = bar.current;
    if (!pane || !btn || !b) return;
    const place = () => {
      const bw = b.clientWidth, w = Math.min(pane.offsetWidth, bw), h = pane.offsetHeight;
      const r = btn.getBoundingClientRect(), br = b.getBoundingClientRect();
      const c = r.left - br.left + r.width / 2;
      const x = Math.max(0, Math.min(bw - w, c - w / 2));
      setBox({ w, h, x, c: c - x });
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(pane);
    return () => ro.disconnect();
  }, [open, school]);
  useEffect(() => { if (fresh && open) { const t = requestAnimationFrame(() => requestAnimationFrame(() => setFresh(false))); return () => cancelAnimationFrame(t); } }, [fresh, open]);

  // scroll: tighten, hide going down, return going up, progress
  useEffect(() => {
    let last = scrollY, raf = 0;
    const run = () => {
      raf = 0;
      const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 320); last = y; }
      root.current?.style.setProperty('--p', Math.min(1, y / max).toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { if (open || sheet) setHidden(false); }, [open, sheet]);
  // the palette: Ctrl/⌘ K anywhere, / when not typing
  useEffect(() => {
    const k = e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(null); setSheet(false); setFind(f => !f); }
      else if (e.key === '/' && !typing && !find) { e.preventDefault(); setOpen(null); setFind(true); }
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [find]);
  useEffect(() => {
    if (!find) return;
    const html = document.documentElement, was = html.style.overflow; html.style.overflow = 'hidden';
    return () => { html.style.overflow = was; };
  }, [find]);
  const closeFind = useCallback(() => { setFind(false); requestAnimationFrame(() => root.current?.querySelector('.mn__search')?.focus()); }, []);

  // Esc, outside clicks, sheet scroll lock
  useEffect(() => {
    const key = e => {
      if (e.key !== 'Escape') return;
      if (sheet) { setSheet(false); root.current?.querySelector('.mn__burger')?.focus(); }
      else if (open) { btns.current[open]?.focus(); setOpen(null); }
    };
    const click = e => { if (open && !root.current?.contains(e.target)) setOpen(null); };
    addEventListener('keydown', key); addEventListener('pointerdown', click);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', click); };
  }, [open, sheet]);
  useEffect(() => {
    document.documentElement.style.overflow = sheet ? 'hidden' : '';
    if (!sheet) setAcc(null);
    return () => { document.documentElement.style.overflow = ''; };
  }, [sheet]);
  useEffect(() => { const mq = matchMedia('(min-width: 1025px)'); const f = () => mq.matches && setSheet(false); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); }, []);

  const lampTo = el => { if (!el || !linksRef.current) return setLamp(null); setLamp({ x: el.offsetLeft, w: el.offsetWidth }); };
  const idx = id => GROUPS.findIndex(g => g.id === id);
  const keyOn = (e, id) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault(); show(id);
      requestAnimationFrame(() => requestAnimationFrame(() => panes.current[id]?.querySelector('a')?.focus()));
    }
  };

  return (
    <header
      ref={root}
      className={`mn${scrolled ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}${open ? ' is-open' : ''}${sheet ? ' is-sheet' : ''}`}
      onPointerLeave={e => e.pointerType === 'mouse' && hide()}
      onPointerEnter={() => clearTimeout(timer.current)}
      onBlur={e => { if (!root.current?.contains(e.relatedTarget)) setOpen(null); }}
    >
      <div className="mn__scrim" aria-hidden="true" />
      <nav className="mn__bar" ref={bar} aria-label="Main">
        <a href={M + '/'} className="mn__logo" aria-label="Masters' Union University, home"><span className="mn__mark" aria-hidden="true" /></a>

        <ul className="mn__links" ref={linksRef} role="list" onPointerLeave={() => setLamp(null)}>
          <li className="mn__lamp" aria-hidden="true" style={lamp ? { width: lamp.w, transform: `translateX(${lamp.x}px)`, opacity: 1 } : undefined} />
          {GROUPS.map(g => (
            <li key={g.id}>
              <button
                type="button"
                ref={el => { btns.current[g.id] = el; }}
                className={open === g.id ? 'is-on' : ''}
                aria-expanded={open === g.id}
                aria-controls="mnDrop"
                onPointerEnter={e => { lampTo(e.currentTarget); if (e.pointerType === 'mouse') intent(g.id); }}
                onPointerLeave={() => { if (!openRef.current) clearTimeout(timer.current); }}
                onClick={() => (open === g.id ? setOpen(null) : show(g.id))}
                onKeyDown={e => keyOn(e, g.id)}
              >
                {g.label}<Chev />
              </button>
            </li>
          ))}
          {DIRECT.map(([t, h]) => (
            <li key={t}>
              <a href={href(h)} onPointerEnter={e => { lampTo(e.currentTarget); hide(90); }} onFocus={() => setOpen(null)}>{t}</a>
            </li>
          ))}
        </ul>

        <div className="mn__end">
          <button type="button" className="mn__search" onClick={() => { setOpen(null); setFind(true); }} aria-label="Search programmes and pages" aria-keyshortcuts="Control+K Meta+K /">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="m13.5 13.5 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            <span>Search</span><kbd>{mod}</kbd>
          </button>
          <a href={M + '/'} className="mu-btn mu-btn--apply mu-btn--sm">
            Apply 2027<span className="mu-btn__i">
              <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
          <button type="button" className="mn__burger" aria-expanded={sheet} aria-controls="mnSheet" aria-label={sheet ? 'Close menu' : 'Open menu'} onClick={() => setSheet(s => !s)}>
            <i /><i />
          </button>
        </div>
        <i className="mn__prog" aria-hidden="true" />

        {/* the one dropdown: morphs between groups */}
        <div
          id="mnDrop"
          className={`mn__drop${open ? ' is-on' : ''}${fresh ? ' is-fresh' : ''}`}
          style={{ '--w': box.w + 'px', '--h': box.h + 'px', '--x': box.x + 'px', '--c': box.c + 'px' }}
          onPointerEnter={() => clearTimeout(timer.current)}
        >
          <span className="mn__caret" aria-hidden="true" />
          <div className="mn__vp">
            {GROUPS.map(g => {
              const on = open === g.id;
              const dir = !open ? 0 : idx(g.id) < idx(open) ? -1 : 1;
              const was = prev === g.id;
              return (
                <div
                  key={g.id}
                  ref={el => { panes.current[g.id] = el; }}
                  className={`mn__pane${on ? ' is-on' : ''}${was ? ' was-on' : ''}`}
                  style={{ '--from': dir * 28 + 'px' }}
                  aria-hidden={!on}
                  inert={!on}
                >
                  {g.id === 'academics' ? <Academics school={school} setSchool={setSchool} /> : <Pane g={g} />}
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* phones and tablets: the sheet */}
      <div id="mnSheet" className="mn__sheet" aria-hidden={!sheet} inert={!sheet}>
        <div className="mn__sheet__in">
          <button type="button" className="mn__sfield" onClick={() => { setSheet(false); setFind(true); }}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m13.5 13.5 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            Search programmes, schools, pages
          </button>
          <ul className="mn__acc" role="list">
            {GROUPS.map((g, k) => (
              <li key={g.id} className={acc === g.id ? 'is-on' : ''} style={{ '--k': k }}>
                <button type="button" aria-expanded={acc === g.id} onClick={() => setAcc(a => (a === g.id ? null : g.id))}>
                  {g.label}<span className="mn__plus" aria-hidden="true" />
                </button>
                <div className="mn__acc__p">
                  <div>
                    {g.id === 'academics'
                      ? SCHOOLS.map(s => (
                        <div className="mn__acc__school" key={s.id}>
                          <a className="mn__acc__h" href={href(s.href)}>{s.name} <Arrow s={11} /></a>
                          {s.groups.map(([gn, items]) => (
                            <div key={gn}>
                              <p className="mn__k">{gn}</p>
                              {items.map(([t, h]) => <a key={t + h} href={href(h)}>{t}</a>)}
                            </div>
                          ))}
                        </div>
                      ))
                      : g.links.map(([t, h]) => <a key={t} href={href(h)}>{t}</a>)}
                  </div>
                </div>
              </li>
            ))}
            {DIRECT.map(([t, h], k) => (
              <li key={t} style={{ '--k': GROUPS.length + k }}><a className="mn__acc__link" href={href(h)}>{t}<Arrow s={14} /></a></li>
            ))}
          </ul>
          <div className="mn__sheet__foot">
            <a href={M + '/'} className="mu-btn mu-btn--apply">
              Apply 2027<span className="mu-btn__i">
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      {mounted && find && createPortal(<Finder onClose={closeFind} />, document.body)}
    </header>
  );
}
