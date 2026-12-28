'use client';
import { useEffect, useRef, useState } from 'react';

/* =========================================================================
   Outcomes, chapter 01: the parts after the numbers + globe, merged so the chapter is two screens.
     OsFilmMini   the placements podcast as a compact card under the numbers; opens the video.
     OsPeople     a fanned deck of alumni portraits with their words, then a two-row recruiter marquee.
   CONTENT and assets: mastersunionv3 (HomeShowcase: CareerPodcast, ALUM_STORIES,
   CAREER_GROUPS), served from mastersunion.org.
   ========================================================================= */
const A = 'https://mastersunion.org/__l5e/assets-v1/';

const FILM = {
  yt: 'uiNTwDixAts',
  img: A + '47841b77-4d35-4eb5-9af4-c3bf058c72ba/career-outcomes-founders.webp',
  alt: 'Pratham Mittal with Abhishek Kaul, guest of the Masters’ Union career podcast'
};

const ALUMNI = [
  { name: 'Daniel Nath', role: 'Strategy Lead', org: 'Google', img: A + '35689e47-01a9-41b7-a9df-2019d999e952/daniel-nath.webp',
    quote: 'Live projects put me across the table from real operators before I’d graduated.' },
  { name: 'Jeneesha Singh', role: 'Consultant', org: 'Bain & Company', img: A + '251640eb-012f-4b60-a9eb-aff31f64c0b6/jeneesha-singh.webp',
    quote: 'Case work with practitioner faculty rewired how I structure a problem end to end.' },
  { name: 'Deepankar Mathur', role: 'Founder’s Office', org: 'Zerodha', img: A + 'a16b208e-0f22-4e54-b74a-d9eb1666e039/deepanker-mathur.webp',
    quote: 'Two years of live capital markets work is why the founder’s office felt like home.' },
  { name: 'Vibhor Agarwal', role: 'Founder’s Office', org: 'Hike', img: A + 'd4069448-33d3-46c3-b0ea-98164b30ab4c/vibhor-agarwal.webp',
    quote: 'I shipped product from Day 1 here. That’s the only reason I could ship from Day 1 at Hike.' },
  { name: 'Mehul Soni', role: 'Quantitative Trader', org: 'Avirom Capital', img: A + '3827a9fc-de61-435a-8bc5-0c1797b712b8/mehul-soni.webp',
    quote: 'The quant electives are the reason I could sit a trading desk interview and hold my own.' },
  { name: 'Anurag Bansal', role: 'Founder’s Office', org: 'Zerodha', img: A + '14428c7e-8b0a-40dd-a180-434d8fe59f3e/anurag-bansal.webp',
    quote: 'The leap from classroom to a 12-person founder’s team felt like the next class, not a jump.' }
];

// some logo files carry extra whitespace; --s scales those up so all logos read at one size
const SCALE = { Meta: 2, Microsoft: 1.9, Bain: 1.5, Zycus: 1.3, McKinsey: 1.15 };
const ZOOM = { Meta: 1.5, Microsoft: 1.7 }; // logos whose files are mostly empty canvas
const L = (id, f) => ({ name: f.replace(/([a-z])([A-Z])/g, '$1 $2'), src: `${A}${id}/${f}.png`, s: SCALE[f], z: ZOOM[f] });
const SECTORS = [
  { name: 'Consulting', logos: [
    L('35962857-de5e-456e-a6b4-b46ca6cc7430', 'McKinsey'), L('8238ebcc-4fa6-4b2a-b172-ed4ce355fa18', 'Bain'), L('5f3fe35e-dd18-41ac-989a-41e4d26acc39', 'BCG'),
    L('a5e5471b-34af-4d74-b1c8-1c9a7c8e3dee', 'Accenture'), L('01b8c581-0592-4e64-86ff-e4a04b4dfa57', 'Deloitte'), L('642c2fec-92b4-4e7d-bb03-ffbcb6d9ad2b', 'EY'),
    L('cc1ab4d3-ddfe-4434-8043-6647a0d03269', 'PWC'), L('fcf99bb1-ea31-40b8-82f7-ee568b6db099', 'Kearney'), L('25313515-ec35-4fcb-aaeb-dd8201657555', 'OliverWyman')] },
  { name: 'Large tech', logos: [
    L('572edf8e-80e3-4ca1-bde3-5e4fd984c23c', 'Google'), L('ca9e0f8f-adb7-4fa7-ad1a-2bb3e2532d31', 'Meta'), L('9fabfba5-9afb-4ca6-ad9b-79c984c5ca03', 'Microsoft'),
    L('6d9c9465-fb16-4e48-9ef0-9356ae9a5a15', 'Youtube'), L('aa06a274-783c-4d47-a7b2-946c1c508b90', 'Servicenow')] },
  { name: 'Consumer tech', logos: [
    L('a11faff4-6813-4e21-b3d2-6858384b9f73', 'Flipkart'), L('438f972a-e584-4b88-b6ac-4e835bca07a5', 'Zomato'), L('06928505-cf2a-4504-b6ec-e740098f70b6', 'Zepto'),
    L('37ed71f4-e409-4652-9fa8-fec74f28f01b', 'Unacademy'), L('5b7cdd1c-11ff-413c-920c-b35fcf521bee', 'PhysicsWallah'), L('4c3017ac-62c3-4cd8-9f9f-206172cc1d0a', 'MamaEarth')] },
  { name: 'BFSI', logos: [
    L('a45ff08a-00fc-49a8-96a9-1d4193e449cd', 'ICICI'), L('88e455fa-c7f3-4182-b6e7-8f8f9e578d74', 'HSBC'), L('e0bffec4-ae0a-47f5-a3d2-7cae96032772', 'CITI'),
    L('f8bd3151-5dd0-45de-a66d-fc4523134471', 'AmericanExpress'), L('e440d217-5270-4740-87bd-44b453aa940f', 'Razorpay'), L('c02c1e87-1282-492e-b929-f42b5467ba0d', 'PineLabs'),
    L('1ac3c2bb-3d43-4d12-afab-d7bec7751240', 'Cred')] },
  { name: 'Venture capital', logos: [
    L('9c4fe6e7-e584-4ee7-b9a1-9cdde772b951', 'GoodCapital'), L('ef395b6b-887c-478d-8b1f-4e8f34f8e3e3', 'Waterbridge'), L('13f838a4-e2b1-436b-8127-4968390f69fb', 'Antler'),
    L('6fd4d5ee-4d88-4661-92c3-208fa0b26c89', 'StrideVentures'), L('18e0cda1-e41c-4964-af92-6d36db8655a8', 'IPV')] },
  { name: 'Emerging tech', logos: [
    L('7ef101a8-4cbb-4440-8c8c-84694eea2109', 'Kapture'), L('8807e986-1d34-4e93-84e7-c4841b9e1cf5', 'Twyn'), L('44ab11e8-2cfc-4899-b52b-41c82701d766', 'Webengage'),
    L('7ccdec04-5031-4c12-92f1-a321a5b561a9', 'Zycus'), L('c461c1e2-c89a-4c54-93e8-9a3eb3640295', 'Mindtickle')] }
];

const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* reveal once + "is this on screen" (for pausing the autoplay) */
function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { setVis(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: .3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen, vis];
}

/* an index that moves on by itself while visible and not held */
function useAuto(n, ms, run) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run || reduced()) return;
    const t = setTimeout(() => setI(v => (v + 1) % n), ms);
    return () => clearTimeout(t);
  }, [i, n, ms, run]);
  return [i, setI];
}

const Play = () => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M6 3.8v10.4L14.5 9z" fill="currentColor" /></svg>;

/* ---------- the video lightbox ---------- */
export function Lightbox({ onClose, label = 'Placements podcast', children }) {
  const close = useRef(null);
  useEffect(() => {
    const key = e => e.key === 'Escape' && onClose();
    addEventListener('keydown', key);
    const o = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    close.current?.focus();
    return () => { removeEventListener('keydown', key); document.documentElement.style.overflow = o; };
  }, [onClose]);
  return (
    <div className="os-lb" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <div className="os-lb__box" onClick={e => e.stopPropagation()}>
        <button ref={close} type="button" className="os-lb__x" onClick={onClose} aria-label="Close video">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        {children || <iframe src={`https://www.youtube-nocookie.com/embed/${FILM.yt}?autoplay=1&rel=0`} title="How Masters’ Union prepares students for top 1% placements"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen />}
      </div>
    </div>
  );
}

/* ---------- film: a compact "watch" card that sits under the numbers (chapter 01, screen 1) ---------- */
export function OsFilmMini() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="os-fm" onClick={() => setOpen(true)}>
        <span className="os-fm__ph" aria-hidden="true">
          <img src={FILM.img} alt="" loading="lazy" decoding="async" />
          <span className="os-fm__btn"><Play /></span>
        </span>
        <span className="os-fm__t">
          <small><i aria-hidden="true" />Career series · Podcast</small>
          <b>How we prepare students for the <em>top 1%</em> of placements</b>
          <span className="os-fm__meta">
            <span>Pratham Mittal <span aria-hidden="true">×</span> Abhishek Kaul</span>
            <span className="os-fm__go">Watch <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </span>
        </span>
      </button>
      {open && <Lightbox onClose={() => setOpen(false)} />}
    </>
  );
}

/* ---------- people + recruiters: one screen ----------
   Left: the title, then the quote of the alumnus in front, with prev / next.
   Right: a fanned deck of portraits. The front card is in colour; the next two peek out behind it.
   The deck deals itself every few seconds while on screen, and waits on hover or focus.
   Below: every recruiter, two rows of logos drifting in opposite directions (pause on hover). */
const ALL = SECTORS.flatMap(x => x.logos);
const ROWS = [ALL.filter((_, k) => k % 2 === 0), ALL.filter((_, k) => k % 2 === 1)];
const pad = n => String(n).padStart(2, '0');
const Chev = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d={d ? 'M6 3l5 5-5 5' : 'M10 3 5 8l5 5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function OsPeople() {
  const [ref, seen, vis] = useSeen();
  const [hold, setHold] = useState(false);
  const n = ALUMNI.length;
  const run = seen && vis && !hold;
  const [i, setI] = useAuto(n, 5600, run);
  const a = ALUMNI[i];
  const go = d => setI(v => (v + d + n) % n);
  const holdOn = { onPointerEnter: () => setHold(true), onPointerLeave: () => setHold(false), onFocus: () => setHold(true), onBlur: () => setHold(false) };
  return (
    <div className={`os-scene os-people${seen ? ' is-in' : ''}`} ref={ref}>
      <div className="os-deckwrap" {...holdOn}>
        <div className="os-deckwrap__t">
          <p className="os-label"><i aria-hidden="true" />Alumni & recruiters</p>
          <h3 className="os-title"><span className="s">Behind every number, </span><span className="i">a person.</span></h3>

          <blockquote className="os-say" key={i} aria-live="polite">
            <span className="os-say__mark" aria-hidden="true">“</span>
            <p>{a.quote}</p>
            <footer><b>{a.name}</b><span>{a.role}, {a.org}</span></footer>
          </blockquote>

          <div className="os-deck__ctl">
            <button type="button" onClick={() => go(-1)} aria-label="Previous alumnus"><Chev /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next alumnus"><Chev d /></button>
            <span className="os-deck__n"><b>{pad(i + 1)}</b><span className="os-deck__line" aria-hidden="true">{run && <i key={i} />}</span>{pad(n)}</span>
          </div>
        </div>

        <ul className="os-deck" aria-label="Alumni">
          {ALUMNI.map((x, k) => {
            const p = (k - i + n) % n; // 0 = front, n-1 = the card just dealt away
            return (
              <li key={x.name} className="os-card" data-p={p === n - 1 ? 'out' : Math.min(p, 3)} style={{ zIndex: n - p }}>
                <button type="button" tabIndex={p === 0 ? -1 : 0} aria-label={`${x.name}, ${x.role} at ${x.org}`} onClick={() => setI(k)}>
                  <img src={x.img} alt="" loading="lazy" decoding="async" />
                  <span className="os-card__org">{x.org}</span>
                  <span className="os-card__cap"><b>{x.name}</b><small>{x.role}</small></span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="os-hire">
        <p className="os-hire__k"><span>Hiring from the class of 2026</span><b>116 recruiters</b><a href="#">And many more <span aria-hidden="true">↗</span></a></p>
        <div className="os-mq">
          {ROWS.map((row, r) => (
            <div className={`os-mq__row${r ? ' is-rev' : ''}`} key={r}>
              <ul className="os-mq__track" style={{ '--d': `${row.length * 3.4}s` }}>
                {[...row, ...row].map((l, k) => (
                  <li key={k} aria-hidden={k >= row.length || undefined} style={{ '--s': l.s, '--z': l.z }}>
                    <img src={l.src} alt={k < row.length ? l.name : ''} loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
