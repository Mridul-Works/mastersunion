'use client';
import { useEffect, useRef, useState } from 'react';

/* =========================================================================
   Live sessions & campus events (light; dark with THEME below). Replaces the old Admissions Connect deck
   on the home page (that component is still in the repo, unused).

   A date timeline on the left (across the top on phones): each session is a big Fraunces date. The one that is open
   fills a gradient bar and moves on to the next by itself; it waits while you
   hover, focus or scroll away. Beside it, the open session as a ticket: poster on
   the left, a perforated tear line, details and Register on the right.
   Styles: styles/sections/ls.css. Follows DESIGN-SYSTEM.md.

   CONTENT: one entry per session, in date order.
     date 'YYYY-MM-DD', start 'HH:MM' (24h, IST), mins (length)
     mode 'Virtual' | 'On campus'   kind 'Webinar' | 'MasterClass' | 'Campus tour' | '1:1' | …
     title, programme (optional), host, role (optional), where, desc, img, href (Register link)
   Sessions that have ended drop off the rail by themselves.
   Session 01 is from the live site (its description is cut short there, so its last
   sentence is a stand-in, and its poster is a placeholder photo).
   Sessions 02–09 are PLACEHOLDER: replace before launch.
   The section fits one screen: the ticket takes the height left under the rail, and
   if a long description doesn't fit, the details scroll inside the ticket.
   ========================================================================= */
const IMG = 'https://images.mastersunion.link/uploads/07122026/';
const SESSIONS = [
  { date: '2026-12-29', start: '19:00', mins: 60, mode: 'Virtual', kind: 'Webinar',
    title: 'Careers in Enterprise AI: Who’s hiring, for what, and how to get in',
    host: 'Divyashish Jindal', where: 'Zoom', img: IMG + 'v1/faculty-speaker.webp', href: '#',
    desc: 'Enterprise AI is moving beyond pilots and experimentation. Companies are now investing in AI systems that can work with enterprise data, automate workflows and support decisions. This session maps the roles opening up, and what gets you hired into them.' },
  { date: '2027-01-03', start: '16:00', mins: 120, mode: 'On campus', kind: 'Campus tour',
    title: 'Open House: spend an afternoon on campus', host: 'Admissions team', role: 'Masters’ Union', where: 'Gurugram campus',
    img: IMG + 'v1/campus-build.webp', href: '#',
    desc: 'Walk the campus, sit in on a live class and meet students and faculty. Bring your questions about programmes, life on campus and admissions.' },
  { date: '2027-01-06', start: '11:00', mins: 60, mode: 'Virtual', kind: 'Webinar', programme: 'Undergraduate Programmes',
    title: 'Inside the UG programme: how learning by doing works', host: 'Admissions team', role: 'Masters’ Union', where: 'Zoom',
    img: IMG + 'v2/ten-things-cover.webp', href: '#',
    desc: 'What a week looks like, how projects are graded and what students build in their first year. Ends with an open Q&A.' },
  { date: '2027-01-08', start: '15:00', mins: 30, mode: 'Virtual', kind: '1:1',
    title: '1:1 with an admissions counsellor', host: 'Admissions counsellor', role: 'Masters’ Union', where: 'Google Meet',
    img: IMG + 'v1/careers-graduation.webp', href: '#',
    desc: 'A private 30-minute conversation about your goals, the right programme for you and the application process.' },
  { date: '2027-01-10', start: '18:00', mins: 90, mode: 'Virtual', kind: 'MasterClass',
    title: 'Building a D2C brand from zero', host: 'Masters’ Union faculty', role: 'Founders and operators', where: 'Zoom',
    img: IMG + 'v2/d2c-dropshipping-mela.webp', href: '#',
    desc: 'From the first product to the first thousand customers: how student teams launch and grow real D2C brands in a term.' },
  { date: '2027-01-14', start: '17:00', mins: 180, mode: 'On campus', kind: 'Demo Day',
    title: 'Demo Day: watch student founders pitch', host: 'Student founders', role: 'Masters’ Union', where: 'Gurugram campus',
    img: IMG + 'v1/demo-day-speaker.webp', href: '#',
    desc: 'Student teams pitch the companies they built this term to investors and operators. Stay for the networking after.' },
  { date: '2027-01-17', start: '12:00', mins: 60, mode: 'Virtual', kind: 'Webinar', programme: 'Postgraduate Programmes',
    title: 'Info session: postgraduate programmes', host: 'Admissions team', role: 'Masters’ Union', where: 'Zoom',
    img: IMG + 'v2/entrepreneurship-students.webp', href: '#',
    desc: 'Programme structure, outcomes, fees and scholarships, and how the selection process works.' },
  { date: '2027-01-20', start: '18:30', mins: 60, mode: 'Virtual', kind: 'Webinar',
    title: 'Scholarships and financial aid, explained', host: 'Admissions team', role: 'Masters’ Union', where: 'Zoom',
    img: IMG + 'v1/placements-grads.webp', href: '#',
    desc: 'Who qualifies, how merit and need-based awards work, and how to put together a strong application. Bring your questions.' },
  { date: '2027-01-24', start: '15:00', mins: 120, mode: 'On campus', kind: 'MasterClass',
    title: 'Founders’ fireside: building a company in India', host: 'Alumni founders', role: 'Masters’ Union', where: 'Gurugram campus',
    img: IMG + 'v1/entrepreneurship-students1.webp', href: '#',
    desc: 'Alumni who started companies on campus talk about their first hires, first funding and the mistakes worth avoiding.' }
];

const DUR = 8000; // ms each session stays open before the rail moves on
const THEME = 'light'; // 'light' | 'dark': the whole section switches with this one value
const ON = THEME === 'light' ? ' mu-btn--on-light' : '';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const pad = n => String(n).padStart(2, '0');

// dates are read from the string, so they never shift with the viewer's time zone
const ALL = SESSIONS.map(e => {
  const [y, m, d] = e.date.split('-').map(Number);
  const [h, mi] = e.start.split(':').map(Number);
  const s = new Date(`${e.date}T${e.start}:00+05:30`);
  return {
    ...e,
    _s: s.getTime(),
    _e: s.getTime() + e.mins * 6e4,
    day: pad(d), mon: MON[m - 1], wd: DAY[new Date(Date.UTC(y, m - 1, d)).getUTCDay()],
    long: `${pad(d)} ${MON[m - 1]} ${y}`,
    time: `${(h % 12) || 12}:${pad(mi)} ${h < 12 ? 'AM' : 'PM'}`,
    len: e.mins < 60 ? `${e.mins} min` : `${+(e.mins / 60).toFixed(1)} hr`,
  };
});

function status(e, now) {
  if (now == null) return { cls: '', text: e.time + ' IST' };
  if (now >= e._e) return { cls: 'is-past', text: 'Ended' };
  if (now >= e._s) return { cls: 'is-live', text: 'Live now' };
  let s = Math.floor((e._s - now) / 1000);
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  return { cls: '', text: d ? `Starts in ${d}d ${pad(h)}h ${pad(m)}m` : `Starts in ${pad(h)}h ${pad(m)}m ${pad(s)}s` };
}

// Add to calendar: a one-event .ics file
function downloadIcs(e) {
  const f = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const x = s => String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Masters Union//Live sessions//EN', 'BEGIN:VEVENT',
    `UID:${e.date}-${e.start.replace(':', '')}@mastersunion.org`, `DTSTAMP:${f(Date.now())}`,
    `DTSTART:${f(e._s)}`, `DTEND:${f(e._e)}`, `SUMMARY:${x(e.title)}`, `LOCATION:${x(e.where)}`,
    `DESCRIPTION:${x(e.desc)}`, 'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${e.date}-masters-union-session.ics` });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Cal = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2.5" y="3.5" width="11" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export default function LiveSessions() {
  const secRef = useRef(null);
  const railRef = useRef(null);
  const [now, setNow] = useState(null);        // null on the server and first paint: no hydration mismatch
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);     // hover / focus
  const [away, setAway] = useState(true);      // off-screen

  // the clock: countdowns tick, ended sessions drop off
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // only run the rail while the section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => setAway(!en.isIntersecting), { threshold: .35 });
    if (secRef.current) io.observe(secRef.current);
    return () => io.disconnect();
  }, []);

  const upcoming = now == null ? ALL : ALL.filter(e => e._e > now);
  const list = upcoming.length ? upcoming : ALL;
  const i = Math.min(active, list.length - 1);
  const e = list[i];
  const st = status(e, now);

  const go = n => setActive((n + list.length) % list.length);

  // keep the open date in view inside the rail (it scrolls down on short screens, sideways on phones),
  // without scrolling the page itself
  useEffect(() => {
    const rail = railRef.current;
    const b = rail && rail.children[i];
    if (!b) return;
    const rr = rail.getBoundingClientRect(), br = b.getBoundingClientRect();
    if (br.top < rr.top || br.bottom > rr.bottom) rail.scrollBy({ top: br.top - rr.top - 8, behavior: 'smooth' });
    if (br.left < rr.left || br.right > rr.right) rail.scrollBy({ left: br.left - rr.left - 16, behavior: 'smooth' });
  }, [i]);

  // poster tilt: follows the pointer a little (fine pointers only, off for reduced motion via CSS)
  const tilt = ev => {
    if (ev.pointerType !== 'mouse') return;
    const el = ev.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--tx', ((ev.clientX - r.left) / r.width - .5).toFixed(3));
    el.style.setProperty('--ty', ((ev.clientY - r.top) / r.height - .5).toFixed(3));
  };
  const untilt = ev => { ev.currentTarget.style.setProperty('--tx', 0); ev.currentTarget.style.setProperty('--ty', 0); };

  return (
    <section
      className={`ls${THEME === 'light' ? ' ls--light' : ''}${hold || away ? ' is-hold' : ''}`}
      id="sessions"
      ref={secRef}
      aria-labelledby="lsTitle"
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={ev => { if (!ev.currentTarget.contains(ev.relatedTarget)) setHold(false); }}
      style={{ '--dur': DUR + 'ms' }}
    >
      <div className="ls__wrap">
        <header className="ls__head">
          <div>
            <p className="ls__label"><i aria-hidden="true" />Admissions connect</p>
            <h2 className="ls__title" id="lsTitle">
              <span className="s">Live sessions &amp; </span>
              <span className="i">campus events</span>
            </h2>
          </div>
          <div className="ls__side">
            <p className="ls__lede">Register for live campus sessions, webinars and 1:1 conversations with the admissions team.</p>
            <a className="ls__all" href="#">View all sessions <Arrow /></a>
          </div>
        </header>

        <div className="ls__body">
        {/* the date rail: a vertical timeline on the left (a row across the top on phones) */}
        <div
          className="ls-rail"
          ref={railRef}
          role="tablist"
          aria-label="Upcoming sessions"
          aria-orientation="vertical"
          onKeyDown={ev => {
            const k = ev.key;
            const step = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 0;
            if (!step) return;
            ev.preventDefault();
            const n = (i + step + list.length) % list.length;
            go(n); railRef.current.children[n]?.focus();
          }}
        >
          {list.map((x, n) => (
            <button
              key={x.date + x.start}
              type="button"
              role="tab"
              id={`ls-tab-${n}`}
              aria-selected={n === i}
              aria-controls="ls-ticket"
              tabIndex={n === i ? 0 : -1}
              className={`ls-date${n === i ? ' is-on' : ''}`}
              onClick={() => go(n)}
            >
              <span className="ls-date__bar" aria-hidden="true">
                {n === i && <i key={i} onAnimationEnd={() => go(i + 1)} />}
              </span>
              <b>{x.day}</b>
              <span className="ls-date__t">
                <small>{x.mon} · {x.wd}</small>
                <span className="ls-date__k">{x.kind}</span>
              </span>
            </button>
          ))}
        </div>

        {/* the ticket */}
        <article className="ls-ticket" id="ls-ticket" role="tabpanel" aria-labelledby={`ls-tab-${i}`}>
          <div className="ls-ticket__poster" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="ls-ticket__img">
              <img key={e.img} src={e.img} alt="" decoding="async" draggable="false" />
            </div>
            <span className="ls-chip"><i aria-hidden="true" />{e.mode}</span>
            {/* the ticket stub: the date set large over the poster */}
            <p className="ls-stub" key={'stub' + i} aria-hidden="true">
              <b>{e.day}</b><span>{e.mon}<small>{e.wd}</small></span>
            </p>
          </div>

          <div className="ls-perf" aria-hidden="true"><i /><i /></div>

          <div className="ls-ticket__info" key={e.date + e.start}>
            <p className="ls-top" style={{ '--k': 0 }}>
              <span className={`ls-when ${st.cls}`}><i aria-hidden="true" />{st.text}</span>
              <span className="ls-no">No. {pad(i + 1)} <small>/ {pad(list.length)}</small></span>
            </p>
            <p className="ls-kind" style={{ '--k': 1 }}>{e.kind}{e.programme ? ` · ${e.programme}` : ''}</p>
            <h3 className="ls-h" style={{ '--k': 2 }}>{e.title}</h3>
            <p className="ls-host" style={{ '--k': 3 }}>
              <small>Hosted by</small><b>{e.host}</b>{e.role && <span>{e.role}</span>}
            </p>
            <p className="ls-desc" style={{ '--k': 4 }}>{e.desc}</p>
            <dl className="ls-meta" style={{ '--k': 5 }}>
              <div><dt>Date</dt><dd>{e.wd}, {e.day} {e.mon}</dd></div>
              <div><dt>Time</dt><dd>{e.time} IST</dd></div>
              <div><dt>Duration</dt><dd>{e.len}</dd></div>
              <div><dt>Where</dt><dd>{e.where}</dd></div>
            </dl>
            <div className="ls-acts" style={{ '--k': 6 }}>
              {st.cls === 'is-past'
                ? <span className="ls-ended">This session has ended</span>
                : <a className={`mu-btn mu-btn--press${ON}`} href={e.href}>{st.cls === 'is-live' ? 'Join now' : 'Register now'}</a>}
              {st.cls !== 'is-past' && (
                <button className={`mu-btn mu-btn--glass ls-cal${ON}`} type="button" onClick={() => downloadIcs(e)}>
                  Add to calendar <Cal />
                </button>
              )}
            </div>
          </div>
        </article>
        </div>
      </div>
    </section>
  );
}
