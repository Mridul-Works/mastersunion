/* DayAtMU: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initDayAtMU() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 8 — A Tuesday at Masters' Union: the day dial.
     CONTENT: one entry per moment, in order.
       h (hour of the day, 7.5 = 07:30; sets where the photo sits on the dial),
       time 'HH:MM', ap 'AM' | 'PM', phase (inside the dial), place,
       title, body, tag + cap (line under the text), img (dial + card photo).
     07:30 and 09:00 come from the live page. 11:30–19:30 are PLACEHOLDER copy
     and images: replace before launch.
     The dial is a 24-hour clock (20° per hour). Scrolling turns it so each
     moment's time arrives at the orange marker, and the background follows
     the light: soft dawn, bright noon, golden evening, dark night (SKY).
     ========================================================================= */
  (function dayAtMU() {
    const sec = document.getElementById('dy');
    if (!sec) return;
    const $ = id => document.getElementById(id);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vertical = matchMedia('(max-width: 900px), (max-aspect-ratio: 1/1)');
    const IMG = 'https://images.mastersunion.link/uploads/07122026/v1/';
    const DEG = 20;          // degrees per hour on the dial
    const STEP_MS = 1000;    // how long one turn takes

    const DAY = [
      { h: 7.5, time: '07:30', ap: 'AM', phase: 'Early morning', place: 'Hostel', title: 'Checking Shopify numbers',
        body: "Before coffee, you check Shopify. Someone in Pune ordered three units at 2am. The flatlay on your desk isn't a mood board — it's yesterday's production run.",
        tag: 'Food Lab', cap: "Sal's, The Bowl, Lexi's, Woody's, Noon — student brands built in the Food Lab.", img: IMG + 'food-lab-packaging.webp' },
      { h: 9, time: '09:00', ap: 'AM', phase: 'Morning', place: 'Lecture hall', title: "The lecture that isn't really a lecture",
        body: 'The person in front of the room built and ran Bharti Airtel and SoftBank India. No slides — just questions that make your answer fall apart out loud. He tells you your pricing is wrong.',
        tag: 'Leadership', cap: 'Manoj Kohli — ex MD & CEO, Bharti Airtel; ex Country Head, SoftBank India.', img: 'https://mastersunionuniversity.org/assets/mu-03-BAP1MRzx.webp' },
      { h: 12, time: '12:00', ap: 'PM', phase: 'Noon', place: 'Cafeteria', title: 'Lunch that turns into a pitch',                                /* placeholder */
        body: "A founder on campus for a session sits at your table. By dessert you've pitched your idea twice and been told exactly who to call next.",
        tag: 'Mentorship', cap: 'Founders and operators are on campus every week.', img: IMG + 'founders-fellowship.webp' },
      { h: 13, time: '01:00', ap: 'PM', phase: 'Afternoon', place: 'The corridor', title: 'A content shoot between two classes',                  /* placeholder */
        body: 'Your brand needs a reel by tonight. The corridor becomes a set, a classmate becomes the model, and the edit happens on the walk back.',
        tag: 'Creator Lab', cap: 'Campaigns are scripted, shot and shipped by students.', img: IMG + 'creator-challenge.webp' },
      { h: 15, time: '03:00', ap: 'PM', phase: 'Afternoon', place: 'Fund room', title: 'Investment committee',                                     /* placeholder */
        body: 'Three founders, twenty minutes each. You argue the thesis, the numbers and the risk — and the student fund writes a real cheque.',
        tag: 'Student fund', cap: '₹5 Cr fund run by students.', img: IMG + 'faculty-speaker.webp' },
      { h: 16, time: '04:00', ap: 'PM', phase: 'Late afternoon', place: 'Food Lab', title: 'The afternoon production run',                         /* placeholder */
        body: 'The next batch goes into packaging. You fix the label copy, recheck the margins and book the pickup for three stores.',
        tag: 'Food Lab', cap: 'Real products, real stores, real margins.', img: IMG + 'food-lab-packaging.webp' },
      { h: 17, time: '05:00', ap: 'PM', phase: 'Evening', place: 'Auditorium', title: 'Demo day, rehearsed until it sticks',                       /* placeholder */
        body: 'Your pitch gets torn apart by people who invest for a living. You rewrite the first slide four times. The fifth one lands.',
        tag: 'Demo Day', cap: 'Founders from here have pitched on Shark Tank India.', img: IMG + 'demo-day-speaker.webp' },
      { h: 19.5, time: '07:30', ap: 'PM', phase: 'Night', place: 'Campus', title: 'A hostel that runs like a startup',                              /* placeholder */
        body: 'Clubs with budgets, councils with targets and a post-mortem on the day. Tomorrow starts with Shopify again.',
        tag: 'Campus', cap: 'Life on campus in Gurugram.', img: IMG + 'campus-build.webp' }
    ];
    /* the room's light through the day: [hour, background]. Night turns the section dark. */
    const SKY = [[7.5, [247, 244, 236]], [17, [247, 244, 236]], [19.5, [10, 10, 10]]];
    function skyAt(h) {
      let i = 0; while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++;
      const [h0, c0] = SKY[i], [h1, c1] = SKY[i + 1], t = Math.max(0, Math.min(1, (h - h0) / (h1 - h0)));
      return c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
    }
    const N = DAY.length;
    const pad = n => String(n).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const wrap = a => ((a + 540) % 360) - 180;                      // angle to -180..180
    sec.style.setProperty('--n', N);
    $('dyTot').textContent = pad(N);

    /* ---------- build the dial: half-hour ticks, hour numerals, one photo per moment ---------- */
    const wheel = $('dyWheel'), rot = $('dyRot'), cardsBox = $('dyCards');
    const NS = 'http://www.w3.org/2000/svg';
    for (let k = 0; k < 72; k++) {                                  // every 5° = 15 minutes; hours are major
      const a = k * 5 * Math.PI / 180, major = k % 4 === 0, half = k % 2 === 0;
      const r1 = major ? 448 : half ? 455 : 459, r2 = 470;
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', (500 + r1 * Math.cos(a)).toFixed(1)); l.setAttribute('y1', (500 + r1 * Math.sin(a)).toFixed(1));
      l.setAttribute('x2', (500 + r2 * Math.cos(a)).toFixed(1)); l.setAttribute('y2', (500 + r2 * Math.sin(a)).toFixed(1));
      l.setAttribute('class', major ? 'dy__tick is-major' : 'dy__tick');
      $('dyTicks').appendChild(l);
    }
    const hours = Array.from({ length: 24 }, (_, h) => {
      const s = document.createElement('span');
      s.className = 'dy__hr';
      s.textContent = pad(h % 12 || 12) + (h === 0 || h === 12 ? (h ? ' PM' : ' AM') : '');
      wheel.appendChild(s); return s;
    });
    const plates = DAY.map((d, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dy__item'; b.tabIndex = -1;
      b.innerHTML = `<span class="dy__plate"><img src="${d.img}" alt="" decoding="async" draggable="false"></span>`;
      b.querySelector('img').addEventListener('error', e => { e.target.style.visibility = 'hidden'; });
      b.addEventListener('click', () => go(i));
      wheel.appendChild(b); return b;
    });
    const cards = DAY.map((d, i) => {
      const c = document.createElement('article');
      c.className = 'dy__card';
      c.setAttribute('aria-roledescription', 'slide');
      c.setAttribute('aria-label', `${d.time} ${d.ap}: ${d.title}`);
      c.innerHTML = `
        <div class="dy__txt">
          <p class="dy__when"><span class="dy__no">${pad(i + 1)}</span><span class="dy__time">${d.time}</span><span class="dy__ap">${d.ap}</span></p>
          <h3 class="dy__h">${esc(d.title)}</h3>
          <p class="dy__p">${esc(d.body)}</p>
          <p class="dy__meta"><small>${esc(d.tag)} · ${esc(d.place)}</small>${esc(d.cap)}</p>
          ${i === N - 1 ? '<p class="dy__after">Wednesday has a pitch. Thursday has a corporate challenge. Friday is for recovering. <em>Slightly.</em></p><a class="mu-btn mu-btn--glass mu-btn--on-light dy__go" href="#">See a day in the life<svg width="13" height="13" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>' : ''}
        </div>
        <figure class="dy__fig"><img src="${d.img}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" draggable="false"></figure>`;
      c.querySelector('.dy__fig img').addEventListener('error', e => { e.target.style.display = 'none'; });
      c.inert = true;
      cardsBox.appendChild(c); return c;
    });

    /* ---------- draw: cur is the hour of the day sitting at the marker ---------- */
    let cur = DAY[0].h;
    function draw() {
      const D = wheel.offsetWidth, c = D / 2;
      const v = vertical.matches, FOCUS = v ? 90 : 0, dir = v ? -1 : 1;     // marker at 3 o'clock (6 o'clock on phones)
      const at = h => FOCUS + dir * (h - cur) * DEG;
      hours.forEach((el, h) => {
        const deg = at(h), a = deg * Math.PI / 180, off = Math.abs(wrap(deg - FOCUS));
        const r = D * .31;
        el.style.transform = `translate3d(${(c + r * Math.cos(a)).toFixed(1)}px,${(c + r * Math.sin(a)).toFixed(1)}px,0) translate(-50%,-50%)`;
        el.style.opacity = clamp(1 - off / 95, 0, 1).toFixed(3);
        el.style.color = off < DEG / 2 ? 'var(--ink)' : '';
      });
      plates.forEach((el, k) => {
        const deg = at(DAY[k].h), a = deg * Math.PI / 180, off = Math.abs(wrap(deg - FOCUS));
        const near = Math.max(0, 1 - off / 40);
        const x = c + D * .4 * Math.cos(a), y = c + D * .4 * Math.sin(a);
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(.82 + near * .3).toFixed(3)})`;
        el.style.opacity = clamp(1.6 - off / 70, 0, 1).toFixed(3);
        el.style.visibility = off > 112 ? 'hidden' : '';
        el.style.zIndex = Math.round(20 - off / 10);
      });
      rot.style.transform = `rotate(${(FOCUS - dir * cur * DEG).toFixed(2)}deg)`;
      $('dyFixed').style.transform = `rotate(${FOCUS}deg)`;
      const sky = skyAt(cur), lum = (sky[0] * .3 + sky[1] * .59 + sky[2] * .11) / 255;
      sec.style.setProperty('--bg', `rgb(${sky.join(',')})`);
      sec.classList.toggle('is-night', lum < .5);
    }

    /* ---------- turning: tween cur to a moment's hour ---------- */
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let target = cur, from = cur, t0 = 0, raf = 0;
    function turnTo(h) {
      from = cur; target = h; t0 = performance.now();
      if (reduce) { cur = target; draw(); return; }
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function frame(now) {
      const p = Math.min(1, (now - t0) / STEP_MS);
      cur = from + (target - from) * ease(p);
      draw();
      raf = p < 1 ? requestAnimationFrame(frame) : 0;
    }

    /* ---------- labels that roll over ---------- */
    function swap(el, text, back) {
      const span = el.firstElementChild;
      if (span.textContent === text) return;
      clearTimeout(el._t);
      if (reduce || !span.textContent) { span.textContent = text; return; }
      el.classList.toggle('is-back', back); el.classList.remove('is-pre'); el.classList.add('is-out');
      el._t = setTimeout(() => {
        span.textContent = text; el.classList.remove('is-out'); el.classList.add('is-pre');
        void el.offsetWidth; el.classList.remove('is-pre');
      }, 300);
    }

    /* ---------- the moment in focus ---------- */
    let active = -1;
    function setActive(i) {
      if (i === active) return;
      const back = i < active, first = active < 0, d = DAY[i];
      cards.forEach((c, k) => { c.classList.toggle('is-on', k === i); c.classList.toggle('is-past', k < i); c.inert = k !== i; });
      plates.forEach((p, k) => p.classList.toggle('on', k === i));
      swap($('dyPhase'), d.phase, back);
      $('dyHour').textContent = `${d.time} ${d.ap} · ${d.place}`;
      $('dyIdx').textContent = pad(i + 1);
      $('dyPrev').disabled = i === 0;
      $('dyNext').disabled = i === N - 1;
      if (!first) $('dyLive').textContent = `${d.time} ${d.ap}: ${d.title}`;
      active = i;
      if (first) { cur = target = d.h; draw(); } else turnTo(d.h);
    }

    /* ---------- scroll drives the day ---------- */
    const range = () => Math.max(1, sec.offsetHeight - innerHeight);
    function onScroll() {
      const p = clamp(-sec.getBoundingClientRect().top / range(), 0, 1);
      setActive(clamp(Math.round(p * (N - 1)), 0, N - 1));
      $('dyBar').style.setProperty('--p', p.toFixed(4));
    }
    function go(i) {
      i = clamp(i, 0, N - 1);
      const top = sec.getBoundingClientRect().top + scrollY + range() * (i / (N - 1)) + 1;
      scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    }
    $('dyPrev').addEventListener('click', () => go(active - 1));
    $('dyNext').addEventListener('click', () => go(active + 1));
    $('dySkip').addEventListener('click', () => {
      scrollTo({ top: sec.getBoundingClientRect().top + scrollY + sec.offsetHeight, behavior: reduce ? 'auto' : 'smooth' });
    });
    $('dyBar').addEventListener('click', e => {
      const r = e.currentTarget.getBoundingClientRect();
      go(Math.round((e.clientX - r.left) / r.width * (N - 1)));
    });
    // left / right arrows while the section fills the screen and nothing else has focus
    let inView = false;
    new IntersectionObserver(es => { inView = es[0].intersectionRatio > .6; }, { threshold: [0, .6, 1] }).observe(sec.firstElementChild);
    document.addEventListener('keydown', e => {
      if (!inView || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = document.activeElement;
      if (t && t !== document.body && !sec.contains(t)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    });

    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { draw(); onScroll(); });
    vertical.addEventListener('change', draw);
    onScroll();
    draw();
  })();

}
