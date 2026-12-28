'use client';
import { useEffect, useRef } from 'react';

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowUp = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Download = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 2v8.5M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
/* each letter in its own span so it can roll on its own beat */
const Letters = ({ text }) =>
  text.split('').map((c, i) => (
    <span key={i} className="bx-letters__c" style={{ '--i': i }} data-c={c === ' ' ? '\u00A0' : c}>
      {c === ' ' ? '\u00A0' : c}
    </span>
  ));

function Card({ n, name, use, surface = 'dark', children }) {
  return (
    <article className={`card card--${surface}`}>
      <div className="card__top">
        <span className="card__num">{typeof n === 'number' ? String(n).padStart(2, '0') : n}</span>
        <span>{surface === 'light' ? 'On light' : surface === 'photo' ? 'On imagery' : 'On dark'}</span>
      </div>
      <div className="card__stage">{children}</div>
      <h3 className="card__name">{name}</h3>
      <p className="card__use">{use}</p>
    </article>
  );
}

export default function ButtonLab() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const off = [];
    const on = (el, ev, fn) => { el.addEventListener(ev, fn); off.push(() => el.removeEventListener(ev, fn)); };
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    // cursor position inside the button, for the liquid fill, glass light and spotlight border
    root.querySelectorAll('[data-track]').forEach(el => {
      const set = e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
      };
      on(el, 'pointerenter', set); on(el, 'pointermove', set); on(el, 'pointerleave', set);
    });

    // magnetic: the button leans towards the cursor, the label leans a little further
    root.querySelectorAll('[data-magnet]').forEach(btn => {
      const zone = btn.parentElement, label = btn.querySelector('.bx-magnet__t');
      on(zone, 'pointermove', e => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${dx * .3}px,${dy * .4}px)`;
        label.style.transform = `translate(${dx * .12}px,${dy * .16}px)`;
      });
      on(zone, 'pointerleave', () => { btn.style.transform = ''; label.style.transform = ''; });
    });

    // ripple from where you click
    root.querySelectorAll('[data-ripple]').forEach(btn => {
      on(btn, 'pointerdown', e => {
        const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2;
        const dot = document.createElement('span');
        dot.className = 'bx-ripple__dot';
        dot.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
        btn.appendChild(dot);
        later(() => dot.remove(), 800);
      });
    });

    // scramble: letters shuffle, then settle left to right
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    root.querySelectorAll('[data-scramble]').forEach(btn => {
      const t = btn.querySelector('.bx-scramble__t'), final = t.textContent;
      let iv = 0;
      on(btn, 'pointerenter', () => {
        clearInterval(iv); let f = 0;
        iv = setInterval(() => {
          t.textContent = final.split('').map((c, i) => (c === ' ' || i < f / 2 ? c : CH[Math.floor(Math.random() * CH.length)])).join('');
          if (++f / 2 > final.length) { clearInterval(iv); t.textContent = final; }
        }, 28);
      });
      off.push(() => clearInterval(iv));
    });

    // submit: idle -> loading -> done -> idle
    root.querySelectorAll('[data-state]').forEach(btn => {
      on(btn, 'click', () => {
        if (btn.classList.contains('is-loading') || btn.classList.contains('is-done')) return;
        btn.classList.add('is-loading');
        later(() => { btn.classList.remove('is-loading'); btn.classList.add('is-done'); }, 1500);
        later(() => btn.classList.remove('is-done'), 3200);
      });
    });

    // hold to confirm
    root.querySelectorAll('[data-hold]').forEach(btn => {
      let t = 0;
      const start = e => {
        if (btn.classList.contains('is-done')) return;
        if (e.pointerType === 'mouse' && e.button > 0) return;
        btn.classList.add('is-holding');
        t = setTimeout(() => {
          btn.classList.remove('is-holding'); btn.classList.add('is-done');
          later(() => btn.classList.remove('is-done'), 1800);
        }, 1200);
      };
      const stop = () => { clearTimeout(t); btn.classList.remove('is-holding'); };
      on(btn, 'pointerdown', start); on(btn, 'pointerup', stop); on(btn, 'pointerleave', stop); on(btn, 'pointercancel', stop);
      on(btn, 'contextmenu', e => e.preventDefault());
    });

    // 3D tilt: lean towards the cursor, gloss follows it
    root.querySelectorAll('[data-tilt]').forEach(btn => {
      on(btn, 'pointermove', e => {
        const r = btn.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        btn.style.transform = `perspective(500px) rotateX(${(-py * 18).toFixed(1)}deg) rotateY(${(px * 22).toFixed(1)}deg) scale(1.04)`;
        btn.style.setProperty('--x', `${e.clientX - r.left}px`);
        btn.style.setProperty('--y', `${e.clientY - r.top}px`);
      });
      on(btn, 'pointerleave', () => { btn.style.transform = ''; });
    });

    // confetti burst in the MU colours
    const COLORS = ['#39B5D7', '#F7D344', '#E38330', '#A9DDE7', '#F1DB9A', '#ECB283'];
    root.querySelectorAll('[data-confetti]').forEach(btn => {
      on(btn, 'click', () => {
        for (let i = 0; i < 22; i++) {
          const p = document.createElement('i');
          const ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 70;
          p.className = 'bx-confetti__p';
          p.style.cssText = `--dx:${Math.cos(ang) * dist * 1.4}px;--dy:${Math.sin(ang) * dist - 30}px;--r:${Math.random() * 540 - 270}deg;`
            + `background:${COLORS[i % COLORS.length]};width:${4 + Math.random() * 4}px;height:${6 + Math.random() * 6}px`;
          btn.appendChild(p);
          later(() => p.remove(), 1100);
        }
      });
    });

    return () => { off.forEach(f => f()); timers.forEach(clearTimeout); };
  }, []);

  return (
    <main className="lab" ref={ref}>
      <div className="lab__wrap">
        <header className="lab__head">
          <div>
            <p className="lab__eyebrow"><i aria-hidden="true" />Button lab · 32 options</p>
            <h1 className="lab__title">Pick your <em>buttons.</em></h1>
          </div>
          <p className="lab__lede">
            Hover, click, press and hold. Every button has a number: tell me the ones you want and they go
            into the design system for the whole site.
          </p>
        </header>

        {/* ---------------- Apply colour options (pick one) ---------------- */}
        <h2 className="lab__group" id="apply-colours"><span>Apply now · colour options</span><i>pick one</i></h2>
        <div className="lab__grid">
          <Card n="1" name="Brand gradient orb" use="White pill; the orb is the MU gradient (teal → yellow → orange) and fills the button. Text stays dark.">
            <a href="#" className="mu-btn mu-btn--apply" style={{"--o-orb":"var(--mu-gradient-brand)","--o-on":"#090909"}} onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
          <Card n="2" name="MU yellow" use="Yellow pill, black orb that fills; text turns yellow.">
            <a href="#" className="mu-btn mu-btn--apply" style={{"--o-bg":"var(--mu-yellow)","--o-on":"var(--mu-yellow)"}} onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
          <Card n="3" name="Pastel gradient pill" use="Soft MU gradient pill with a black orb that fills; text turns white.">
            <a href="#" className="mu-btn mu-btn--apply" style={{"--o-bg":"var(--mu-gradient)"}} onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
          <Card n="4" name="Glass + gradient orb" use="Dark glass pill with white text and a hairline; the gradient orb fills on hover.">
            <a href="#" className="mu-btn mu-btn--apply" style={{"--o-bg":"rgba(255,255,255,.08)","--o-fg":"#FAFAFA","--o-orb":"var(--mu-gradient-brand)","--o-on":"#090909","boxShadow":"inset 0 0 0 1px rgba(255,255,255,.22)","backdropFilter":"blur(10px)"}} onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
          <Card n="5" name="On light · black + gradient orb" surface="light" use="For white sections: black pill, gradient orb fills; text turns dark.">
            <a href="#" className="mu-btn mu-btn--apply" style={{"--o-bg":"#090909","--o-fg":"#FAFAFA","--o-orb":"var(--mu-gradient-brand)","--o-on":"#090909"}} onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
        </div>

        {/* ---------------- Chosen: the site's buttons (styles/components/buttons.css) ---------------- */}
        <h2 className="lab__group"><span>Chosen · in the design system</span><i>use these across the site</i></h2>
        <div className="lab__grid">
          <Card n="A" name="Apply now · on dark" use=".mu-btn.mu-btn--apply. Orb fill: the arrow's circle grows to fill the whole button. Primary CTA.">
            <a href="#" className="mu-btn mu-btn--apply" onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
          <Card n="A" name="Apply now · on light" surface="light" use="Add .mu-btn--on-light: a black pill whose yellow orb fills on hover.">
            <a href="#" className="mu-btn mu-btn--apply mu-btn--on-light" onClick={e => e.preventDefault()}>Apply now<span className="mu-btn__i"><Arrow /></span></a>
          </Card>
          <Card n="B" name="Register now" surface="light" use=".mu-btn.mu-btn--press. A physical key that presses down. Events and forms.">
            <button type="button" className="mu-btn mu-btn--press mu-btn--on-light">Register now</button>
          </Card>
          <Card n="C" name="Download · on imagery" surface="photo" use=".mu-btn.mu-btn--glass. Clear watery glass; colour pools from the cursor like water.">
            <a href="#" className="mu-btn mu-btn--glass" onClick={e => e.preventDefault()}>Download brochure <Download /></a>
          </Card>
          <Card n="C" name="Download · on dark" use="The same glass on a dark section.">
            <a href="#" className="mu-btn mu-btn--glass" onClick={e => e.preventDefault()}>Download brochure <Download /></a>
          </Card>
          <Card n="C" name="Download · on light" surface="light" use="Add .mu-btn--on-light: milky glass with dark text.">
            <a href="#" className="mu-btn mu-btn--glass mu-btn--on-light" onClick={e => e.preventDefault()}>Download brochure <Download /></a>
          </Card>
        </div>

        {/* ---------------- Primary ---------------- */}
        <h2 className="lab__group"><span>Primary · the main call to action</span><i>01–06</i></h2>
        <div className="lab__grid">
          <Card n={1} name="Shine" use="A light streak glides across now and then, and again on hover. Hero “Apply now”.">
            <a href="#" className="bx bx-shine" onClick={e => e.preventDefault()}>Apply now <Arrow /></a>
          </Card>
          <Card n={2} name="Orb fill" use="The arrow's circle grows to fill the whole button. Strong primary CTA.">
            <a href="#" className="bx bx-orb" onClick={e => e.preventDefault()}>
              <span className="bx-orb__t">Apply now</span><span className="bx-orb__i"><Arrow /></span>
            </a>
          </Card>
          <Card n={3} name="Magnetic" use="The button leans towards the cursor before you reach it. Hero, final CTA.">
            <div className="bx-magnet-zone">
              <a href="#" className="bx bx-magnet" data-magnet onClick={e => e.preventDefault()}>
                <span className="bx-magnet__t">Start your application <Arrow /></span>
              </a>
            </div>
          </Card>
          <Card n={4} name="Gradient orbit" use="The MU gradient circles the border without stopping and speeds up on hover. Premium CTA on dark.">
            <a href="#" className="bx bx-orbit" onClick={e => e.preventDefault()}>Book a campus visit <ArrowUp /></a>
          </Card>
          <Card n={5} name="Aurora glow" surface="light" use="A soft MU-gradient glow under a black button, which lifts on hover. Primary CTA on light.">
            <span className="bx-aurora-wrap">
              <a href="#" className="bx bx-aurora" onClick={e => e.preventDefault()}>Apply now <Arrow /></a>
            </span>
          </Card>
          <Card n={6} name="3D press" surface="light" use="A physical key: rises on hover, presses down when you click. Playful, events and forms.">
            <button type="button" className="bx bx-press">Register for the event</button>
          </Card>
        </div>

        {/* ---------------- Apply now: more variations ---------------- */}
        <h2 className="lab__group"><span>Apply now · more variations</span><i>21–32</i></h2>
        <div className="lab__grid">
          <Card n={21} name="Arrow chase" use="The arrow shoots off to the right and a new one slides in from the left. Clean, works anywhere.">
            <a href="#" className="bx bx-chase" onClick={e => e.preventDefault()}>
              Apply now <span className="bx-chase__i"><Arrow /><Arrow /></span>
            </a>
          </Card>
          <Card n={22} name="Push reveal" use="A black arrow circle pushes in beside the label on hover. Nav “Apply” button.">
            <a href="#" className="bx bx-push" onClick={e => e.preventDefault()}>
              <span className="bx-push__i"><Arrow /></span>Apply now
            </a>
          </Card>
          <Card n={23} name="Deadline chip" use="A live dot plus the closing date in a chip, which turns yellow on hover. Admissions banners. Date is a placeholder.">
            <a href="#" className="bx bx-dead" onClick={e => e.preventDefault()}>
              <span className="bx-dead__l"><i aria-hidden="true" />Apply now</span>
              <span className="bx-dead__d">Closes 15 Jan</span>
            </a>
          </Card>
          <Card n={24} name="Fanned layers" surface="light" use="Two gradient layers fan out from behind the button, like a deck of cards.">
            <span className="bx-fan">
              <span className="bx-fan__l bx-fan__l--a" aria-hidden="true" />
              <span className="bx-fan__l bx-fan__l--b" aria-hidden="true" />
              <a href="#" className="bx bx-fan__b" onClick={e => e.preventDefault()}>Apply now <Arrow /></a>
            </span>
          </Card>
          <Card n={25} name="Curtain" use="The white face splits open top and bottom to show the MU gradient underneath.">
            <a href="#" className="bx bx-curtain" onClick={e => e.preventDefault()}>Apply now <Arrow /></a>
          </Card>
          <Card n={26} name="Flowing gradient" use="The MU gradient flows across the button without stopping, faster on hover. Hero CTA on dark.">
            <a href="#" className="bx bx-flow" onClick={e => e.preventDefault()}>Apply now <Arrow /></a>
          </Card>
          <Card n={27} name="Rotating badge" use="Circular text spins around an arrow and speeds up on hover. Floating “Apply” in a corner, or the hero.">
            <a href="#" className="bx-badge" onClick={e => e.preventDefault()} aria-label="Apply now">
              <svg className="bx-badge__ring" viewBox="0 0 120 120" aria-hidden="true">
                <defs><path id="bxCirc" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
                <text><textPath href="#bxCirc" textLength="292">APPLY NOW · APPLY NOW · APPLY NOW ·</textPath></text>
              </svg>
              <span className="bx-badge__c"><ArrowUp /></span>
            </a>
          </Card>
          <Card n={28} name="3D tilt" surface="photo" use="The button tilts towards the cursor in 3D, with a glossy highlight. Over imagery.">
            <a href="#" className="bx bx-tilt" data-tilt onClick={e => e.preventDefault()}><span>Apply now</span> <Arrow /></a>
          </Card>
          <Card n={29} name="Ticker" use="On hover the label turns into a scrolling ticker. Bold, for campaign pages.">
            <a href="#" className="bx bx-tick" onClick={e => e.preventDefault()} aria-label="Apply now">
              <span className="bx-tick__s" aria-hidden="true">Apply now</span>
              <span className="bx-tick__t" aria-hidden="true">
                {[0, 1].map(k => <span key={k}>Apply now ✦ Apply now ✦ Apply now ✦&nbsp;</span>)}
              </span>
            </a>
          </Card>
          <Card n={30} name="Confetti" surface="light" use="Click: a burst of MU-coloured confetti. For the moment someone actually applies.">
            <button type="button" className="bx bx-confetti" data-confetti>Apply now <Arrow /></button>
          </Card>
          <Card n={31} name="Neon" use="A gold outline that glows softly, then fills with gold on hover. Night and event sections.">
            <a href="#" className="bx bx-neon" onClick={e => e.preventDefault()}>Apply now <Arrow /></a>
          </Card>
          <Card n={32} name="Editorial" surface="light" use="A large serif italic with an arrow circle: the underline draws and the circle fills. Magazine-style sections.">
            <a href="#" className="bx-edit" onClick={e => e.preventDefault()}>
              <span className="bx-edit__t">Apply now</span><span className="bx-edit__i"><ArrowUp /></span>
            </a>
          </Card>
        </div>

        {/* ---------------- Secondary ---------------- */}
        <h2 className="lab__group"><span>Secondary · next to a primary, or on cards</span><i>07–12</i></h2>
        <div className="lab__grid">
          <Card n={7} name="Fill sweep" use="White fills in from the left and the text flips to black. The classic secondary.">
            <a href="#" className="bx bx-sweep" onClick={e => e.preventDefault()}>Explore programmes</a>
          </Card>
          <Card n={8} name="Liquid gradient" use="An MU-gradient pool spreads out from exactly where the cursor enters.">
            <a href="#" className="bx bx-liquid" data-track onClick={e => e.preventDefault()}><span>Download brochure</span></a>
          </Card>
          <Card n={9} name="Glass" surface="photo" use="Frosted glass over a photo, with a light that follows the cursor. Over the hero image.">
            <a href="#" className="bx bx-glass" data-track onClick={e => e.preventDefault()}><span>Watch the film</span></a>
          </Card>
          <Card n={10} name="Border trace" use="A gold line draws itself around the border on hover.">
            <a href="#" className="bx bx-trace" onClick={e => e.preventDefault()}>Talk to admissions</a>
          </Card>
          <Card n={11} name="Split" surface="light" use="The label and the arrow pull apart, and the arrow turns. Cards, “View all” links.">
            <a href="#" className="bx-split" onClick={e => e.preventDefault()}>
              <span className="bx-split__t">View all stories</span><span className="bx-split__i"><ArrowUp /></span>
            </a>
          </Card>
          <Card n={12} name="Jelly" surface="light" use="Squishes and wobbles on hover, like jelly. Fun, for student-life sections.">
            <button type="button" className="bx bx-jelly">Meet the students</button>
          </Card>
        </div>

        {/* ---------------- Tertiary ---------------- */}
        <h2 className="lab__group"><span>Tertiary · quiet buttons and links</span><i>13–16</i></h2>
        <div className="lab__grid">
          <Card n={13} name="Text roll" surface="light" use="The label rolls up and a fresh copy rolls in from below. Nav links, ghost buttons.">
            <a href="#" className="bx bx-roll" onClick={e => e.preventDefault()}>
              <span className="bx-roll__w"><span className="bx-roll__t" data-text="Explore programmes">Explore programmes</span></span>
            </a>
          </Card>
          <Card n={14} name="Letter cascade" use="Each letter rolls on its own beat, left to right. Ghost buttons on dark.">
            <a href="#" className="bx bx-letters" onClick={e => e.preventDefault()} aria-label="See the curriculum">
              <span aria-hidden="true"><Letters text="See the curriculum" /></span>
            </a>
          </Card>
          <Card n={15} name="Scramble" use="Letters shuffle like a departure board, then settle. Data and tech-flavoured sections.">
            <a href="#" className="bx bx-scramble" data-scramble onClick={e => e.preventDefault()}>
              <span className="bx-scramble__t">VIEW PLACEMENTS</span>
            </a>
          </Card>
          <Card n={16} name="Underline slide" surface="light" use="The gradient underline slides out to the right and comes back from the left. Inline text links.">
            <a href="#" className="bx-line" onClick={e => e.preventDefault()}>Read the full story <Arrow /></a>
          </Card>
        </div>

        {/* ---------------- Interactive ---------------- */}
        <h2 className="lab__group"><span>Interactive · feedback when you act</span><i>17–20</i></h2>
        <div className="lab__grid">
          <Card n={17} name="Ripple" use="A gradient ripple spreads from where you click. Any button that needs a click response.">
            <button type="button" className="bx bx-ripple" data-ripple>Click me</button>
          </Card>
          <Card n={18} name="Submit → done" surface="light" use="Click: the button shrinks into a spinner, then turns into a tick. Forms, enquiries.">
            <button type="button" className="bx bx-state" data-state>
              <span className="bx-state__t">Send enquiry</span>
              <span className="bx-state__spin" aria-hidden="true" />
              <span className="bx-state__ok" aria-hidden="true"><Check /></span>
            </button>
          </Card>
          <Card n={19} name="Hold to confirm" use="Press and hold: it fills up, then confirms. For actions that matter, e.g. submit application.">
            <button type="button" className="bx bx-hold" data-hold>
              <span className="bx-hold__fill" aria-hidden="true" />
              <span className="bx-hold__t">Hold to submit</span>
              <span className="bx-hold__ok">Submitted <Check /></span>
            </button>
          </Card>
          <Card n={20} name="Spotlight border" use="The border lights up only near the cursor, like a torch along the edge.">
            <a href="#" className="bx bx-spot" data-track onClick={e => e.preventDefault()}>Browse masterclasses <Arrow /></a>
          </Card>
        </div>
      </div>
    </main>
  );
}
