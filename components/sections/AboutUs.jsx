'use client';
import { useEffect, useRef, useState } from 'react';

/* =====================================================================
   About us, in the MU theme: sections alternate black and white, headings
   pair Galano with a Fraunces italic in the MU gradient, labels carry the
   gradient dot, content sits in the 1240 container. Lenis smooths the scroll;
   one scroll loop writes the CSS variables the motion reads.
     hero (D)        the campus frame opens to full bleed as you scroll
     aim (L)         words fly up out of 3D depth into place, gradient filled
     info (D)        who we are; the three pillars on a scroll-driven 3D card flow;
                     the numbers on a split-flap board
     why (L)         a 3D prism rolls from Vision to Mission as the text reveals
     approach (D)    cards that stick and stack; the copy and a 3D letter beside
                     them turn over with each card
     story (L)       2020 → 2025: the year stays pinned and rolls
     recognition (D) one pinned slide frame: rankings → awards → accreditations, each a big
                     word, a turning seal, a line of copy and a spec list
     people (L)      the same frame, dark: one leader per slide; who we are
     press (D)       the same frame: the clippings, oldest first, turning on their own
     close (D)
   Styles: styles/sections/au.css
   ===================================================================== */

const M = 'https://mastersunion.org';
const A = M + '/__l5e/assets-v1/';
const P = 'https://images.mastersunion.link/uploads/07122026/v1/';
const PH = {
  campus: A + '822ab09c-327d-4042-8b78-7154999cdab7/mu-campus-building.png',
  build: P + 'campus-build.webp', grads: P + 'careers-graduation.webp', grads2: P + 'placements-grads.webp',
  faculty: P + 'faculty-speaker.webp', fellows: P + 'founders-fellowship.webp', hyrox: P + 'hyrox-campus-story.webp',
  immersion: P + 'immersion-slide.webp', table: P + 'ten-things-cover.webp',
  studio: A + '7d0e6423-61b6-4d80-a31e-963f2745a9b2/entrepreneurship-students.webp',
  mela: 'https://images.mastersunion.link/uploads/07122026/v2/d2c-dropshipping-mela.webp',
  founder: A + '6495cfde-896d-4a76-83a1-4576ad81b69e/founder-pratham.webp',
  speaker: P + 'demo-day-speaker.webp',
};

const CHAPTERS = [['approach', 'Approach'], ['story', 'Story'], ['awards', 'Recognition'], ['people', 'People']];
const AIM = 'Our aim is to become a global top 10 B-school, setting new benchmarks in business education through innovation, industry connect, and impact.';
const INFO = [
  'Headquartered in Gurugram, Masters’ Union University teaches students to run real businesses, deploy live capital and ship real work before they graduate. Founders, CXOs and practitioners teach here — no filler theory, no passive classrooms.',
  'At Masters’ Union University we teach business by doing business. Students build ventures, run funds and ship products alongside industry mentors because leadership is learned when you launch, not when you listen.',
];
const PILLARS = [['Operator-led classrooms', PH.studio], ['Live capital, live companies', P + 'food-lab-packaging.webp'], ['Outcomes, not attendance', P + 'creator-challenge.webp']];
const STATS = [['2020', 'Established'], ['2K+', 'Students on campus'], ['200+', 'Mentors & practitioners'], ['500+', 'Recruiting partners'], ['6', 'Shark Tank startups']];
const AIM_W = AIM.split(' ');
/* a fixed, varied tilt per word for the 3D entrance (deterministic, so server and client agree) */
const AIM_R = AIM_W.map((_, i) => ((i * 47) % 11 - 5) * 9);
const padC = (t, n) => { const u = t.toUpperCase().slice(0, n), l = Math.floor((n - u.length) / 2); return (' '.repeat(l) + u + ' '.repeat(n)).slice(0, n).split(''); };
/* [label, text, the phrase that fills with the gradient] */
const WHY = [
  ['Vision', 'To iterate an education model that', 'maximises human potential.'],
  ['Mission', 'To build a globally eminent institution that continuously challenges pedagogy & processes to deliver', 'unparalleled human growth.'],
];
/* [title, lead, body, photo]: copy as on mastersunion.org/about-us */
const UNION = [
  ['Unconventional', 'No lecture halls. Boardrooms.', 'We break away from traditional B-school playbooks, blending CXO-led classes, live projects and boardroom learning instead of lecture halls.', PH.faculty],
  ['Network Capital', 'Your classmates are your cap table.', 'Your classmates, faculty and guest speakers are your investors, mentors and collaborators — an ever-growing asset for life.', PH.grads],
  ['Immersions', 'Learning that leaves campus.', 'From headquarters of Fortune 500 companies to rural India, every term takes you somewhere new to understand how business works on the ground.', PH.immersion],
  ['Operator Mindset', 'Build, run, scale — then present.', 'We teach you to build, run and scale — not just strategise. You’ll get your hands dirty before you ever pick up the PowerPoint.', PH.mela],
  ['No Finish Line', 'Graduation is a checkpoint.', 'Learning here doesn’t end at graduation. Our alumni, mentors and resources stay with you as your career evolves.', PH.hyrox],
];
/* the timeline as on mastersunion.org/about-us; photos illustrate the theme of the year */
const STORY = [
  { y: '2020', t: 'The “unofficial” launch', img: PH.table, k: [['12,000', 'Website visits in 12 hours'], ['72', 'First early adopters']],
    pts: ['Website went live and HT Mint carried the news — 12,000 visits in under 12 hours.', '72 early adopters took a bet on an institution that didn’t even exist on Google Maps.'] },
  { y: '2021', t: 'Second cohort comes aboard', img: PH.fellows, k: [['66', 'Cohort 2 students'], ['$1M+', 'Student startup funding']],
    pts: ['66 more students expanded the community and carried a young legacy forward.', 'Nithin Kamath addressed Cohort 1. Student startups BullSpree and EIGHT raised $1M+.'] },
  { y: '2022', t: 'Undergraduate launch', img: P + 'entrepreneurship-students1.webp', k: [['₹33 LPA', 'Average salary'], ['<10%', 'Acceptance rate']],
    pts: ['Sanjeev Bikhchandani inspired Cohort 2 on campus; average salary jumped to ₹33 LPA.', '3,000 applications produced a record low acceptance rate of under 10%.', 'The undergraduate programme blending tech, business and real-world work launched.'] },
  { y: '2023', t: 'Campus growth & startup wins', img: PH.build, k: [['35,000', 'Sq. ft. campus'], ['200+', 'Mentor network']],
    pts: ['A 35,000 sq. ft. experiential campus opened, doubling collaborative learning space.', 'Mentor network crossed 200+ leaders from Bain, BCG, Google and Microsoft.', '6 affiliated startups featured on Shark Tank — the most by any institution.'] },
  { y: '2024', t: 'Convocation & global recognition', img: PH.grads2, k: [['₹34.07 LPA', 'Average package'], ['Top 10', 'Global rank quest']],
    pts: ['Peyush Bansal graced the 3rd Convocation; average package of ₹34.07 LPA.', 'Critical global memberships furthered the Top 10 global rank quest.', 'Top B-school MBAs, including Harvard, began annual India Immersion visits.'] },
  { y: '2025', t: 'GenAI Lab & a new campus era', img: PH.speaker, k: [['2,000', 'Students on campus'], ['GenAI', 'PwC lab launched']],
    pts: ['PwC and MU launched a next-gen GenAI Lab for students.', 'Shri Jagdeep Dhankhar honoured the 4th Convocation.', 'At 2,000 students, a new campus opened with AI Labs.', 'A scholarship and seed fund launched to back non-traditional founders.'] },
];
const MIX = [['Students', 61.3, 38.7], ['Employees', 48, 52]];

const PEOPLE = [
  ['Pratham Mittal', 'Founder, Masters’ Union University', '9ffc3611-e9ff-49f1-b04b-2962051869c2/pratham-mittal.webp'],
  ['Nikhil Mittal', 'Managing Director, Executive Education', 'daef923a-cb96-4b29-8061-a582b3245c4a/nikhil-mittal.webp'],
  ['Kamayani Sadhwani', 'Senior Director, UG Programme', '21222d7b-9955-4b63-bc1b-22ab28ff72c0/kamayani-sadhwani.webp'],
  ['Dr. Bhupesh Manoharan', 'Dean, Academics', '61705b1c-4976-489c-9a58-59c60cfb7f29/bhupesh-manoharan.webp'],
  ['Sudhanshu Garg', 'Senior Director, Master Relations', '085be063-6485-409a-ba67-483c5bb0fde3/sudhanshu-garg.webp'],
  ['Ankit Madan', 'Director, Student Experience', 'b6e458de-43c0-4053-9f92-88ca72b1999e/ankit-madan.webp'],
  ['Abhishek Kaul', 'Senior Director, Global Corporate Engagements', '12f1a0cb-58cf-4742-957d-eaf81a15cf0a/abhishek-kaul.webp'],
  ['Ojasvi Ghosal', 'Senior Director, Finance – CFO', '06fb8bcc-7e93-4ef6-97ff-ead56c41d46c/ojasvi-ghosal.webp'],
  ['Rachit Jain', 'Director, Human Relations', '848bf5d0-056b-44cc-96b5-d8918de11194/rachit-jain.webp'],
];

const RANKS = [
  [5, 'India’s Top B-Schools for One-Year Programmes', 'Business World', '2025'],
  [3, 'India’s Private B-Schools', 'EducationWorld', '2025'],
  [5, 'India’s Emerging Private B-Schools', 'Outlook-ICARE', '2026'],
  [8, 'India’s Private B-Schools for One-Year PGP Programmes', 'IIRF India MBA Rankings', '2026'],
];
/* [tier, title, issuer, year, description]: copy as on mastersunion.org/about-us */
const AWARDS = [
  ['Gold', 'Startup Ecosystem', 'ET Education', '2025', 'Recognising a sustained, institution-led startup ecosystem with strong industry linkage and founder outcomes.'],
  ['Bronze', 'Reimagine Education', 'QS Reimagine Education', '2025–26', 'Recognising innovation in business education, selected from 1,200+ global entries reviewed by international experts.'],
  ['Certified', 'QS I-GAUGE IOH Certification', 'QS I-GAUGE IOH', '2025–26', 'Awarded to institutions meeting QS benchmarks for campus wellbeing, engagement and overall student experience.'],
  ['Certified', 'Institutional Excellence Certification', 'Indian Education Congress & Awards', '2026', 'Recognising strong performance across comprehensive student outcomes and innovation.'],
  ['Winner', 'Best Use of AI in Education', 'World Education Summit', '2026', 'Recognising institutions using AI to improve learning, access and operational efficiency.'],
  ['#1', 'Enabling Start-Up Culture', 'Financial Express AIconic Awards', '2026', 'Recognising excellence in entrepreneurship, innovation, incubation and startup support.'],
  ['Gold', 'Industry Partnerships & Employability', 'EducationWorld Grand Jury Awards', 'Jury', 'Recognising strong industry integration and career outcomes for graduates.'],
];
/* [short, name, status, description] */
const ACCRED = [
  ['BSIS', 'Business School Impact System (BSIS)', 'Label awarded', 'BSIS by EFMD Global recognises business schools for impact in industry engagement, societal contribution and regional development beyond academics.'],
  ['AACSB', 'AACSB', 'Member', 'The world’s largest network of business schools and corporate partners, recognised globally as the benchmark for quality, excellence and impact in business education.'],
  ['EFMD', 'EFMD Global', 'Member', 'A leading international association for management education, advancing excellence, innovation and global best practices across business schools worldwide.'],
  ['EDAF', 'EDAF (EFMD Global Deans Across Frontiers)', 'Peer advisory visit completed', 'An international assessment, advisory and mentoring framework by EFMD Global. Masters’ Union University has completed the EDAF Peer Advisory Visit, received the Peer Advisory Review Report and is in the final stage of the process.'],
  ['BGA', 'Business Graduates Association (BGA)', 'Institutional member, 2026', 'Institutional membership demonstrating commitment to responsible leadership, global engagement and internationally benchmarked standards.'],
];
const FOOT = [
  ['Programmes', [['Undergraduate', '/#programs'], ['Postgraduate', '/#programs'], ['Executive', '/#programs'], ['Family Business', '/#programs'], ['Immersions', '/#programs'], ['Executive Coaching', '/#programs']]],
  ['Campus', [['Faculty', '/faculty'], ['Startups & Ventures', '/'], ['Food Lab', 'https://foodlab.mastersunion.org'], ['MU Ventures', '/'], ['Life at MU', '/experience-mastersunion']]],
  ['Connect', [['Admissions & Events', '/events'], ['News & Media', '/news-and-media'], ['Newsletters & Publications', '/'], ['About Masters’ Union', '/about-us']]],
];
/* oldest first: the coverage reads as the story it tells */
const PRESS = [
  ['Can the experiential learning of Masters’ Union be the Indian MBA alternative?', 'Forbes India', 'May 2023'],
  ['PwC India partners with Masters’ Union to equip future leaders', 'Big News Network', 'Nov 2024'],
  ['Masters’ Union reports ₹33.39 LPA average for the 2025 cohort', 'Education World', 'Nov 2025'],
  ['5 UAE companies recruit 13+ students from Masters’ Union — a regional first', 'Khaleej Times', 'Nov 2025'],
  ['Leading business school Masters’ Union places 30 students in global companies', 'The Hindu BusinessLine', 'Dec 2025'],
  ['Gurugram B-school records strongest placement season; high recruiter interest', 'Financial Express', 'Dec 2025'],
  ['Indian B-schools see rising global demand for tech-skilled graduates', 'India Today', 'Dec 2025'],
  ['A new generation of institutions is trying to find India’s next founders', 'Economic Times', 'Mar 2026'],
];
/* a fixed lean for each clipping in the pile */
const CLIP_R = [-3.5, 2.5, -1.5, 3.5, -2.5, 1.5, -3, 2];
const pad = n => String(n).padStart(2, '0');

/* ---- the slides: one big word, one object, a line of copy, a short spec list ---- */
const RANK_W = ['One-Year', 'Private', 'Emerging', 'PGP'];
const AWARD_W = ['Startups', 'Reimagine', 'Wellbeing', 'Excellence', 'AI', 'Culture', 'Employability'];
const ACC_C = ['Label', 'Member', 'Member', 'Visited', 'Member'];
const ring = parts => { const t = parts.join(' • ').toUpperCase() + ' • '; return t.repeat(Math.max(1, Math.round(58 / t.length))); };
const REC = [
  ...RANKS.map(([n, t, s, y], i) => ({ g: 0, w: RANK_W[i], seal: { c: '#' + n, s: 'Rank', ring: ring([s, y]), tone: 'mu' },
    copy: 'Ranked #' + n + ' among ' + t + ' by ' + s + '.', big: t, facts: [s, y, 'Rank #' + n] })),
  ...AWARDS.map(([tier, t, by, y, d], i) => ({ g: 1, w: AWARD_W[i], seal: { c: tier, s: y === 'Jury' ? 'Grand Jury' : y, ring: ring([by]), tone: tier === 'Gold' ? 'gold' : tier === 'Bronze' ? 'bronze' : 'mu' },
    copy: d, big: tier === 'Gold' || tier === 'Bronze' ? tier + ' — ' + t : tier === '#1' ? '#1 for ' + t : t, facts: [by, y === 'Jury' ? 'Grand Jury' : y, tier] })),
  ...ACCRED.map(([sh, n, st, d], i) => ({ g: 2, w: sh, seal: { c: ACC_C[i], s: sh, ring: ring([n.replace(/ \(.*\)/, ''), st]), tone: 'mu' },
    copy: d, big: n, facts: [st, i === 1 || i === 4 ? 'Membership' : 'EFMD Global'] })),
];
const REC_G = [['Rankings', 0, RANKS.length], ['Awards', RANKS.length, AWARDS.length], ['Accreditations', RANKS.length + AWARDS.length, ACCRED.length]];

const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => typeof window !== 'undefined' && matchMedia('(pointer: fine)').matches;
const clamp01 = v => Math.min(1, Math.max(0, v));

const Arrow = ({ s = 14 }) => (
  <svg viewBox="0 0 16 16" width={s} height={s} aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Label = ({ children }) => <p className="au-label" data-r><i aria-hidden="true" />{children}</p>;
const Title = ({ s, i, id, as: T = 'h2' }) => (
  <T className="au-title" id={id} data-r>
    <span className="au-mask"><span className="s">{s}</span></span>{' '}
    <span className="au-mask"><span className="i">{i}</span></span>
  </T>
);

function Count({ to, dec = 0, suf = '' }) {
  const ref = useRef(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    if (reduced()) return;
    setV(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const f = t => { const k = Math.min(1, (t - t0) / 1500); setV(to * (1 - Math.pow(1 - k, 4))); if (k < 1) raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    }, { threshold: .5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{v.toFixed(dec)}{suf}</span>;
}

/* words light up as the paragraph crosses the screen (the scroll loop writes --p on [data-sp]) */
const Lit = ({ text, className = '' }) => {
  const words = text.split(' ');
  return (
    <p className={'au-lit ' + className} data-sp style={{ '--n': words.length }} aria-label={text}>
      {words.map((w, i) => <span key={i} style={{ '--i': i }} aria-hidden="true">{w} </span>)}
    </p>
  );
};

/* vision / mission: words darken as you read; the closing phrase fills with the gradient */
const WhyText = ({ a, b, i: k }) => {
  const aw = a.split(' '), bw = b.split(' '), n = aw.length + bw.length;
  return (
    <p className="au-why__t" data-why={k} style={{ '--n': n }} aria-label={a + ' ' + b}>
      {aw.map((w, i) => <span key={i}><span className="au-w" style={{ '--i': i }} aria-hidden="true">{w}</span> </span>)}
      <span className="au-why__hl">{bw.map((w, i) => <span key={i}><span className="au-w" style={{ '--i': aw.length + i }} aria-hidden="true">{w}</span>{i < bw.length - 1 ? ' ' : ''}</span>)}</span>
    </p>
  );
};

/* one split-flap tile: the old character's top half falls, the new one's bottom half lands */
function Flap({ ch, d = 0 }) {
  const [cur, setCur] = useState(ch), [prev, setPrev] = useState(ch), [n, setN] = useState(0);
  useEffect(() => {
    if (ch === cur) return;
    const t = setTimeout(() => { setPrev(cur); setCur(ch); setN(x => x + 1); }, d);
    return () => clearTimeout(t);
  }, [ch]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <span className="au-flap" aria-hidden="true">
      <span className="au-flap__t">{cur}</span>
      <span className="au-flap__b">{prev}</span>
      <span key={'t' + n} className={'au-flap__ft' + (n ? ' go' : '')}>{prev}</span>
      <span key={'b' + n} className={'au-flap__fb' + (n ? ' go' : '')}>{cur}</span>
    </span>
  );
}

/* a circular seal: the ring of text turns slowly round the tier */
const Seal = ({ c, s: sub, ring: r, tone, id }) => (
  <div className="au-seal" data-tone={tone}>
    <svg viewBox="0 0 200 200" className="au-seal__ring" aria-hidden="true">
      <defs><path id={id} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
      <text><textPath href={'#' + id} textLength="500" lengthAdjust="spacing">{r}</textPath></text>
    </svg>
    <b data-long={c.length > 6}>{c}</b><small>{sub}</small>
  </div>
);

/* the slide frame: the big word rolls letter by letter, the object turns in over two soft
   circles, the copy and the spec list cross-fade. Every slide's parts are stacked; data-s
   (past / on / next) moves them. */
function Frame({ items, at, dark, label, side, copy, nav, obj }) {
  const st = i => (i < at ? 'past' : i === at ? 'on' : 'next');
  return (
    <div className={'au-fr' + (dark ? ' is-dark' : '')} style={{ '--at': at }}>
      <div className="au-fr__top"><span className="au-fr__lab"><i aria-hidden="true" />{label}</span><span className="au-fr__side">{side}</span></div>
      <div className="au-fr__word" aria-hidden="true">
        {items.map((it, i) => (
          <span key={i} data-s={st(i)} style={{ '--len': Math.max(it.w.length, 5) }}>
            {it.w.split('').map((ch, j) => <i key={j} style={{ '--j': j }}>{ch}</i>)}
          </span>
        ))}
      </div>
      <div className="au-fr__blobs" aria-hidden="true"><i /><i /><svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" /></svg></div>
      <div className="au-fr__obj">
        {items.map((it, i) => <div key={i} className="au-fr__o" data-s={st(i)} aria-hidden={i !== at}>{obj(it, i)}</div>)}
      </div>
      <div className="au-fr__copy">
        {copy ? <p className="au-fr__c" data-s="on">{copy}</p> : items.map((it, i) => <p key={i} className="au-fr__c" data-s={st(i)} aria-hidden={i !== at}>{it.copy}</p>)}
      </div>
      <div className="au-fr__spec">
        {items.map((it, i) => (
          <div key={i} className="au-fr__sp" data-s={st(i)} aria-hidden={i !== at}>
            <b>{it.big}</b>
            <ul>{it.facts.map(f => <li key={f}>{f}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="au-fr__nav">{nav}</div>
    </div>
  );
}

function useAuto(n, ms) {
  const ref = useRef(null);
  const [st, setSt] = useState({ k: 0, p: -1 });
  const [vis, setVis] = useState(false), [hold, setHold] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: .3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!vis || hold || reduced()) return;
    const t = setTimeout(() => setSt(s => ({ k: s.k + 1, p: s.k % n })), ms);
    return () => clearTimeout(t);
  }, [st.k, vis, hold, n, ms]);
  /* to item t by the short way round */
  const to = t => setSt(s => { let d = ((t - s.k) % n + n) % n; if (d > n / 2) d -= n; return d ? { k: s.k + d, p: s.k % n } : s; });
  const step = d => setSt(s => ({ k: s.k + d, p: ((s.k % n) + n) % n }));
  const i = ((st.k % n) + n) % n;
  return { ref, i, k: st.k, p: st.p, to, step, hold: { onPointerEnter: () => setHold(true), onPointerLeave: () => setHold(false), onFocus: () => setHold(true), onBlur: () => setHold(false) } };
}

/* the rolling digit of the pinned year */
const Digit = ({ d }) => (
  <span className="au-odo__d" aria-hidden="true"><span style={{ '--v': d }}>{'0123456789'.split('').map(n => <i key={n}>{n}</i>)}</span></span>
);

export default function AboutUs() {
  const root = useRef(null), storyRef = useRef(null);
  const [year, setYear] = useState(0);
  const [chap, setChap] = useState(null);
  const [pill, setPill] = useState(false);
  const [uni, setUni] = useState(0);
  const [rs, setRs] = useState(0), [ps, setPs] = useState(0);
  const news = useAuto(PRESS.length, 4600);
  const lenisRef = useRef(null);
  const [pil, setPil] = useState(0);
  const [wk, setWk] = useState(0);
  const [st, setSt] = useState(0);
  const boardRef = useRef(null), boardHold = useRef(false);

  /* aim: each word carries the slice of the one gradient that falls on it, so the words can
     move in 3D on their own and still read as one continuous gradient. The block tilts with the pointer. */
  useEffect(() => {
    const t = root.current.querySelector('.au-aim__t'), tilt = root.current.querySelector('.au-aim__tilt');
    const measure = () => {
      t.style.setProperty('--bw', t.offsetWidth + 'px'); t.style.setProperty('--bh', t.offsetHeight + 'px');
      t.querySelectorAll('.au-aw').forEach(w => { w.style.setProperty('--x', -w.offsetLeft + 'px'); w.style.setProperty('--y', -w.offsetTop + 'px'); });
    };
    measure(); document.fonts?.ready.then(measure);
    addEventListener('resize', measure);
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const move = e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; };
    const loop = () => { x += (tx - x) * .06; y += (ty - y) * .06; tilt.style.setProperty('--mx', x.toFixed(3)); tilt.style.setProperty('--my', y.toFixed(3)); raf = requestAnimationFrame(loop); };
    if (fine() && !reduced()) { addEventListener('pointermove', move, { passive: true }); raf = requestAnimationFrame(loop); }
    return () => { removeEventListener('resize', measure); removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  /* split-flap board: flips to the next number every few seconds while it is on screen,
     holds while pointed at; the tabs pick one directly */
  useEffect(() => {
    let vis = false;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, { threshold: .35 });
    io.observe(boardRef.current);
    const id = setInterval(() => { if (vis && !boardHold.current && !reduced()) setSt(s => (s + 1) % STATS.length); }, 3400);
    return () => { io.disconnect(); clearInterval(id); };
  }, []);

  /* Lenis: smooth wheel scrolling (touch keeps native scrolling). It steps aside while
     the nav locks the page (search palette, mobile sheet) and inside scrollable panels. */
  useEffect(() => {
    if (reduced()) return;
    let lenis, raf = 0, alive = true;
    import('lenis').then(({ default: Lenis }) => {
      if (!alive) return;
      const html = document.documentElement;
      lenis = new Lenis({
        lerp: .085, wheelMultiplier: .9,
        prevent: n => html.style.overflow === 'hidden' || !!n.closest?.('.mf__box,.mn__drop,.mn__sheet,[data-lenis-prevent]'),
      });
      lenisRef.current = lenis;
      const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { alive = false; cancelAnimationFrame(raf); lenis?.destroy(); lenisRef.current = null; };
  }, []);

  /* reveal on enter */
  useEffect(() => {
    const els = root.current.querySelectorAll('[data-r]');
    if (reduced()) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);

  /* one scroll loop: hero frame (--p), lit text (--p), approach panels (--t), the chapter pill */
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = innerHeight, el = root.current;
      const hero = el.querySelector('.au-hero'), hr = hero.getBoundingClientRect();
      hero.style.setProperty('--p', clamp01(-hr.top / Math.max(1, hr.height - vh)).toFixed(4));
      const aim = el.querySelector('.au-aim'), ar = aim.getBoundingClientRect();
      aim.style.setProperty('--p', clamp01((vh * .35 - ar.top) / Math.max(1, ar.height - vh * .6)).toFixed(4));
      /* info: the pillar cards flow past as the pinned stage scrolls */
      const it = el.querySelector('.au-info__track'), ir = it.getBoundingClientRect();
      const ipass = ir.height - vh, iraw = ipass > 80 ? -ir.top / ipass : (vh * .75 - ir.top) / ir.height;
      const ip = clamp01((iraw - .08) / .84);
      it.style.setProperty('--p', ip.toFixed(4));
      setPil(Math.round(ip * (PILLARS.length - 1)));
      /* why: reveal vision, roll the prism, reveal mission */
      const wt = el.querySelector('.au-why__track'), wr = wt.getBoundingClientRect();
      const wp = clamp01(-wr.top / Math.max(1, wt.offsetHeight - vh));
      const kk = clamp01((wp - .4) / .18), ke = kk * kk * (3 - 2 * kk);
      wt.style.setProperty('--k', ke.toFixed(4));
      el.querySelector('[data-why="0"]').style.setProperty('--p', clamp01(wp / .34).toFixed(4));
      el.querySelector('[data-why="1"]').style.setProperty('--p', clamp01((wp - .6) / .32).toFixed(4));
      setWk(ke > .5 ? 1 : 0);
      el.querySelectorAll('[data-px]').forEach(n => {
        const r = n.getBoundingClientRect();
        n.style.setProperty('--y', Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh)).toFixed(4));
      });
      el.querySelectorAll('[data-sp]').forEach(n => {
        const r = n.getBoundingClientRect();
        n.style.setProperty('--p', clamp01((vh * .85 - r.top) / (r.height + vh * .35)).toFixed(4));
      });
      /* approach: each card sinks back as the next one slides over it; the card on top sets the copy */
      const cards = el.querySelectorAll('.au-card');
      let a = 0;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        if (r.top <= vh * .62) a = i;
        const nx = cards[i + 1];
        const k = nx ? clamp01((r.bottom - nx.getBoundingClientRect().top) / r.height) : 0;
        c.style.setProperty('--c', k.toFixed(4));
      });
      setUni(a);
      /* pinned slide tracks: each stretch of scroll is one slide */
      el.querySelectorAll('.au-pin').forEach(t => {
        const n = +t.dataset.n, pp = clamp01(-t.getBoundingClientRect().top / Math.max(1, t.offsetHeight - vh));
        t.style.setProperty('--p', pp.toFixed(4));
        (t.dataset.k === 'rec' ? setRs : setPs)(Math.min(n - 1, Math.floor(pp * n)));
      });
      let c = null;
      for (const [id] of CHAPTERS) { const r = document.getElementById(id)?.getBoundingClientRect(); if (r && r.top <= vh * .5 && r.bottom > vh * .5) c = id; }
      setChap(c);
      const end = el.querySelector('.au-close').getBoundingClientRect().top;
      setPill(hr.bottom < vh * .3 && end > vh * .7);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  /* story: the milestone in the middle of the screen sets the year */
  useEffect(() => {
    const items = storyRef.current.querySelectorAll('.au-ms');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setYear(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
    items.forEach(i => io.observe(i));
    return () => io.disconnect();
  }, []);

  /* every jump goes through Lenis when it runs, so it glides like the wheel does */
  const glide = top => {
    if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.4 });
    else scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' });
  };
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id); if (!el) return;
    glide(el.getBoundingClientRect().top + scrollY - 24);
  };
  const toYear = i => {
    const el = document.querySelector(`.au-ms[data-i="${i}"]`); if (!el) return;
    const r = el.getBoundingClientRect();
    glide(r.top + scrollY - (innerHeight - r.height) / 2);
  };
  const toSlide = (k, i) => {
    const t = root.current.querySelector('.au-pin[data-k="' + k + '"]'), n = +t.dataset.n;
    glide(t.getBoundingClientRect().top + scrollY + ((i + .5) / n) * (t.offsetHeight - innerHeight));
  };
  const yr = STORY[year].y;

  return (
    <main className="au" ref={root}>
      {/* ---------------- hero ---------------- */}
      <section className="au-hero au-dark" aria-labelledby="auH">
        <div className="au-hero__stage">
          <div className="au-hero__head">
            <p className="au-hero__eye"><span>Gurugram</span><i aria-hidden="true" /><span>(MU® Estd 2020)</span></p>
            <h1 className="au-hero__t" id="auH">
              <span className="au-mask"><span className="s">Masters’ Union</span></span>
              <span className="au-mask"><span className="i">University</span></span>
            </h1>
            <div className="au-hero__side">
              <nav className="au-chips" aria-label="On this page">
                {CHAPTERS.map(([id, t]) => <a key={id} href={'#' + id} onClick={e => go(e, id)}>{t}</a>)}
              </nav>
            </div>
          </div>
          <figure className="au-hero__frame">
            <img src={PH.campus} alt="Masters’ Union campus at DLF Cyberpark, Gurugram, at dusk" fetchPriority="high" decoding="async" />
            <figcaption className="au-hero__over" aria-hidden="true"><span className="s">We teach business</span> <span className="i">by doing business.</span></figcaption>
          </figure>
          <span className="au-hero__cue" aria-hidden="true"><i />Scroll</span>
        </div>
      </section>

      {/* ---------------- aim: pinned, the words fill with the MU gradient as you scroll ---------------- */}
      <section className="au-aim au-light" aria-label="Our aim">
        <div className="au-aim__stage">
          <p className="au-label au-aim__label"><i aria-hidden="true" />Our aim</p>
          <div className="au-aim__tilt">
            <p className="au-aim__t" style={{ '--n': AIM_W.length }} aria-label={AIM}>
              {AIM_W.map((w, i) => <span key={i}><span className="au-aw" style={{ '--i': i, '--r': AIM_R[i] }} aria-hidden="true">{w}</span> </span>)}
            </p>
          </div>
          <span className="au-aim__line" aria-hidden="true" />
        </div>
      </section>

      {/* ---------------- info: who we are, the pillars in a 3D card flow, the numbers on a split-flap board ---------------- */}
      <section className="au-info au-dark" aria-labelledby="auI">
        <div className="au-info__track" style={{ '--n': PILLARS.length }}>
          <div className="au-info__stage">
            <div className="au-wrap au-info__grid">
              <div className="au-info__c">
                <Label>Looking for real, lasting outcomes?</Label>
                <Title id="auI" s="Business, taught" i="by doing business." />
                {INFO.map((p, i) => <p key={i} className="au-info__p" data-r style={{ '--d': i * .08 + 's' }}>{p}</p>)}
                <a className="au-link is-dark" href="#story" onClick={e => go(e, 'story')} data-r>Start here <Arrow /></a>
              </div>
              <div className="au-flow">
                <div className="au-flow__ring">
                  {PILLARS.map(([t, img], i) => (
                    <figure key={t} className="au-flow__card" style={{ '--i': i }} data-on={i === pil}>
                      <img src={img} alt="" loading="lazy" decoding="async" />
                      <figcaption><span className="au-flow__n">0{i + 1} <i>/ 0{PILLARS.length}</i></span><b>{t}</b></figcaption>
                    </figure>
                  ))}
                </div>
                <ul className="au-flow__list">
                  {PILLARS.map(([t], i) => <li key={t} data-on={i === pil}><span>+</span>{t}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="au-board" ref={boardRef} onPointerEnter={() => { boardHold.current = true; }} onPointerLeave={() => { boardHold.current = false; }}>
          <div className="au-wrap">
            <div className="au-board__head">
              <Label>In numbers</Label>
              <span className="au-board__live" aria-hidden="true"><i />Live board</span>
            </div>
            <div className="au-board__panel" aria-live="polite" aria-label={STATS[st][0] + ' ' + STATS[st][1]} data-r>
              <div className="au-board__row is-big">{padC(STATS[st][0], 4).map((c, i) => <Flap key={i} ch={c} d={i * 70} />)}</div>
              <div className="au-board__row">{padC(STATS[st][1], 23).map((c, i) => <Flap key={i} ch={c} d={180 + i * 28} />)}</div>
            </div>
            <div className="au-board__tabs" role="tablist" aria-label="Numbers">
              {STATS.map(([v, l], i) => (
                <button key={l} type="button" role="tab" aria-selected={i === st} data-on={i === st} onClick={() => setSt(i)}>
                  <b>{v}</b><span>{l}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- why we exist: a prism rolls from Vision to Mission ---------------- */}
      <section className="au-why au-light" aria-labelledby="auW">
        <div className="au-why__track">
          <div className="au-why__stage">
            <div className="au-wrap">
              <h2 id="auW" className="au-label au-why__label"><i aria-hidden="true" />Why we exist</h2>
              <div className="au-why__grid">
                <div className="au-prism" aria-hidden="true">
                  <div className="au-prism__in">
                    <span className="au-prism__f is-a">Vision</span>
                    <span className="au-prism__f is-b">Mission</span>
                  </div>
                </div>
                <div className="au-why__texts">
                  {WHY.map(([k, a, b], i) => (
                    <div key={k} className="au-why__item" data-on={i === wk}>
                      <span className="au-why__k">0{i + 1} <i>/ 02</i> · {k}</span>
                      <WhyText a={a} b={b} i={i} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="au-why__steps" aria-hidden="true"><i data-on={wk === 0} /><i data-on={wk === 1} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- approach ---------------- */}
      <section className="au-union au-dark" id="approach" aria-labelledby="auU">
        <div className="au-wrap au-union__head">
          <Label>Our approach</Label>
          <Title id="auU" s="The new standard" i="for learning." />
        </div>
        <div className="au-wrap au-union__grid">
          {/* left: stays put; its copy changes with the card on top of the stack */}
          <div className="au-union__side">
            <div className="au-union__glyph" aria-hidden="true">
              {UNION.map(([t], i) => <span key={t} data-s={i === uni ? 'on' : i < uni ? 'past' : 'next'}>{t[0]}</span>)}
            </div>
            <div className="au-union__copy" aria-live="polite">
              {UNION.map(([t, lead, d], i) => (
                <div key={t} className="au-union__item" data-s={i === uni ? 'on' : i < uni ? 'past' : 'next'} aria-hidden={i !== uni}>
                  <span className="au-union__n">0{i + 1} <i>/ 0{UNION.length}</i></span>
                  <h3>{t}</h3>
                  <p className="au-union__lead">{lead}</p>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <div className="au-union__prog" aria-hidden="true">
              {UNION.map(([t], i) => <i key={t} data-on={i <= uni} />)}
            </div>
          </div>
          {/* right: the cards stick and stack, each one sliding over the last */}
          <div className="au-union__stack">
            {UNION.map(([t, sub, d, img], i) => (
              <figure key={t} className="au-card" style={{ '--i': i }}>
                <img src={img} alt="" loading="lazy" decoding="async" />
                <figcaption>
                  <span className="au-card__L" aria-hidden="true">{t[0]}</span>
                  <span className="au-card__t">{t}</span>
                  <span className="au-card__m"><b>{sub}</b> {d}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- story ---------------- */}
      <section className="au-story au-light" id="story" ref={storyRef} aria-labelledby="auS">
        <div className="au-wrap au-story__grid">
          <div className="au-story__side">
            <Label>Our story</Label>
            <Title id="auS" s="From a website" i="to an institution." />
            <div className="au-odo" aria-live="polite" aria-label={'Year ' + yr}>
              <span aria-hidden="true">{yr.slice(0, 2)}</span><Digit d={+yr[2]} /><Digit d={+yr[3]} />
            </div>
            <ol className="au-story__years">
              {STORY.map((m, i) => <li key={m.y}><button type="button" className={i === year ? 'is-on' : ''} aria-current={i === year} onClick={() => toYear(i)}>{m.y}</button></li>)}
            </ol>
          </div>
          <ol className="au-story__list">
            {STORY.map((m, i) => (
              <li key={m.y} className="au-ms" data-i={i} data-on={i === year}>
                <figure data-r><img src={m.img} alt="" loading="lazy" decoding="async" /></figure>
                <small>{m.y}</small>
                <h3>{m.t}</h3>
                <ul>{m.pts.map(p => <li key={p}>{p}</li>)}</ul>
                <dl>{m.k.map(([a, b]) => <div key={a}><dd>{a}</dd><dt>{b}</dt></div>)}</dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- recognition: sixteen slides, ranked → honoured → accredited ---------------- */}
      <section className="au-rec au-dark" id="awards" aria-labelledby="auR">
        <div className="au-wrap">
          <div className="au-head2">
            <div>
              <Label>Recognition</Label>
              <Title id="auR" s="A journey" i="of recognition." />
            </div>
            <p className="au-rec__total" data-r><b><Count to={22} /></b><span>honours<br />since 2020</span></p>
          </div>
        </div>
        <div className="au-pin" data-k="rec" data-n={REC.length} style={{ '--n': REC.length }}>
          <div className="au-pin__stage">
            <div className="au-wrap">
              <Frame items={REC} at={rs} label={REC_G[REC[rs].g][0]} side={pad(rs + 1) + ' / ' + pad(REC.length)}
                obj={(it, i) => <Seal {...it.seal} id={'seal' + i} />}
                nav={<>
                  <span className="au-fr__groups">
                    {REC_G.map(([t, a, n], g) => (
                      <button type="button" key={t} data-on={REC[rs].g === g} onClick={() => toSlide('rec', a)} style={{ '--q': REC[rs].g === g ? (rs - a + 1) / n : REC[rs].g > g ? 1 : 0 }}>
                        {t}<i aria-hidden="true" />
                      </button>
                    ))}
                  </span>
                  <span className="au-fr__hint">Scroll</span>
                </>} />
            </div>
          </div>
        </div>
        <ul className="au-sr">{REC.map((it, i) => <li key={i}>{it.big}: {it.facts.join(', ')}. {it.copy}</li>)}</ul>
      </section>

      {/* ---------------- people: one leader per slide ---------------- */}
      <section className="au-people au-light" id="people" aria-labelledby="auP">
        <div className="au-wrap">
          <div className="au-head2">
            <div>
              <Label>Leadership</Label>
              <Title id="auP" s="The visionary minds" i="steering our institution." />
            </div>
          </div>
        </div>
        <div className="au-pin" data-k="crew" data-n={PEOPLE.length} style={{ '--n': PEOPLE.length }}>
          <div className="au-pin__stage">
            <div className="au-wrap">
              <Frame dark at={ps} label="Leadership" side={pad(ps + 1) + ' / ' + pad(PEOPLE.length)}
                items={PEOPLE.map(([n, t, img]) => ({ w: n.replace('Dr. ', '').split(' ')[0], n, img, big: n, facts: t.split(', ') }))}
                copy="Operators first: the team has built, scaled and led businesses, and runs the school the same way."
                obj={it => <figure className="au-arch"><img src={A + it.img} alt={it.n} loading="lazy" decoding="async" /></figure>}
                nav={<span className="au-fr__dots">
                  {PEOPLE.map(([n], i) => <button type="button" key={n} data-on={i === ps} aria-label={n} aria-current={i === ps} onClick={() => toSlide('crew', i)} />)}
                </span>} />
            </div>
          </div>
        </div>
        <div className="au-wrap">
          <div className="au-mix" data-r>
            <div>
              <p className="au-mix__h">Who we are</p>
              <p className="au-mix__s">The gender split across our students and our team.</p>
            </div>
            <div className="au-mix__rows">
              {MIX.map(([k, m, f]) => (
                <div className="au-mix__row" key={k} style={{ '--m': m }}>
                  <span className="au-mix__k">{k}</span>
                  <span className="au-mix__bar">
                    <span className="is-m"><b>{m}%</b><small>Male</small></span>
                    <span className="is-f"><b>{f}%</b><small>Female</small></span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- press: the clippings, oldest first, one per slide ---------------- */}
      <section className="au-press au-dark" aria-labelledby="auN">
        <div className="au-wrap">
          <div className="au-head2">
            <div>
              <Label>In the press</Label>
              <Title id="auN" s="Coverage across" i="national and global media." />
            </div>
            <a className="au-link is-dark" href={M + '/news-and-media'} data-r>All news &amp; media <Arrow /></a>
          </div>
          <div className="au-news" ref={news.ref} {...news.hold} data-r>
            <Frame at={news.i} label="In the press" side={pad(news.i + 1) + ' / ' + pad(PRESS.length)}
              items={PRESS.map(([t, o, d], j) => ({ w: o.split(' ')[0], t, o, d, j, big: d, facts: [o, 'No. ' + pad(j + 1)] }))}
              copy="First they asked whether it would work. Then they reported that it did."
              obj={it => (
                <article className="au-clip">
                  <header><span>{it.o}</span><span>{it.d}</span></header>
                  <p className="au-clip__t">{it.t}</p>
                  <footer><span>No. {pad(it.j + 1)}</span><span>Masters’ Union in the news</span></footer>
                </article>
              )}
              nav={<>
                <span className="au-fr__dots">
                  {PRESS.map(([t, o], j) => <button type="button" key={t} data-on={j === news.i} aria-label={o} aria-current={j === news.i} onClick={() => news.to(j)} />)}
                </span>
                <span className="au-btns">
                  <button type="button" aria-label="Previous article" onClick={() => news.step(-1)}><Arrow s={13} /></button>
                  <button type="button" aria-label="Next article" onClick={() => news.step(1)}><Arrow s={13} /></button>
                </span>
              </>} />
          </div>
        </div>
      </section>

      {/* ---------------- close ---------------- */}
      <section className="au-close au-dark" aria-labelledby="auC">
        <div className="au-wrap">
          <div className="au-close__in">
            <Title id="auC" s="Don’t just study business." i="Run one." />
            <div className="au-close__cta" data-r>
              <a href={M + '/'} className="mu-btn mu-btn--apply">
                Apply 2027<span className="mu-btn__i">
                  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </a>
              <a className="au-link is-dark" href={M + '/events'}>Visit the campus <Arrow /></a>
            </div>
          </div>
          <footer className="au-foot">
            <div className="au-foot__cols">
              <div className="au-foot__addr">
                <p>Masters’ Union, DLF Cyberpark,<br />Phase III, Gurugram 122002,<br />Haryana, India</p>
                <a href="mailto:info@mastersunion.org">info@mastersunion.org</a>
              </div>
              {FOOT.map(([h, links]) => (
                <nav key={h} aria-label={h}>
                  <p>{h}</p>
                  {links.map(([t, u]) => <a key={t} href={u.startsWith('http') ? u : M + u}>{t}</a>)}
                </nav>
              ))}
            </div>
            <div className="au-foot__bar">
              <span>© 2026 Masters’ Union University</span>
              <nav aria-label="Legal"><a href={M + '/privacy-policy'}>Privacy Policy</a><a href={M + '/terms-and-conditions'}>Terms &amp; Conditions</a><a href={M + '/cookie-policy'}>Cookie Policy</a></nav>
              <nav aria-label="Social"><a href="https://www.instagram.com/masters.union/">Instagram</a><a href="https://www.linkedin.com/school/mastersunion/">LinkedIn</a><a href="https://www.youtube.com/@mastersunion">YouTube</a><a href="https://twitter.com/mastersunion">Twitter</a></nav>
            </div>
          </footer>
        </div>
      </section>

      <nav className={'au-pill' + (pill ? ' is-on' : '')} aria-label="Chapters" inert={!pill}>
        {CHAPTERS.map(([id, t]) => <a key={id} href={'#' + id} className={chap === id ? 'is-on' : ''} aria-current={chap === id ? 'location' : undefined} onClick={e => go(e, id)}>{t}</a>)}
      </nav>
    </main>
  );
}
