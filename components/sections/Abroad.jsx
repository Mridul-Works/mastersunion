'use client';
import { useEffect, useRef, useState } from 'react';
/* =========================================================================
   Terms abroad (light). After the outcomes story, whose last chapter is dark.
     head     label, title, lede, the immersions link; three numbers on the right
     rotator  two bare lines of logos in the container (academic, then corporate). Every 3.2s all
              logos turn at once in 3D, right to left, to the next page; a tilt follows the cursor
   CONTENT and logos: the live homepage, mastersunion.org (Academic Partnerships, Dec 2026).
   Styles: styles/sections/ab.css.
   ========================================================================= */
const A = 'https://mastersunion.org/__l5e/assets-v1/';
/* [name, logo, place, country code, optical scale for logos drawn small in their file] */
const ACADEMIC = [
  ['Warwick Business School', 'a4f910c5-296f-4eff-bc17-90324ff09096/wbs.png', 'Coventry, United Kingdom', 'UK', 1.3],
  ['ESCP Business School', 'f03ad04c-32a4-43ab-9c5b-0c096dc99d5b/escp.png', 'Paris, France', 'FR'],
  ['SDA Bocconi School of Management', '7fac5d94-235e-4af9-b44a-8f19a94bf75c/sda-bocconi.webp', 'Milan, Italy', 'IT'],
  ['Nanyang Business School, NTU', '055a9d2e-6c61-4f21-937b-a2ce26a9716b/nbs.webp', 'Singapore', 'SG', 1.15],
  ['Babson College', '52e62928-ffe0-4683-b1fb-cdfd2e4bedf7/babson.png', 'Massachusetts, USA', 'US'],
  ['Ivey Business School', 'e1741663-e0ed-4839-a8f7-0ce41ec390f5/ivey.webp', 'Ontario, Canada', 'CA'],
  ['Foster School of Business', '7bbba1de-50dd-48ca-be75-02b51b4cad4b/foster.png', 'Seattle, USA', 'US'],
  ['Illinois Tech', 'f1667d80-141a-4ff4-8d7a-a7a1460e4105/illinois-tech.png', 'Chicago, USA', 'US'],
  ['University of California, Berkeley', 'bb3f02e1-ac4b-4040-b2ed-7704a9d58d52/uc.png', 'California, USA', 'US', 1.6],
  ['Singapore Management University', '8d99444f-5006-4f0c-9ffe-07e280a10e3f/smu.png', 'Singapore', 'SG'],
  ['Griffith University', '1fd97b74-7ece-4ba7-bdda-202051b1bf5b/griffith.png', 'Queensland, Australia', 'AU']
];
const CORPORATE = [
  ['Porsche', '30dd8f86-35a7-4a81-8970-571d34106276/porsche.png', 1.3],
  ['Philips', '91b7945e-be7e-46a1-a7f0-5d7b2ad5e5b8/philips.png'],
  ['Heineken', 'a138f3f3-f8e8-4e83-a794-5a1cb8ea514b/heineken.png'],
  ['Rabobank', '6c9ef64f-f5b5-4347-824f-a7e18b009f04/rabobank.png'],
  ['Rakuten', 'd489346e-500a-4b12-994e-ec7c8f582fd1/rakuten.png'],
  ['Agoda', '3ae1c013-188c-4ed0-8424-a43571b37665/agoda.png'],
  ['Nissan', 'c06039dd-dea3-4ca3-8551-cd2ec9192d38/nissan.png'],
  ['Station F', '44d2103f-40d7-4523-939a-4c234511daa9/station-f.png'],
  ['United Nations', '93ae76b9-949c-489e-9752-bb1963bda816/united-nations.png', 1.3],
  ['Godrej Industries', '932cea5d-5302-44a0-9d24-592a6466f519/godrej.webp'],
  ['ITC', '1ea8f0fb-ca9a-4b7f-a027-a6b2ff2dbe1b/itc.png', 1.25],
  ['Infosys', '9dee580e-763d-4a5a-a893-e0b9083c9050/infosys.png'],
  ['Zepto', '3d9aef53-93ec-4ee3-8f30-39cf702dfe5d/zepto.png'],
  ['CRED', '23e6e57f-0410-4028-b76a-db2a84d46d00/cred.webp'],
  ['Amul', '5b66b59c-7476-41a3-b1af-45df0b0929e5/amul.png'],
  ['NSE', '94db579b-6895-4fe0-a0ea-f0e8049a0d57/nse.png'],
  ['Lenskart', 'd0603400-50e6-4db6-8b31-09f5131bc3d0/lenskart.png']
];
const STATS = [['13', 'Partner schools'], ['9', 'Countries'], ['4 wks', 'Avg. immersion']];

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* one line of the rotator: n slots that all turn at once. Each turn pages through the list
   (the next n logos), every old logo swinging away to the left in 3D as the new one swings in
   from the right. A tilt follows the cursor over each logo. */
function Lane({ items, n, tick }) {
  const page = tick, prev = tick - 1;
  const at = (p, i) => items[(((p * n + i) % items.length) + items.length) % items.length];
  const tilt = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 24 + 'deg');
    e.currentTarget.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 20 + 'deg');
  };
  const flat = e => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg'); };
  return (
    <ul className="ab__lane" style={{ '--n': n }}>
      {Array.from({ length: n }, (_, i) => {
        const cur = at(page, i), old = tick > 0 ? at(prev, i) : null;
        return (
          <li key={i} onPointerMove={tilt} onPointerLeave={flat} style={{ '--py': (n > 1 ? -((i - (n - 1) / 2) / ((n - 1) / 2)) * 18 : 0) + 'deg' }}>
            {old && <img key={'p' + tick} className="is-out" src={A + old[1]} alt="" aria-hidden="true" style={old[2] ? { '--s': old[2] } : undefined} />}
            <img key={'c' + tick} className={tick ? 'is-in' : ''} src={A + cur[1]} alt={cur[0]} title={cur[0]} decoding="async" style={cur[2] ? { '--s': cur[2] } : undefined} />
          </li>
        );
      })}
    </ul>
  );
}

const ACAD = ACADEMIC.map(([n, f, , , s]) => [n, f, s]);

export default function Abroad() {
  const box = useRef(null);
  const [n, setN] = useState(6);
  const [hold, setHold] = useState(true);
  const [tick, setTick] = useState(0);
  useEffect(() => { if (hold) return; const t = setInterval(() => setTick(x => x + 1), 3200); return () => clearInterval(t); }, [hold]);
  useEffect(() => { setTick(0); }, [n]);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mq = matchMedia('(max-width: 760px)');
    const fit = () => { const w = innerWidth; setN(mq.matches ? 3 : w <= 1100 ? 5 : 7); };
    fit(); addEventListener('resize', fit);
    let seen = false, over = false;
    const sync = () => setHold(reduce || !seen || over);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: .3 }); io.observe(el);
    const on = () => { over = true; sync(); }, off = () => { over = false; sync(); };
    el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off);
    return () => { removeEventListener('resize', fit); io.disconnect(); el.removeEventListener('pointerenter', on); el.removeEventListener('pointerleave', off); };
  }, []);
  return (
    <section className="ab" aria-labelledby="abT">
      <div className="ab__wrap">
        <header className="ab__head">
          <div>
            <p className="ab__label"><i aria-hidden="true" />Academic partnerships</p>
            <h2 className="ab__title" id="abT"><span className="s">Terms abroad </span><span className="i">that actually count.</span></h2>
            <p className="ab__lede">
              Credit-bearing immersions at Imperial, SMU and CUHK, with certificates issued by the host institution, not a tour
              with photographs. Alongside academics, we partner deeply with India’s most iconic companies to bring real boardrooms,
              factories and trading floors into the classroom.
            </p>
            <a className="ab__link" href="https://mastersunion.org/immersions">Immersion programmes <Arrow /></a>
          </div>
          <dl className="ab__stats">
            {STATS.map(([v, l]) => <div key={l}><dd>{v}</dd><dt>{l}</dt></div>)}
          </dl>
        </header>

        <div className="ab__rot" ref={box} aria-label="Academic and corporate partners">
          <Lane items={ACAD} n={n} tick={tick} />
          <Lane items={CORPORATE} n={n} tick={tick} />
        </div>
      </div>
    </section>
  );
}
