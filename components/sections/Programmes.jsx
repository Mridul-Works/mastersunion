'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES } from '@/lib/programmes';

/* Programmes (light): category tabs, one search bar (name, start date, duration, and sorting), and a carousel of file-folder cards, one per programme.
   Each card can be added to a compare list of up to MAX. The comparison view itself is not built yet:
   `picked` holds the chosen ids and the tray beside the heading shows them.
   Content: lib/programmes.js · Styles: styles/sections/pg.css */
const MAX = 3;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SORTS = [['start', 'Start date'], ['months', 'Duration']];

/* dates are read from the string, so server and browser time zones can't disagree */
const showMonth = s => { const [y, m] = s.split('-'); return `${MON[m - 1]} ${y}`; };
const showDay = s => `${+s.split('-')[2]} ${showMonth(s)}`;

/* a programme can sit in two categories; search and compare count it once */
const ALL = [...new Map(CATEGORIES.flatMap(c => c.items.map(p => [p.id, p]))).values()]
  .map(p => ({ ...p, cat: CATEGORIES.filter(c => c.items.some(x => x.id === p.id)).map(c => c.name).join(' ') }));

/* what the search bar can find: degree, name, category, start month ("aug 2027") and duration ("4 years").
   Every typed word has to begin one of these words, so "6 months" doesn't also find "16 months" */
const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const split = s => s.toLowerCase().replace(/\./g, '').split(/\s+/).filter(Boolean);
const INDEX = new Map(ALL.map(p => [p.id, split(`${p.deg} ${p.name} ${p.cat} ${p.span || ''} ${p.start ? `${LONG[p.start.slice(5) - 1]} ${p.start.slice(0, 4)}` : ''}`)]));
const find = (q, { start, span }) => {
  const w = split(q);
  return ALL.filter(p => (!start || p.start === start) && (!span || p.span === span) && w.every(x => INDEX.get(p.id).some(y => y.startsWith(x))));
};
const STARTS = [...new Set(ALL.map(p => p.start).filter(Boolean))].sort();
const SPANS = [...new Map(ALL.filter(p => p.span).sort((a, b) => a.months - b.months).map(p => [p.span, p.span])).keys()];
const NONE = { start: '', span: '' };

/* programmes without a value go last in either direction */
function sortBy(items, { key, dir }) {
  return [...items].sort((a, b) => {
    const x = a[key], y = b[key];
    if (x == null || y == null) return (x == null) - (y == null);
    return (x < y ? -1 : x > y ? 1 : 0) * dir;
  });
}

/* the card's dotted border. The folder outline depends on how wide its tab is, so it is drawn from the measured size */
const TAB = 38;   // --tab in pg.css
function Border() {
  const svg = useRef(null);
  const [d, setD] = useState('');
  useEffect(() => {
    const card = svg.current.parentElement, deg = card.querySelector('.pg__deg');
    const draw = () => {
      const w = card.offsetWidth, h = card.offsetHeight, t = deg.offsetWidth - 1;
      const r = parseFloat(getComputedStyle(deg).borderTopLeftRadius), a = `A${r} ${r} 0 0 1 `;
      setD(`M0 ${r}${a}${r} 0H${t}c17 0 15 ${TAB} 36 ${TAB}H${w - r}${a}${w} ${TAB + r}V${h - r}${a}${w - r} ${h}H${r}${a}0 ${h - r}Z`);
    };
    const ro = new ResizeObserver(draw);   // also fires once straight away
    ro.observe(card); ro.observe(deg);
    return () => ro.disconnect();
  }, []);
  return <svg ref={svg} className="pg__border" width="1" height="1" aria-hidden="true"><path d={d} /></svg>;
}

/* the card leans a few degrees towards the mouse; pg.css glides these numbers (-1 to 1) and turns them into the tilt, the depth and the light on the photo */
function lean(e) {
  if (e.pointerType !== 'mouse') return;
  const li = e.currentTarget, r = li.getBoundingClientRect();
  li.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
  li.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
}
function settle(e) {
  e.currentTarget.style.removeProperty('--mx');
  e.currentTarget.style.removeProperty('--my');
}

function Card({ p, on, full, toggle }) {
  const title = `${p.deg} ${p.name}`;
  return (
    <li className="pg__card" data-on={on || undefined} onPointerMove={lean} onPointerLeave={settle}><div className="pg__folder">
      <p className="pg__deg">
        <b>{p.deg}</b>
        {p.closed ? <span className="pg__round is-closed">Closed</span>
          : p.round ? <span className="pg__round">Round {p.round}</span> : null}
        {p.cohort && <span>Cohort {p.cohort}</span>}
      </p>
      {/* the sheet of paper sticking out of the folder is the compare button */}
      <button type="button" className="pg__cmp" aria-pressed={on} aria-label={`Compare ${title}`} disabled={full && !on}
        title={full && !on ? `You can compare up to ${MAX}` : undefined} onClick={() => toggle(p.id)}>
        <i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="m2.5 6.2 2.4 2.4 4.6-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></i>
        Compare
      </button>
      <div className="pg__body">
        <div className="pg__photo">
          {/* eslint-disable-next-line @next/next/no-img-element -- CDN photos, as in the other sections */}
          <img src={p.img} alt="" loading="lazy" decoding="async" style={{ objectPosition: p.focus }} />
        </div>
        <div className="pg__sheet"><div className="pg__copy">
          <h3 className="pg__name"><a href={p.href}>{p.name}</a></h3>
          {p.text && <p className="pg__text">{p.text}</p>}
        </div>
        <div className="pg__foot">
          <dl className="pg__facts">
            <div><dt>Starts</dt><dd>{p.start ? showMonth(p.start) : 'To be announced'}</dd></div>
            <div><dt>Duration</dt><dd>{p.span || 'See details'}</dd></div>
            {p.closes && <div><dt>Closes</dt><dd>{showDay(p.closes)}</dd></div>}
          </dl>
          <a href={p.href} className="mu-btn mu-btn--apply mu-btn--sm pg__apply" aria-label={`${p.closed ? 'View' : 'Apply for'} ${title}`}>
            {p.closed ? 'View' : 'Apply'}
            <span className="mu-btn__i"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </a>
        </div></div>
      </div>
      <Border />
    </div></li>
  );
}

/* native horizontal scroll with snap points: swipe, trackpad and keyboard work by themselves, the arrows
   move by as many cards as are fully in view. The controls hide when every card already fits. */
function useCarousel(items) {
  const track = useRef(null);
  const [view, setView] = useState({ from: 1, to: 1, fits: true });

  useEffect(() => {
    const el = track.current;
    if (!el) return;   // no results
    el.scrollLeft = 0;   // new tab, search or sort: start from the first card
    const read = () => {
      const box = el.getBoundingClientRect();
      const seen = [...el.children].flatMap((c, i) => {
        const r = c.getBoundingClientRect();
        return r.left >= box.left - 2 && r.right <= box.right + 2 ? [i + 1] : [];
      });
      if (!seen.length) return;
      const next = { from: seen[0], to: seen[seen.length - 1], fits: el.scrollWidth <= el.clientWidth + 2 };
      setView(v => (v.from === next.from && v.to === next.to && v.fits === next.fits ? v : next));
    };
    const ro = new ResizeObserver(read);   // also fires once straight away
    ro.observe(el);
    el.addEventListener('scroll', read, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener('scroll', read); };
  }, [items]);

  const go = dir => {
    const el = track.current, [a, b] = el.children;
    const step = b ? b.offsetLeft - a.offsetLeft : 0;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step * (view.to - view.from + 1), behavior: calm ? 'auto' : 'smooth' });
  };
  return { track, view, go };
}

export default function Programmes() {
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState(NONE);
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState({ key: 'start', dir: 1 });
  const [picked, setPicked] = useState([]);
  const tabs = useRef([]);
  const input = useRef(null);
  const finder = useRef(null);
  const more = useRef(null);

  const searching = !!(q.trim() || filter.start || filter.span);
  const cat = CATEGORIES[tab];

  const items = useMemo(() => sortBy(searching ? find(q, filter) : CATEGORIES[tab].items, sort), [searching, q, filter, tab, sort]);

  /* the panel closes on a press outside it (leaving by keyboard and Esc are handled on the element) */
  useEffect(() => {
    if (!open) return;
    const away = e => { if (!finder.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  /* the glass thumb: measured from the selected tab, then moved by CSS transitions */
  useEffect(() => {
    const btn = tabs.current[tab], bar = btn?.parentElement;
    if (!bar) return;
    const place = () => {
      bar.style.setProperty('--x', `${btn.offsetLeft}px`);
      bar.style.setProperty('--w', `${btn.offsetWidth}px`);
    };
    place();
    if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const ro = new ResizeObserver(place);   // web fonts and breakpoints change the widths
    ro.observe(btn);
    return () => ro.disconnect();
  }, [tab]);

  const { track, view, go } = useCarousel(items);
  const toggle = id => setPicked(l => (l.includes(id) ? l.filter(x => x !== id) : l.length < MAX ? [...l, id] : l));
  const reset = () => { setQ(''); setFilter(NONE); };
  const openTab = i => { setTab(i); reset(); };
  const onKey = e => {
    const n = CATEGORIES.length;
    const to = { ArrowRight: (tab + 1) % n, ArrowLeft: (tab - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); openTab(to); tabs.current[to]?.focus();
  };
  const pick = (key, v) => setFilter(f => ({ ...f, [key]: f[key] === v ? '' : v }));
  const groups = [['start', 'Start date', STARTS, showMonth], ['span', 'Duration', SPANS, v => v]];
  const count = `${items.length} programme${items.length === 1 ? '' : 's'}`;

  return (
    <section className="pg" id="programmes" aria-labelledby="pgTitle">
      <div className="pg__fluid" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="pg__wrap">
        <header className="pg__head">
          <div>
            <p className="pg__label"><i aria-hidden="true" />Programme finder</p>
            <h2 className="pg__title" id="pgTitle">Find your path.</h2>
          </div>
          <div className="pg__side">
            {/* the compare list takes the place of the intro line, so the section keeps its height */}
            {picked.length > 0 ? (
              <div className="pg__tray" role="region" aria-label="Programmes to compare">
                <p aria-live="polite">Compare <b>{picked.length}/{MAX}</b></p>
                <ul>
                  {picked.map(id => {
                    const p = ALL.find(x => x.id === id);
                    return <li key={id}><button type="button" onClick={() => toggle(id)} aria-label={`Remove ${p.deg} ${p.name} from compare`}>{p.deg} · {p.name}<span aria-hidden="true">×</span></button></li>;
                  })}
                </ul>
                <button type="button" className="pg__none" onClick={() => setPicked([])}>Clear</button>
              </div>
            ) : <p className="pg__who">{searching ? 'Results from every category.' : cat.who}</p>}
            <span className="pg__sr" aria-live="polite">{count}</span>
            <div className="pg__find" ref={finder}
              onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
              onKeyDown={e => { if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false); } }}>
              <div className="pg__search">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.8 7a4.8 4.8 0 1 1-9.6 0 4.8 4.8 0 0 1 9.6 0Zm-1.2 3.6L14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                {groups.map(([key, label, , show]) => filter[key] && (
                  <button key={key} type="button" className="pg__token" aria-label={`Remove ${label.toLowerCase()} ${show(filter[key])}`} onClick={() => pick(key, filter[key])}>{show(filter[key])}<svg viewBox="0 0 10 10" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg></button>
                ))}
                {/* typing closes the panel, so the results aren't covered */}
                <input ref={input} type="search" value={q} onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onChange={e => { setQ(e.target.value); setOpen(false); }}
                  onKeyDown={e => { if (e.key === 'Enter') setOpen(false); }}
                  placeholder={filter.start || filter.span ? 'Add a name' : 'Search name, date or duration'} aria-label="Search all programmes by name, start date or duration" autoComplete="off" spellCheck="false" />
                {searching && <button type="button" className="pg__x" aria-label="Clear search" onClick={() => { reset(); input.current?.focus(); }}><svg viewBox="0 0 10 10" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg></button>}
                <button type="button" ref={more} className="pg__more" aria-label="Filter and sort" aria-expanded={open} aria-controls="pgPop" onClick={() => setOpen(o => !o)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h6m4 0h2M2 11h2m4 0h6M10 3.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM6 9.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                </button>
              </div>
              {open && (
                <div className="pg__pop" id="pgPop" role="group" aria-label="Filter and sort programmes">
                  {groups.map(([key, label, values, show]) => (
                    <div className="pg__grp" key={key} role="group" aria-label={label}>
                      <p>{label}</p>
                      <div>
                        {values.map(v => (
                          <button key={v} type="button" aria-pressed={filter[key] === v} disabled={filter[key] !== v && !find(q, { ...filter, [key]: v }).length} onClick={() => pick(key, v)}>{show(v)}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="pg__grp">
                    <p>Sort by</p>
                    <div className="pg__sort" role="group" aria-label="Sort programmes">
                      {SORTS.map(([key, label]) => {
                        const on = sort.key === key;
                        const order = key === 'start' ? ['earliest first', 'latest first'] : ['shortest first', 'longest first'];
                        return (
                          <button key={key} type="button" aria-pressed={on} aria-label={`Sort by ${label.toLowerCase()}, ${order[on && sort.dir < 0 ? 1 : 0]}`}
                            onClick={() => setSort(s => ({ key, dir: s.key === key ? -s.dir : 1 }))}>
                            {label}
                            <svg viewBox="0 0 10 12" aria-hidden="true" data-down={(on && sort.dir < 0) || undefined}><path d="M5 11V1.5M1.5 5 5 1.5 8.5 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button type="button" className="pg__done" onClick={() => { setOpen(false); more.current?.focus(); }}>Show {count}</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="pg__row">
          <div className="pg__bar"><div className="pg__tabs" role="tablist" aria-label="Programme categories" onKeyDown={onKey}>
            <span className="pg__thumb" aria-hidden="true" data-off={searching || undefined} />
            {CATEGORIES.map((c, i) => (
              <button key={c.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`pg-tab-${c.id}`} aria-controls="pgPanel"
                aria-selected={!searching && i === tab} tabIndex={i === tab ? 0 : -1} onClick={() => openTab(i)}>{c.name}</button>
            ))}
          </div></div>
          {!view.fits && items.length > 0 && (
            <div className="pg__ctrl">
              <p>{view.from === view.to ? view.from : `${view.from}–${view.to}`} of {items.length}</p>
              <button type="button" aria-label="Previous programmes" disabled={view.from === 1} onClick={() => go(-1)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
              <button type="button" aria-label="More programmes" disabled={view.to === items.length} onClick={() => go(1)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            </div>
          )}
        </div>

        <div id="pgPanel" role="tabpanel" aria-labelledby={`pg-tab-${cat.id}`}>
          {items.length > 0
            ? <ul className="pg__track" ref={track} key={searching ? 'search' : cat.id} aria-label="Programmes">
                {items.map(p => <Card key={p.id} p={p} on={picked.includes(p.id)} full={picked.length >= MAX} toggle={toggle} />)}
              </ul>
            : <p className="pg__empty">No programme matches {q.trim() ? `“${q.trim()}”` : 'this'}{q.trim() && (filter.start || filter.span) ? ' with these filters' : ''}. <button type="button" onClick={reset}>Clear search</button></p>}
        </div>
      </div>
    </section>
  );
}
