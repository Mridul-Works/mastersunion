'use client';
import { useEffect, useRef, useState } from 'react';
import OsGlobe from './OsGlobe';
import { OsFilmMini, OsPeople, Lightbox } from './OsPlacedMore';

/* =========================================================================
   Outcomes: one story in three chapters (light). After Faculty.
     01  Get placed      "Placed where decisions are made."   stats card (highest CTC,
                         averages, offers) + the 12-destination world map, recruiters
     02  Why we exist    the founder's quote, ending in a fork: take the offer / write your own
     03  Or build        "Companies started before graduation."  dark: a number strip + one rail (the film, then the ventures)
   Connected by: a floating chapter pill (bottom of the screen while the story is in view),
   and a top bar on each chapter with its own progress line and a "Next" link.
   Each chapter fits one screen; nothing pins or hijacks the scroll.
   CONTENT: from mastersunion.org (Career Outcomes and Entrepreneurship, Dec 2026).
   New copy to review: the fork lines in chapter 02 and the shortened intros.
   Report PDF links are '#' (the live page doesn't expose them).
   Styles: styles/sections/os.css. Lab: /outcomes.
   ========================================================================= */
// PG TBM 2026 (Placement Report '26); the highest CTC, ₹2.21 Cr, is set large above these
const FIGS = [
  { label: 'Average CTC', pre: '₹', n: 33.24, d: 2, suf: ' LPA' },
  { label: 'Domestic average CTC', pre: '₹', n: 29.57, d: 2, suf: ' LPA' },
  { label: 'International onsite average', pre: '₹', n: 95.4, d: 1, suf: ' LPA' },
  { label: 'International offers', n: 24 },
  { label: 'Recruiting organisations', n: 116 },
  { label: 'International locations', n: 12 }
];
// International destinations: Placement Report '26, p.14 (same data as the live site's map, mastersunionv3)
const ORIGIN = { name: 'Gurugram', lat: 28.46, lng: 77.03 };
const DEST = [
  { name: 'Canada', region: 'North America', st: 'est', lat: 43.65, lng: -79.38 },
  { name: 'New York', region: 'United States', st: 'est', lat: 40.71, lng: -74.01 },
  { name: 'Dublin', region: 'Ireland', st: 'est', lat: 53.35, lng: -6.26 },
  { name: 'United Kingdom', region: 'Europe', st: 'new', lat: 51.51, lng: -0.13, offers: '1 onsite offer' },
  { name: 'Poland', region: 'Europe', st: 'new', lat: 52.23, lng: 21.01, offers: '1 onsite offer' },
  { name: 'Riyadh, KSA', region: 'Saudi Arabia', st: 'est', lat: 24.71, lng: 46.68 },
  { name: 'Dubai', region: 'United Arab Emirates', st: 'est', lat: 25.2, lng: 55.27, nudge: [7, -7], offers: '6 onsite offers' },
  { name: 'Abu Dhabi', region: 'United Arab Emirates', st: 'est', lat: 24.45, lng: 54.38, nudge: [-1, 5], offers: '3 onsite offers' },
  { name: 'Japan', region: 'East Asia', st: 'new', lat: 35.68, lng: 139.69, offers: '1 remote offer' },
  { name: 'Philippines', region: 'Southeast Asia', st: 'new', lat: 14.6, lng: 120.98 },
  { name: 'Malaysia', region: 'Southeast Asia', st: 'new', lat: 3.14, lng: 101.69 },
  { name: 'Indonesia', region: 'Southeast Asia', st: 'new', lat: -6.2, lng: 106.85 }
];

const V = 'https://images.mastersunion.link/uploads/09122026/v1/';
const VENTURES = [
  { name: 'Eight.Network', stage: 'Venture-backed', sector: 'Audio streaming', raised: '$3.1M', img: V + 'eight-widget-reframed-Cwe3daOp.webp' },
  { name: 'PlaySuper', stage: 'Seed · 4 rounds', sector: 'Gaming commerce', raised: '$1.69M', img: V + 'playsuper.webp' },
  { name: 'Bullspree', stage: 'Seed · 2 rounds', sector: 'Sports gaming', raised: '$1.5M', img: V + 'bullspree.webp' },
  { name: 'Meta Fashion', stage: 'Pre-seed', sector: 'Fashion tech', raised: '~$400K' },
  { name: 'MemoTag', stage: 'Early stage', sector: 'Dementia care wearables', raised: '~₹2.5 Cr', img: V + 'memotag.webp' },
  { name: 'Hive School', stage: 'Grant + revenue', sector: 'EdTech · sales school', raised: '₹2 Cr run rate' },
  { name: 'Lexi’s', stage: 'Student-founded', sector: 'Cloud kitchen', raised: '₹1 Cr+ ARR', img: 'https://images.mastersunion.link/uploads/07122026/v1/food-lab-packaging.webp' },
  { name: 'Woody’s Pizzeria', stage: '₹6L grant', sector: 'F&B · QSR', raised: '₹40L ARR' },
  { name: 'Seeds AI', stage: 'Pre-seed', sector: 'Applied AI', raised: 'Undisclosed' }
];
const LA = 'https://mastersunion.org/__l5e/assets-v1/';
const SHARK = [
  ['Nexera Health', 'c43807dd-c6fe-403e-82ba-451c012ce799/NexeraHealth.webp'], ['HookD', '2fc7a274-a26b-491d-8445-d4b657c84284/HookD.png'],
  ['Meta Fashion', '6dd37b4b-59bb-4d2d-a049-2842c1039969/MetaFashion.webp'], ['Bullspree', 'babb1d30-39ac-4007-8d33-cb379a267022/Bullspree.png'],
  ['Hive School', '014d6a19-675c-4be5-84bf-42444bb4f257/HiveSchool.png'], ['MemoTag', '98ad696f-6679-402a-b72d-3d499c1da684/MemoTag.webp']
];
const BRANDS = [
  ['Blue Brew', 'df704c1b-544b-43aa-90df-d8313de72329/BlueBrew.webp'], ['Eat Atlas', '311e964d-355f-4f28-965b-efb084975734/EatAtlas.png'],
  ['Flourish Foods', '22823457-09ab-4d95-8e0d-2d3e56d1b8e0/FlourishFoods.png'], ['Moms', 'd4e6839f-cb86-433e-9f28-41fcbaf6bf60/Moms.png'],
  ['Woody’s Pizzeria', '43534813-174d-4ab9-a04c-0dd7d9f56c9e/WoodysPizzeria.png'], ['Beyond Veda', '6c9073e3-da6f-4278-b159-55df03ade4bb/BeyondVeda.png'],
  ['Saaha', 'b998cf6b-91ff-47e0-baec-c7873af0355a/Saaha.png'], ['JustMyRoots', 'd8357b83-dd21-4faa-87f5-8a1dad9088bd/JustMyRoots.png'],
  ['Banaroma', '15cab4f3-94c4-4897-9af4-6421e7a046a6/Banaroma.webp'], ['Vinyasa', 'f8d5af25-26b3-4a08-b290-8ef712b8ff9b/Vinyasa.png'],
  ['Bambaii', '8791f408-0949-4a19-9ffd-0637e813fae0/Bambaii.png'], ['Kazé', 'b6c54f19-c3dd-447b-b23d-42bb891410d0/Kaze.png'],
  ['Lexi’s', '1d90912b-708e-4feb-bf36-19664d70f3f8/Lexis.png'], ['Monarque', 'b95df5b8-ff4f-4262-8d28-acc61e3d4d83/Monarque.png'],
  ['Nivara', 'ef3156ad-f3c7-44da-ad86-bf35b494499b/Nivara.png'], ['FNOR', '2a642638-b120-4419-865c-76db75ee4e8a/FNOR.png']
];
const BUILD_STATS = [
  { label: 'Startups founded by students, 2021–25', n: 30, suf: '+' },
  { label: 'Raised by alumni in seed & pre-seed', pre: '₹', n: 85, suf: ' Cr+' },
  { label: 'Company value built back', pre: '₹', n: 593, suf: ' Cr' },
  { label: 'Grants given out', pre: '₹', n: 5.7, d: 1, suf: ' Cr' },
  { label: 'In-house fund via MU Ventures', pre: '$', n: 10, suf: 'M' },
  { label: 'Ventures on Shark Tank India', n: 6 }
];
const QUOTE = 'If education was working, we wouldn’t have built Masters’ Union.';
const CHAPTERS = [
  { id: 'osPlaced', n: '01', t: 'Get placed' },
  { id: 'osWhy', n: '02', t: 'Why we exist' },
  { id: 'osBuild', n: '03', t: 'Or build your own' }
];

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Right = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const DownArrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M6 1.5v9M2.5 7 6 10.5 9.5 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (s, v) => `${s.pre || ''}${v.toFixed(s.d || 0)}${s.suf || ''}`;
const initials = n => n.replace(/[^A-Za-z .]/g, '').split(/[ .]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

// numbers count up the first time `on` turns true (they render final values on the server / without JS)
function useCount(values, on) {
  const [vals, setVals] = useState(values);
  const done = useRef(false);
  useEffect(() => { if (!reduced()) setVals(values.map(() => 0)); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!on || done.current || reduced()) return;
    done.current = true;
    let raf, t0;
    const step = t => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / 1800), e = 1 - (1 - k) ** 4;
      setVals(values.map(v => v * e));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on]); // eslint-disable-line react-hooks/exhaustive-deps
  return vals;
}

/* the top bar of a chapter: where you are, this chapter's progress, what's next */
function ChapterBar({ k }) {
  const c = CHAPTERS[k], next = CHAPTERS[k + 1];
  return (
    <div className="os-bar" data-in>
      <span className="os-bar__at"><b>{c.n}</b> / 03 · {c.t}</span>
      <span className="os-bar__line" aria-hidden="true"><i /></span>
      {next
        ? <a className="os-bar__next" href={`#${next.id}`}>Next · {next.t} <DownArrow /></a>
        : <span className="os-bar__next is-end">The end of the story</span>}
    </div>
  );
}

/* ---------- 03: the rail ----------
   One row: the entrepreneurship film first (a wider card that opens the video), then every venture.
   Drag or swipe it, or use the arrows; a progress line shows where you are. Ventures without a photo
   get a monogram card. Film and video: from the live homepage. */
const BUILD_FILM = {
  img: 'https://mastersunion.org/__l5e/assets-v1/7d0e6423-61b6-4d80-a31e-963f2745a9b2/entrepreneurship-students.webp',
  video: 'https://mastersunion.org/__l5e/assets-v1/28d6ef2b-f565-4969-9569-b3d84a6deb5a/ventures-film.mp4'
};
const Chevron = ({ r }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d={r ? 'M6 3l5 5-5 5' : 'M10 3 5 8l5 5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
function VentureRail() {
  const ref = useRef(null);
  const drag = useRef(null);
  const dragged = useRef(false);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ p: 0, start: true, end: false });
  const sync = () => {
    const el = ref.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPos({ p: max > 0 ? el.scrollLeft / max : 1, start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
  };
  useEffect(() => { sync(); addEventListener('resize', sync); return () => removeEventListener('resize', sync); }, []);
  const step = d => {
    const el = ref.current, card = el.querySelector('.os-rc:not(.os-rc--film)');
    el.scrollBy({ left: d * (card ? card.offsetWidth + 12 : 280) * 2, behavior: reduced() ? 'auto' : 'smooth' });
  };
  // drag-to-scroll with a mouse (touch scrolls natively); a drag never counts as a click on the film
  const move = e => {
    if (e.pointerType !== 'mouse' || !drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) dragged.current = true;
    ref.current.scrollLeft = drag.current.left - dx;
  };
  const down = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragged.current = false;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft };
    ref.current.classList.add('is-drag');
  };
  const up = () => { drag.current = null; ref.current?.classList.remove('is-drag'); };
  const play = () => { if (!dragged.current) setOpen(true); };
  return (
    <div className="os-rail">
      <div className="os-rail__top">
        <p className="os-rail__t">Founders <em>in the making</em></p>
        <div className="os-rail__ctl">
          <span className="os-rail__prog" aria-hidden="true"><i style={{ transform: `scaleX(${Math.max(.1, pos.p)})` }} /></span>
          <button type="button" onClick={() => step(-1)} disabled={pos.start} aria-label="Previous"><Chevron /></button>
          <button type="button" onClick={() => step(1)} disabled={pos.end} aria-label="Next"><Chevron r /></button>
        </div>
      </div>
      <ul className="os-rail__list" ref={ref} onScroll={sync} onPointerMove={move} onPointerDown={down} onPointerUp={up} onPointerLeave={up}
        aria-label="The entrepreneurship film and student ventures">
        <li className="os-rc os-rc--film" style={{ '--k': 0 }}>
          <button type="button" onClick={play} aria-label="Play the entrepreneurship film">
            <img src={BUILD_FILM.img} alt="" loading="lazy" decoding="async" draggable="false" />
            <span className="os-rc__stage">On film</span>
            <span className="os-rc__play" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 18 18"><path d="M6 3.8v10.4L14.5 9z" fill="currentColor" /></svg></span>
            <span className="os-rc__cap">
              <b>They don’t wait for graduation.</b>
              <em className="os-rc__line">They launch. They raise. They build.</em>
            </span>
          </button>
        </li>
        {VENTURES.map((v, k) => (
          <li key={v.name} className={`os-rc${v.img ? '' : ' os-rc--mono'}`} style={{ '--k': k + 1 }}>
            {v.img
              ? <img src={v.img} alt="" loading="lazy" decoding="async" draggable="false" />
              : <span className="os-rc__mono" aria-hidden="true">{initials(v.name)}</span>}
            <span className="os-rc__stage">{v.stage}</span>
            <div className="os-rc__cap">
              <b>{v.name}</b>
              <span>{v.sector}</span>
              <em>{v.raised}</em>
            </div>
          </li>
        ))}
      </ul>
      {open && (
        <Lightbox label="Entrepreneurship film" onClose={() => setOpen(false)}>
          <video src={BUILD_FILM.video} poster={BUILD_FILM.img} controls autoPlay playsInline preload="metadata" />
        </Lightbox>
      )}
    </div>
  );
}

/* the logo wall: three rows of tiles on the inside of a cylinder, drifting in opposite
   directions. Shark Tank ventures are mixed in as warm tiles. Curve is computed per frame
   from each tile's distance to the centre (rotateY + translateZ inside one perspective). */
function LogoWall() {
  const wall = useRef(null);
  const all = [];
  BRANDS.forEach((b, k) => { all.push({ n: b[0], f: b[1] }); if (k % 3 === 1 && SHARK[(k - 1) / 3]) { const s = SHARK[(k - 1) / 3]; all.push({ n: s[0], f: s[1], shark: true }); } });
  const rows = [0, 1, 2].map(r => all.filter((_, k) => k % 3 === r));
  useEffect(() => {
    const el = wall.current; if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tracks = [...el.querySelectorAll('.os-wall__track')];
    let geo = [], vw = 0, on = false, raf = 0, last = 0, slow = 1, target = 1;
    const off = tracks.map(() => 0), dir = [1, -1, 1], speed = [26, 20, 30];
    const measure = () => {
      vw = el.clientWidth;
      geo = tracks.map(t => { const tiles = [...t.children]; return { half: t.scrollWidth / 2, tiles, base: tiles.map(c => c.offsetLeft + c.offsetWidth / 2) }; });
    };
    const A = () => (vw < 760 ? 30 : 26), Z = () => (vw < 760 ? 90 : 170);
    const paint = () => {
      const a = A(), z = Z(), mid = vw / 2;
      geo.forEach((g, r) => {
        const x = dir[r] > 0 ? -off[r] : -g.half + off[r];
        tracks[r].style.transform = `translate3d(${x}px,0,0)`;
        g.tiles.forEach((t, i) => {
          const cx = g.base[i] + x;
          if (cx < -300 || cx > vw + 300) return;
          const d = Math.max(-1.25, Math.min(1.25, (cx - mid) / mid));
          t.style.transform = `translateZ(${(d * d * z).toFixed(1)}px) rotateY(${(-d * a).toFixed(2)}deg)`;
        });
      });
    };
    const tick = now => {
      const dt = Math.min(64, now - (last || now)) / 1000; last = now;
      slow += (target - slow) * Math.min(1, dt * 4);
      geo.forEach((g, r) => { off[r] = (off[r] + speed[r] * slow * dt) % g.half; });
      paint();
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    measure(); paint();
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !reduce; if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } });
    io.observe(el);
    const ro = new ResizeObserver(() => { measure(); paint(); }); ro.observe(el);
    const enter = () => { target = .22; }, leave = () => { target = 1; };
    el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave); };
  }, []);
  return (
    <div className="os-wall" ref={wall}>
      {rows.map((row, r) => {
        const set = [...row, ...row];
        return (
          <div className="os-wall__row" key={r}>
            <ul className="os-wall__track">
              {[...set, ...set].map((t, k) => (
                <li key={k} className={'os-wall__tile' + (t.shark ? ' is-shark' : '')} aria-hidden={k >= row.length || undefined}>
                  {t.shark && <span className="os-wall__st">Shark Tank India</span>}
                  <img src={LA + t.f} alt={k < row.length ? t.n : ''} loading="lazy" decoding="async" draggable="false" />
                  <span className="os-wall__n">{t.n}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export default function OutcomesStory() {
  const storyRef = useRef(null);
  const [seen, setSeen] = useState({});
  const [cur, setCur] = useState('');
  const [inStory, setInStory] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { setSeen(s => (s[e.target.id] ? s : { ...s, [e.target.id]: true })); setCur(e.target.id); }
    }), { rootMargin: '-45% 0px -45% 0px' });
    CHAPTERS.forEach(c => { const el = document.getElementById(c.id); if (el) io.observe(el); });
    // the chapter pill shows only while the story fills the screen
    const io2 = new IntersectionObserver(([e]) => setInStory(e.isIntersecting), { rootMargin: '-45% 0px -45% 0px' });
    if (storyRef.current) io2.observe(storyRef.current);
    return () => { io.disconnect(); io2.disconnect(); };
  }, []);

  // each chapter's progress line: 0 as it arrives, 1 as it leaves
  useEffect(() => {
    let raf = 0;
    const els = CHAPTERS.map(c => document.getElementById(c.id)).filter(Boolean);
    const update = () => {
      raf = 0;
      const h = innerHeight;
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--cp', Math.max(0, Math.min(1, (h - r.top) / (r.height + h * .2) - .02)).toFixed(4));
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  const [hi] = useCount([2.21], !!seen.osPlaced);
  const figs = useCount(FIGS.map(s => s.n), !!seen.osPlaced);
  const built = useCount(BUILD_STATS.map(s => s.n), !!seen.osBuild);

  return (
    <div className="os" ref={storyRef}>
      {/* the chapter pill */}
      <nav className={`os-nav${inStory ? ' is-on' : ''}`} aria-label="Outcomes story chapters">
        {CHAPTERS.map(c => (
          <a key={c.id} href={`#${c.id}`} className={cur === c.id ? 'is-cur' : ''} aria-current={cur === c.id ? 'step' : undefined}>
            <b>{c.n}</b><span>{c.t}</span>
          </a>
        ))}
      </nav>

      {/* ================= 01 · GET PLACED ================= */}
      <section className={`os-ch os-ch--placed${seen.osPlaced ? ' is-in' : ''}`} id="osPlaced" aria-labelledby="osPlacedT">
        <div className="os__wrap">
          <ChapterBar k={0} />
          <div className="os-place">
            <div className="os-place__l">
              <p className="os-label" data-in style={{ '--in': 1 }}><i aria-hidden="true" />Career outcomes · PG TBM 2026</p>
              <h2 className="os-title" id="osPlacedT" data-in style={{ '--in': 2 }}>
                <span className="s">Placed where </span><span className="i">decisions are made.</span>
              </h2>
              <p className="os-lede" data-in style={{ '--in': 3 }}>Consulting, product, finance and venture roles, with a placements team for every batch.</p>

              <div className="os-top" data-in style={{ '--in': 4 }}>
                <b>₹{hi.toFixed(2)}<small> Cr</small></b>
                <span>Highest CTC<small>Class of 2026</small></span>
              </div>
              <dl className="os-figs" data-in style={{ '--in': 5 }}>
                {FIGS.map((s, k) => (
                  <div key={s.label}><dd>{fmt(s, figs[k])}</dd><dt>{s.label}</dt></div>
                ))}
              </dl>
              <div className="os-place__foot" data-in style={{ '--in': 6 }}>
                <OsFilmMini />
                <p className="os-src">Source: PG TBM Placement Report 2026, for this programme and cohort only. <a href="#">Download the report <Arrow /></a></p>
              </div>
            </div>
            <div className="os-place__r" data-in style={{ '--in': 3 }}>
              <OsGlobe origin={ORIGIN} dest={DEST} live={cur === 'osPlaced'} />
            </div>
          </div>
          <OsPeople />
        </div>
      </section>

      {/* ================= 02 · WHY WE EXIST ================= */}
      <section className={`os-ch os-ch--why${seen.osWhy ? ' is-in' : ''}`} id="osWhy" aria-labelledby="osWhyT">
        <div className="os__wrap">
          <ChapterBar k={1} />
          {/* a feature panel: the founder full height on the left, his words on the right; then the fork */}
          <div className="os-why">
            <div className="os-why__card" data-in style={{ '--in': 1 }}>
              <figure className="os-why__ph">
                <img src="https://mastersunion.org/__l5e/assets-v1/6495cfde-896d-4a76-83a1-4576ad81b69e/founder-pratham.webp" alt="Pratham Mittal" loading="lazy" decoding="async" />
                <figcaption><b>Pratham Mittal</b><span>Founder, Masters’ Union</span></figcaption>
              </figure>
              <div className="os-why__t">
                <span className="os-why__mark" aria-hidden="true">“</span>
                <blockquote className="os-quote" id="osWhyT">
                  <p>
                    {QUOTE.split(' ').map((w, k) => (
                      <span key={k} className={/education|working/.test(w) ? 'is-k' : ''} style={{ '--w': k }}>{w}{' '}</span>
                    ))}
                  </p>
                </blockquote>
              </div>
            </div>
            {/* the fork: the two ways the story goes (new copy) */}
            <div className="os-fork" data-in style={{ '--in': 10 }}>
              <p>So we built a school with two ways out.</p>
              <div className="os-fork__ways">
                <a href="#osPlaced"><small>Path one</small><b>Take the offer</b><span>116 recruiters, ₹33.24 LPA average</span></a>
                <a href="#osBuild"><small>Path two</small><b>Write your own</b><span>30+ companies, before graduation</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 · OR BUILD ================= */}
      <section className={`os-ch os-ch--build${seen.osBuild ? ' is-in' : ''}`} id="osBuild" aria-labelledby="osBuildT">
        <div className="os__wrap">
          <ChapterBar k={2} />
          <div className="os-build">
            <header className="os-build__head">
              <div>
                <p className="os-label" data-in style={{ '--in': 1 }}><i aria-hidden="true" />Entrepreneurship</p>
                <h2 className="os-title" id="osBuildT" data-in style={{ '--in': 2 }}>
                  <span className="s">Companies started </span><span className="i">before graduation.</span>
                </h2>
              </div>
              <div className="os-build__intro" data-in style={{ '--in': 3 }}>
                <p className="os-lede">
                  Some failed. The founders got sharper, and usually got hired. Studios, capital and mentor rooms take an idea
                  from the first pitch to paying customers.
                </p>
                <div className="os-acts">
                  <a className="mu-btn mu-btn--apply" href="https://mastersunion.org/student-entrepreneurship">See all ventures
                    <span className="mu-btn__i"><Right /></span></a>
                  <a className="os-link" href="https://ventures.mastersunion.org/">MU Ventures <Arrow /></a>
                </div>
              </div>
            </header>

            {/* the numbers: one slim strip */}
            <dl className="os-strip" data-in style={{ '--in': 4 }}>
              {[2, 0, 1, 3, 4, 5].map(k => (
                <div key={k} className={k === 2 ? 'is-key' : undefined}><dd>{fmt(BUILD_STATS[k], built[k])}</dd><dt>{BUILD_STATS[k].label}</dt></div>
              ))}
            </dl>

            <div data-in style={{ '--in': 5 }}><VentureRail /></div>

            {/* brands students built + shark tank ventures, as one curved wall (logos from the live site) */}
            <div className="os-wallhead" data-in style={{ '--in': 6 }}>
              <p className="os-brands__k">Brands <em>built by students</em></p>
              <p className="os-wallhead__key"><span>{BRANDS.length + SHARK.length} of the 30+ companies</span><span className="os-wallhead__st"><i aria-hidden="true" />{SHARK.length} featured on Shark Tank India</span></p>
            </div>
            <LogoWall />
          </div>
        </div>
      </section>
    </div>
  );
}
