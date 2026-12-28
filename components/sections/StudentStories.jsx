'use client';
import { useEffect, useRef, useState } from 'react';

/* =========================================================================
   Student stories: dark section. Heading and controls on the left; four story
   cards on the right. The open card is wide and tells the story; the others
   are slim spines (number + topic, set vertically). A gradient bar moves the
   stories along on its own; it waits while you hover, focus or are off-screen.
   Styles: styles/sections/sx.css. Follows DESIGN-SYSTEM.md (container, 80px
   section padding, type scale, gradient heading word, site buttons).

   CONTENT: stories 01 and 02 come from the live site. 03 and 04 are
   PLACEHOLDER copy and dates: replace title/body/date/href before launch.
   pos (optional): which part of the photo to keep, e.g. '50% 22%'.
   ========================================================================= */
const IMG = 'https://images.mastersunion.link/uploads/07122026/v1/';
const STORIES = [
  { tag: 'Career Outcomes', date: 'Dec 01 · 2026', img: IMG + 'placements-grads.webp', pos: '50% 22%', href: '#',
    title: 'PGP TBM’s Class of 2026 steps into the tech economy',
    body: 'Inside PGP TBM’s 2026 placement cycle: ₹33.24 lakh average CTC and growing demand for strategy, product and founder’s office roles.' },
  { tag: 'Entrepreneurship', date: 'Jun 02 · 2026', img: IMG + 'playsuper-after.webp', href: '#',
    title: 'PlaySuper earns a place on Forbes Asia 30 Under 30',
    body: 'From campus to Forbes Asia’s 2026 list: the founders building autonomous AI for mobile game monetisation.' },
  { tag: 'Student Life', date: 'May 18 · 2026', img: IMG + 'hyrox-campus-story.webp', href: '#',
    title: 'HYROX comes to campus, and the whole batch shows up',
    body: 'Eight runs, eight stations and a lot of noise: how students trained, raced and cheered each other across the line.' },
  { tag: 'Ventures', date: 'Apr 09 · 2026', img: IMG + 'entrepreneurship-students1.webp', href: '#',
    title: 'Student ventures land their first paying customers',
    body: 'A new entrepreneurship cohort is turning class projects into companies, one first customer at a time.' }
];
const STORY_MS = 7000;   // how long each story stays open before the next one
const n = STORIES.length;
const pad = i => String(i).padStart(2, '0');

const Arrow = ({ up }) => (
  <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
    <path d={up ? 'M3 11 11 3M5 3h6v6' : 'M1 7h11M8 3l4 4-4 4'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Chevron = ({ left }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
    <path d={left ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function StudentStories() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);   // the user pressed pause
  const [hold, setHold] = useState(false);       // pointer over the cards, or focus inside them
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);
  const secRef = useRef(null);
  const tabs = useRef([]);

  useEffect(() => {
    setReduce(matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: .35 });
    io.observe(secRef.current);
    return () => io.disconnect();
  }, []);

  const go = i => setCur((i + n) % n);
  const running = inView && !paused && !hold && !reduce;

  /* hover to open (mouse only): a short pause first, so sweeping the cursor across the
     deck doesn't flick through every story */
  const hoverT = useRef(0);
  const hoverOpen = (i, e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverT.current);
    hoverT.current = setTimeout(() => go(i), 160);
  };
  const hoverCancel = () => clearTimeout(hoverT.current);
  useEffect(() => () => clearTimeout(hoverT.current), []);

  // arrow keys / Home / End move between the stories (WAI-ARIA tabs pattern)
  const onKey = e => {
    const map = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const i = (map[e.key] + n) % n;
    go(i); tabs.current[i]?.focus();
  };

  const s = STORIES[cur];

  return (
    <section className="sx sx--dark" id="st" ref={secRef} aria-labelledby="sxTitle">
      {/* ambient light: the open story's photo, blurred into the room */}
      <div className="sx__amb" aria-hidden="true">
        {STORIES.map((st, i) => <i key={i} className={i === cur ? 'is-on' : ''} style={{ backgroundImage: `url(${st.img})` }} />)}
      </div>

      <div className="sx__wrap">
        {/* ---------- left: heading, where you are, controls ---------- */}
        <header className="sx__intro">
          <p className="sx__label"><i aria-hidden="true" />The Dispatch · Student stories</p>
          <h2 className="sx__title" id="sxTitle">
            <span className="s">Stories from </span>
            <span className="i">inside the Union.</span>
          </h2>
          <p className="sx__lede">
            Placements, founders, race days and first customers. What happens here, told by the students who lived it.
          </p>

          <div className="sx__now">
            <p className="sx__count" aria-hidden="true">
              <b key={cur}>{pad(cur + 1)}</b><span>/ {pad(n)}</span>
            </p>
            <p className="sx__topic" aria-live="polite">
              <span className="sr">Story {cur + 1} of {n}: </span>{s.tag}
            </p>
          </div>

          <div className="sx__ctrl">
            <button type="button" className="sx__btn" onClick={() => go(cur - 1)} aria-label="Previous story"><Chevron left /></button>
            <button type="button" className={`sx__btn sx__btn--play${running ? ' is-running' : ''}`} onClick={() => setPaused(p => !p)}
              aria-label={paused ? 'Play the stories' : 'Pause the stories'} aria-pressed={paused}>
              {paused || reduce
                ? <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z" fill="currentColor" /></svg>
                : <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
            </button>
            <button type="button" className="sx__btn" onClick={() => go(cur + 1)} aria-label="Next story"><Chevron /></button>
            <a href="#" className="mu-btn mu-btn--glass sx__all">All stories <Arrow up /></a>
          </div>
        </header>

        {/* ---------- right: the four cards ---------- */}
        <div className="sx__deck" role="tablist" aria-label="Student stories" aria-orientation="horizontal"
          onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
          onKeyDown={onKey}>
          {STORIES.map((st, i) => {
            const on = i === cur;
            return (
              <article key={i} className={`sx__card${on ? ' is-on' : ''}`} style={{ '--pos': st.pos || '50% 50%' }}
                onPointerEnter={e => { if (!on) hoverOpen(i, e); }} onPointerLeave={hoverCancel}>
                <img className="sx__img" src={st.img} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
                <span className="sx__shade" aria-hidden="true" />
                <button type="button" role="tab" id={`sxTab${i}`} aria-controls={`sxPanel${i}`} aria-selected={on} tabIndex={on ? 0 : -1}
                  ref={el => { tabs.current[i] = el; }} className="sx__hit" onClick={() => go(i)}
                  aria-label={`${st.tag}: ${st.title}`} />

                {/* closed: number and topic up the spine */}
                <span className="sx__spine" aria-hidden="true">
                  <b>{pad(i + 1)}</b>
                  <span>{st.tag}</span>
                </span>

                {/* open: the story */}
                <div className="sx__panel" role="tabpanel" id={`sxPanel${i}`} aria-labelledby={`sxTab${i}`} inert={!on}>
                  <p className="sx__meta"><span className="sx__chip">{st.tag}</span><span>{st.date}</span></p>
                  <h3 className="sx__h">{st.title}</h3>
                  <p className="sx__p">{st.body}</p>
                  <a href={st.href} className="mu-btn mu-btn--glass sx__read">Read the story <Arrow up /></a>
                </div>

                {/* time left on this story */}
                {on && !reduce && (
                  <span className="sx__bar" aria-hidden="true">
                    <i key={cur} style={{ animationDuration: `${STORY_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                      onAnimationEnd={() => go(cur + 1)} />
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
