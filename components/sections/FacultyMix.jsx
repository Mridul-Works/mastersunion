'use client';
import { useEffect, useRef, useState } from 'react';

/* =========================================================================
   Faculty: "Taught by people who actually did it." (dark, one screen, no pinning).
   Replaces the old pinned Faculty section on the home page (that component is
   still in the repo, unused).

   Left: the 40 / 30 / 30 mix as three rows over a proportion bar. The open row's
   bar runs down its edge and the section moves to the next group by itself; it
   waits while you hover, focus or scroll away. Right: the open group's six faculty.
   Background: the MU section scribble, still (no draw-in or sweep). Mouse only:
   a torch that lights the scribble in the MU gradient around the cursor.
   Styles: styles/sections/fm.css. Follows DESIGN-SYSTEM.md (shared dark surface).
   ========================================================================= */
const U = 'https://cdn.unionstack.in/uploads/22102026/v1/';
const GROUPS = [
  { pct: 40, name: 'Industry practitioners', profiles: 24,
    desc: 'CEOs, founders and operators teaching what they’re building today.',
    people: [
      { name: 'Naveen Munjal', role: 'Managing Director', org: 'Hero Electric', img: U + 'Photo2.webp' },
      { name: 'Arjun Vaidya', role: 'Founder', org: 'Dr. Vaidya’s · V3 Ventures', img: U + 'Photo3.webp' },
      { name: 'Rajat Mathur', role: 'Managing Director', org: 'Morgan Stanley', img: U + 'Photo1.webp' },
      { name: 'Manoj Kohli', role: 'Former Country Head', org: 'SoftBank', img: U + 'Photo4.webp' },
      { name: 'Captain Raghu Raman', role: 'Former President', org: 'Reliance Industries', img: U + 'Photo5.webp' },
      { name: 'Rohit Kapoor', role: 'CEO, Food Marketplace', org: 'Swiggy', img: U + 'Photo6.webp' }
    ] },
  { pct: 30, name: 'Full-time faculty', profiles: 12,
    desc: 'PhDs from India’s and the world’s top institutions. FT50 / A* research.',
    people: [
      { name: 'Dr Bhupesh Manoharan', role: 'Dean', org: 'Ph.D., IIM Calcutta', img: U + 'Photo10.webp' },
      { name: 'Dr Nandini Seth', role: 'Assistant Professor, Quantitative Methods & Decision Sciences', org: 'Ph.D., IIM Bangalore', img: U + 'Photo11.webp' },
      { name: 'Dr Garima Chaklader', role: 'Assistant Professor, Economics', org: 'Ph.D., IIM Bangalore', img: U + 'Photo7.webp' },
      { name: 'Dr Vipin Sreekumar', role: 'Assistant Professor, Strategic Management', org: 'Ph.D., IIM Calcutta', img: U + 'Photo8.webp' },
      { name: 'Dr Kashika Sud', role: 'Assistant Professor, Organisational Behaviour', org: 'Ph.D., IIM Ahmedabad', img: U + 'Photo9.webp' },
      { name: 'Dr Manu Prasad', role: 'Assistant Professor, Organisational Behaviour & HRM', org: 'Ph.D., IIM Tiruchirappalli', img: U + 'Photo12.webp' }
    ] },
  { pct: 30, name: 'Visiting faculty', profiles: 27,
    desc: 'Professors from Harvard, Stanford, Wharton, Kellogg, Columbia, NYU, Cornell and Imperial.',
    people: [
      { name: 'Dr Zal Phiroz', role: 'Adjunct Professor, Supply Chain', org: 'Harvard University', img: U + 'Photo13.webp' },
      { name: 'Rajat Baijal', role: 'Adjunct Professor, Enterprise Risk', org: 'Columbia University', img: U + 'Photo14.webp' },
      { name: 'Dr Shad Morris', role: 'Professor of Global Strategy', org: 'Brigham Young University', img: U + 'Photo16.webp' },
      { name: 'Dr Lan Ma', role: 'Adjunct Professor of Business', org: 'NYU Stern', img: U + 'Photo17.webp' },
      { name: 'Dr Rajesh Bhargave', role: 'Associate Professor of Marketing', org: 'Imperial College London', img: U + 'Photo18.webp' },
      { name: 'Daniel G. Van Der Vliet', role: 'Executive Director, Family Business', org: 'Cornell University', img: 'https://images.mastersunion.link/uploads/06112025/v1/masterDaniel.webp' }
    ] }
];
const STATS = [
  { n: 500, suf: '+', label: 'Faculty' },
  { n: 60, suf: '+', label: 'PhDs' },
  { n: 12, suf: '', label: 'Visiting-faculty schools' }
];
const DUR = 7000; // ms each group stays open
// the MU section scribble (DESIGN-SYSTEM.md › Scribble, section, dark), inlined so it can be drawn
const SCRIBBLE = 'M-164 387.212C-147.119 369.818 -125.412 360.277 -106.971 348.005C-17.4185 288.409 69.1719 220.298 155.151 150.011C206.518 108.019 257.948 67.2237 311.064 30.4309C311.281 30.2804 341.626 5.91849 338.531 19.0609C329.943 55.5292 311.372 93.4545 299.292 126.879C245.031 277.013 189.206 425.955 133.176 574.62C97.1881 670.107 59.3973 764.038 23.5664 859.652C11.5971 891.592 -2.04264 920.771 29.5832 883.568C205.884 676.18 371.772 447.719 542.84 230.777C578.865 185.092 615.581 136.123 656.897 101.003C677.241 83.7103 662.768 120.875 658.467 132.76C643.344 174.548 626.112 214.678 609.025 254.693C600.965 273.567 565.196 344.67 606.147 301.741C684.1 220.023 753.462 120.972 831.907 40.2325C852.527 19.0095 880.605 -9.47058 906.201 -18.9696C961.974 -39.6676 901.828 104.545 899.661 111.197C852.406 256.241 798.712 396.481 751.596 541.686C750.342 545.551 728.092 615.459 726.483 624.804C717.894 674.685 764.038 654.162 778.017 648.72C848.475 621.293 908.985 560.929 970.293 504.832C975.267 500.281 1036.06 436.913 1019.73 486.797C1005.950 528.898 984.916 566.081 967.153 604.417C965.032 608.995 926.155 693.21 947.795 673.42C1029.05 599.111 1099.38 489.039 1171.46 397.013C1233.4 317.936 1295.24 237.83 1361.12 166.086C1364.89 161.978 1395.74 122.348 1389.37 158.245C1379.95 211.339 1355.4 257.276 1341.76 308.014C1327.92 359.537 1333.42 387.455 1374.2 387.996C1438.03 388.842 1501.08 361.909 1563.6 346.437C1582.7 341.71 1620.73 327.269 1634.49 358.591C1650.21 394.357 1627.36 447.207 1622.72 482.876C1603.03 634.081 2000.42 392.607 2035 373.097';

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Scribble({ id, cls }) {
  return (
    <svg className={`fm-scrib ${cls}`} viewBox="0 0 1440 727" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#A9DCE6" /><stop offset=".26" stopColor="#CFE4CF" /><stop offset=".52" stopColor="#F4E2AE" />
          <stop offset=".76" stopColor="#F0C9A2" /><stop offset="1" stopColor="#E6A989" />
        </linearGradient>
      </defs>
      <path className="fm-scrib__p" d={SCRIBBLE} pathLength="1" stroke={cls === 'is-base' ? undefined : `url(#${id})`} />
    </svg>
  );
}

export default function FacultyMix() {
  const secRef = useRef(null);
  const [g, setG] = useState(0);
  const [seen, setSeen] = useState(false);   // first arrival: draw the scribble, count the stats up
  const [away, setAway] = useState(true);
  const [hold, setHold] = useState(false);
  const [counts, setCounts] = useState(STATS.map(s => s.n)); // server / no-JS: the real numbers

  // with JS and motion allowed, the stats start at 0 (off screen) and count up when the section arrives
  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setCounts(c => (seen ? c : STATS.map(() => 0)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([en]) => {
      setAway(!en.isIntersecting);
      if (en.isIntersecting) setSeen(true);
    }, { threshold: .3 });
    if (secRef.current) io.observe(secRef.current);
    return () => io.disconnect();
  }, []);

  // count up once, on first arrival
  useEffect(() => {
    if (!seen) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf, t0;
    const step = t => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / 1600), e = 1 - (1 - k) ** 4;
      setCounts(STATS.map(s => Math.round(s.n * e)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen]);

  // the torch: cursor position inside the section
  const torch = ev => {
    if (ev.pointerType !== 'mouse') return;
    const r = secRef.current.getBoundingClientRect();
    secRef.current.style.setProperty('--mx', `${ev.clientX - r.left}px`);
    secRef.current.style.setProperty('--my', `${ev.clientY - r.top}px`);
  };

  const go = n => setG((n + GROUPS.length) % GROUPS.length);
  const grp = GROUPS[g];

  return (
    <section
      className={`fm${seen ? ' is-in' : ''}${hold || away ? ' is-hold' : ''}${away ? ' is-away' : ''}`}
      id="faculty"
      ref={secRef}
      aria-labelledby="fmTitle"
      onPointerMove={torch}
      style={{ '--dur': DUR + 'ms' }}
    >
      {/* background: the still scribble, and its gradient twin under the mouse torch */}
      {/* The faculty photos have the scribble baked into their dark backdrop. This tone curve sends
          everything darker than ~30% grey to black (the backdrop and the scribble both), and leaves
          skin, hair highlights and clothes as they are. Used by .fm-card__pic. */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="fmCrush" colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 0 0 .3 .4 .5 .6 .7 .8 .9 1" />
            <feFuncG type="table" tableValues="0 0 0 .3 .4 .5 .6 .7 .8 .9 1" />
            <feFuncB type="table" tableValues="0 0 0 .3 .4 .5 .6 .7 .8 .9 1" />
          </feComponentTransfer>
        </filter>
      </svg>

      <div className="fm-bg" aria-hidden="true">
        <Scribble id="fmG1" cls="is-base" />
        <Scribble id="fmG2" cls="is-lit" />
      </div>

      <div className="fm__wrap">
        <header className="fm__top">
          <div className="fm__intro">
            <p className="fm__label"><i aria-hidden="true" />Faculty</p>
            <h2 className="fm__title" id="fmTitle">
              <span className="s">Taught by people who </span>
              <span className="i">actually did it.</span>
            </h2>
            <p className="fm__lede">
              Forty per cent of teaching comes from people currently running businesses. Thirty per cent from full-time
              faculty with doctorates. Thirty per cent from visiting professors at Harvard, Wharton, Cornell and Columbia.
            </p>
          </div>
          <dl className="fm__stats">
            {STATS.map((s, k) => (
              <div key={s.label} style={{ '--k': k }}>
                <dd>{counts[k]}{s.suf}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </header>

        <div
          className="fm__body"
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={ev => { if (!ev.currentTarget.contains(ev.relatedTarget)) setHold(false); }}
        >
          {/* ---------- left: the mix ---------- */}
          <div className="fm-mix">
            <div className="fm-mix__head">
              <span>The 40 / 30 / 30 mix</span>
              <a href="#" className="fm-mix__all">Show all <Arrow /></a>
            </div>
            {/* the proportion bar: one segment per group, at its real share */}
            <div className="fm-ratio" aria-hidden="true">
              {GROUPS.map((x, k) => <i key={k} className={k === g ? 'is-on' : ''} style={{ flexGrow: x.pct }} />)}
            </div>
            <div className="fm-rows" role="tablist" aria-label="Faculty groups" aria-orientation="vertical"
              onKeyDown={ev => {
                const s = ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowUp' ? -1 : 0;
                if (!s) return;
                ev.preventDefault();
                const n = (g + s + GROUPS.length) % GROUPS.length;
                go(n); ev.currentTarget.children[n]?.focus();
              }}>
              {GROUPS.map((x, k) => (
                <button key={x.name} type="button" role="tab" id={`fmTab${k}`} aria-selected={k === g} aria-controls="fmGrid"
                  tabIndex={k === g ? 0 : -1} className={`fm-row${k === g ? ' is-on' : ''}`} onClick={() => go(k)}>
                  <span className="fm-row__bar" aria-hidden="true">{k === g && <i key={g} onAnimationEnd={() => go(g + 1)} />}</span>
                  <b className="fm-row__pct">{x.pct}<small>%</small></b>
                  <span className="fm-row__t">
                    <strong>{x.name}</strong>
                    <span>{x.desc}</span>
                  </span>
                  <span className="fm-row__n">{x.profiles} profiles</span>
                </button>
              ))}
            </div>
          </div>

          {/* ---------- right: the open group's faculty ---------- */}
          <div className="fm-grid" id="fmGrid" role="tabpanel" aria-labelledby={`fmTab${g}`} key={g}>
            {grp.people.map((p, j) => (
              <article className="fm-card" key={p.name} style={{ '--i': j }}>
                <div className="fm-card__ph">
                  <img className="fm-card__pic" src={p.img} alt={p.name} loading="lazy" decoding="async" draggable="false" />
                </div>
                <div className="fm-card__cb">
                  <strong>{p.name}</strong>
                  <span className="fm-card__role" title={p.role}>{p.role}</span>
                  <span className="fm-card__org"><i aria-hidden="true" />{p.org}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
