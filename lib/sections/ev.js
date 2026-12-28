/* AdmissionsConnect: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initAdmissionsConnect() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 5 — Admissions Connect: live sessions & campus events.
     CONTENT: one entry per session, in date order.
       date 'YYYY-MM-DD', start 'HH:MM' (24h, IST), mins (length in minutes)
       mode  'Virtual' | 'On campus'          kind  'MasterClass' | 'Webinar' | 'Campus tour' | '1:1' | …
       title, programme (optional), host, role, where, desc, img (the poster), href (Register link)
     The countdown, LIVE NOW / ENDED and Add to calendar are worked out from
     date + start + mins.
     Session 01 is the one from the live site (its description is cut short
     there, so the last sentence here is a stand-in) and its poster is a
     placeholder photo. Sessions 02–07 are PLACEHOLDER: replace before launch.
     ========================================================================= */
  const EV_IMG = 'https://images.mastersunion.link/uploads/07122026/';
  const EVENTS = [
    { date: '2026-12-09', start: '12:00', mins: 60, mode: 'Virtual', kind: 'MasterClass', programme: 'Owners & Promoters Management Programme',
      title: 'How Successful Family Businesses Handle Differences and Grow Together',
      host: 'Shaily Gupta', role: 'Former Global Advisory Head & HR Head, APAC', where: 'Zoom', img: EV_IMG + 'v1/faculty-speaker.webp', href: '#',
      desc: 'Most family business disagreements are not really about the business. A founder who wants to protect what was built. A successor who wants to move faster. A sibling who holds shares but has no role in the day-to-day. This session looks at how families that last turn those differences into decisions.' },
    { date: '2026-12-11', start: '16:00', mins: 120, mode: 'On campus', kind: 'Campus tour',                                         /* placeholder */
      title: 'Open House: spend an afternoon on campus', host: 'Admissions team', role: 'Masters’ Union', where: 'Gurugram campus',
      img: EV_IMG + 'v1/campus-build.webp', href: '#',
      desc: 'Walk the campus, sit in on a live class and meet students and faculty. Bring your questions about programmes, life on campus and admissions.' },
    { date: '2026-12-13', start: '11:00', mins: 60, mode: 'Virtual', kind: 'Webinar', programme: 'Undergraduate Programmes',          /* placeholder */
      title: 'Inside the UG programme: how learning by doing works', host: 'Admissions team', role: 'Masters’ Union', where: 'Zoom',
      img: EV_IMG + 'v2/ten-things-cover.webp', href: '#',
      desc: 'What a week looks like, how projects are graded and what students build in their first year. Ends with an open Q&A.' },
    { date: '2026-12-14', start: '15:00', mins: 30, mode: 'Virtual', kind: '1:1',                                                  /* placeholder */
      title: '1:1 with an admissions counsellor', host: 'Admissions counsellor', role: 'Masters’ Union', where: 'Google Meet',
      img: EV_IMG + 'v1/careers-graduation.webp', href: '#',
      desc: 'A private 30-minute conversation about your goals, the right programme for you and the application process.' },
    { date: '2026-12-16', start: '18:00', mins: 90, mode: 'Virtual', kind: 'MasterClass',                                         /* placeholder */
      title: 'Building a D2C brand from zero', host: 'Masters’ Union faculty', role: 'Founders and operators', where: 'Zoom',
      img: EV_IMG + 'v2/d2c-dropshipping-mela.webp', href: '#',
      desc: 'From the first product to the first thousand customers: how student teams launch and grow real D2C brands in a term.' },
    { date: '2026-12-18', start: '17:00', mins: 180, mode: 'On campus', kind: 'Demo Day',                                         /* placeholder */
      title: 'Demo Day: watch student founders pitch', host: 'Student founders', role: 'Masters’ Union', where: 'Gurugram campus',
      img: EV_IMG + 'v1/demo-day-speaker.webp', href: '#',
      desc: 'Student teams pitch the companies they built this term to investors and operators. Stay for the networking after.' },
    { date: '2026-12-20', start: '12:00', mins: 60, mode: 'Virtual', kind: 'Webinar', programme: 'Postgraduate Programmes',          /* placeholder */
      title: 'Info session: postgraduate programmes', host: 'Admissions team', role: 'Masters’ Union', where: 'Zoom',
      img: EV_IMG + 'v2/entrepreneurship-students.webp', href: '#',
      desc: 'Programme structure, outcomes, fees and scholarships, and how the selection process works.' }
  ];

  (function sessions() {
    const $ = id => document.getElementById(id);
    const sec = $('ev'); if (!sec) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = matchMedia('(max-width: 900px)');
    const pad = n => String(n).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const deck = $('evDeck'), line = $('evLine');
    const FILTERS = [
      { id: 'all', label: 'All', test: () => true },
      { id: 'virtual', label: 'Virtual', test: e => e.mode === 'Virtual' },
      { id: 'campus', label: 'On campus', test: e => e.mode === 'On campus' },
      { id: 'one', label: '1:1', test: e => e.kind === '1:1' }
    ];

    /* ---------- time ---------- */
    EVENTS.forEach(e => {
      e._s = new Date(`${e.date}T${e.start}:00+05:30`);
      e._e = new Date(e._s.getTime() + e.mins * 6e4);
      const [h, m] = e.start.split(':').map(Number);
      e._time = `${(h % 12) || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`;
      const d = new Date(e.date + 'T00:00:00');
      e._d = { day: pad(d.getDate()), mon: MON[d.getMonth()], long: `${pad(d.getDate())} ${MON[d.getMonth()]} ${d.getFullYear()}` };
      e._len = e.mins < 60 ? `${e.mins} min` : `${+(e.mins / 60).toFixed(1)} hr`;
    });
    function when(e) {
      const now = Date.now();
      if (now >= e._e) return { cls: 'is-past', text: 'Ended' };
      if (now >= e._s) return { cls: 'is-live', text: 'Live now' };
      let s = Math.floor((e._s - now) / 1000);
      const d = Math.floor(s / 86400); s %= 86400;
      const h = Math.floor(s / 3600); s %= 3600;
      const m = Math.floor(s / 60); s %= 60;
      return { cls: '', text: d ? `Starts in ${d}d ${pad(h)}h ${pad(m)}m` : `Starts in ${pad(h)}h ${pad(m)}m ${pad(s)}s` };
    }

    /* ---------- cards ---------- */
    const modeCls = e => e.kind === '1:1' ? 'is-one' : e.mode === 'On campus' ? 'is-campus' : '';
    const cards = EVENTS.map((e, i) => {
      const c = document.createElement('article');
      c.className = 'ev__card ' + modeCls(e);
      c.tabIndex = 0; c.style.setProperty('--n', i);
      c.setAttribute('role', 'group'); c.setAttribute('aria-roledescription', 'slide');
      c.setAttribute('aria-label', `${e.title}, ${e._d.long}`);
      c.innerHTML = `<div class="ev__in">
        <div class="ev__poster"><img src="${e.img}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async" draggable="false"></div>
        <span class="ev__glare" aria-hidden="true"></span>
        <div class="ev__strip" aria-hidden="true">
          <span class="ev__sd"><b>${e._d.day}</b>${e._d.mon}</span>
          <span class="ev__st">${esc(e.title)}</span>
          <span class="ev__sm"></span>
        </div>
        <div class="ev__info">
          <p class="ev__top" style="--k:0"><span class="ev__mode"><i></i>${esc(e.mode)}</span><span>${e._d.long}</span><span class="ev__when" data-when></span></p>
          <p class="ev__type" style="--k:1">${esc(e.kind)}${e.programme ? ' · ' + esc(e.programme) : ''}</p>
          <h3 class="ev__h" style="--k:2">${esc(e.title)}</h3>
          <p class="ev__host" style="--k:3"><small>Hosted by</small><b>${esc(e.host)}</b>${e.role ? `<span>${esc(e.role)}</span>` : ''}</p>
          <div class="ev__descw" style="--k:4"><p class="ev__desc">${esc(e.desc)}</p><button class="ev__more" type="button" aria-expanded="false">Read more</button></div>
          <dl class="ev__meta" style="--k:5">
            <div><dt>IST</dt><dd>${e._time}</dd></div>
            <div><dt>Duration</dt><dd>${e._len}</dd></div>
            <div><dt>Where</dt><dd>${esc(e.where)}</dd></div>
          </dl>
          <div class="ev__acts" style="--k:6">
            <a class="ev__reg" href="${esc(e.href || '#')}"><span>Register now</span><i>${ARROW}${ARROW}</i></a>
            <button class="ev__cal" type="button" aria-label="Add to calendar"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="3.5" width="11" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg><span>Add to calendar</span></button>
          </div>
        </div></div>`;
      // the Read more only shows when the text is actually cut off
      const more = c.querySelector('.ev__more'), dw = c.querySelector('.ev__descw');
      more.addEventListener('click', ev => {
        ev.stopPropagation();
        const open = dw.classList.toggle('is-open');
        more.textContent = open ? 'Show less' : 'Read more'; more.setAttribute('aria-expanded', open);
      });
      c.querySelector('.ev__cal').addEventListener('click', ev => { ev.stopPropagation(); calendar(e, ev.currentTarget); });
      c.addEventListener('click', () => { if (!mobile.matches && !c.classList.contains('is-active')) go(i, true); });
      c.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === c && !c.classList.contains('is-active')) { ev.preventDefault(); go(i, true); } });
      // gentle parallax + light on the open poster
      c.addEventListener('pointermove', ev => {
        if (!c.classList.contains('is-active') || ev.pointerType !== 'mouse') return;
        const p = c.querySelector('.ev__poster').getBoundingClientRect();
        c.style.setProperty('--mx', Math.max(-1, Math.min(1, ((ev.clientX - p.left) / p.width) * 2 - 1)).toFixed(3));
        c.style.setProperty('--my', Math.max(-1, Math.min(1, ((ev.clientY - p.top) / p.height) * 2 - 1)).toFixed(3));
      });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--mx', 0); c.style.setProperty('--my', 0); });
      deck.appendChild(c);
      return c;
    });
    function fitMore() {
      cards.forEach((c, i) => {
        if (!mobile.matches && i !== cur) return;                   // a closed card has no room to measure
        const d = c.querySelector('.ev__desc'), w = c.querySelector('.ev__descw');
        if (w.classList.contains('is-open')) return;
        c.querySelector('.ev__more').hidden = d.scrollHeight <= d.clientHeight + 2;
      });
    }

    /* ---------- background wash ---------- */
    const amb = EVENTS.map(e => { const a = document.createElement('i'); a.style.backgroundImage = `url("${e.img}")`; $('evAmb').appendChild(a); return a; });

    /* ---------- state ---------- */
    let filter = 'all', visible = EVENTS.map((e, i) => i), cur = -1, entered = false, fitT = 0;
    function layout() { place(); requestAnimationFrame(fitMore); }
    /* each tile's photo hugs the open card; every step out is smaller and dimmer */
    const SCALE = [.56, .44, .35, .28];
    function place(stagger) {
      const W = cards[0].offsetWidth, P = W * .4, pw = P - 20, ox = W / 2 - 10 - pw / 2;
      const pos = visible.indexOf(cur), small = mobile.matches;
      cards.forEach((c, i) => {
        const p = visible.indexOf(i);
        c.style.transitionDelay = stagger ? `${120 + Math.abs(p - pos) * 90}ms` : '';
        if (p < 0) { c.style.zIndex = 0; return; }
        const d = p - pos, a = Math.abs(d), sg = Math.sign(d);
        if (!d) { c.style.transform = 'translate3d(0,0,0) scale(1)'; c.style.opacity = 1; c.style.zIndex = 20; return; }
        if (small) { c.style.transform = `translate3d(${sg * 50}px,0,0) scale(.94)`; c.style.opacity = 0; c.style.zIndex = 10 - a; return; }
        let x = W / 2 + 26, s = SCALE[0];
        for (let k = 1; k <= a; k++) {
          const sk = SCALE[Math.min(k - 1, SCALE.length - 1)];
          x += (k > 1 ? s * pw / 2 + 16 : 0) + sk * pw / 2; s = sk;
        }
        c.style.transform = `translate3d(${(sg * x - ox * s).toFixed(1)}px,0,0) scale(${s})`;
        c.style.opacity = a > 4 ? 0 : (1 - (a - 1) * .18).toFixed(2);
        c.style.zIndex = 20 - a;
      });
      if (stagger) setTimeout(() => cards.forEach(c => { c.style.transitionDelay = ''; }), 1600);
    }
    function swapNum(el, text) {
      const span = el.firstElementChild;
      if (span.textContent === text) return;
      if (reduce || !entered) { span.textContent = text; return; }
      el.classList.add('is-out');
      setTimeout(() => { span.textContent = text; el.classList.remove('is-out'); el.classList.add('is-pre'); void el.offsetWidth; el.classList.remove('is-pre'); }, 220);
    }
    function go(i, byUser, fromScroll) {
      if (i === cur) return;
      cur = i;
      const pos = visible.indexOf(i);
      cards.forEach((c, k) => {
        const on = k === i;
        c.classList.toggle('is-active', on);
        c.querySelector('.ev__info').inert = !on;
        c.setAttribute('aria-current', on ? 'true' : 'false');
      });
      amb.forEach((a, k) => a.classList.toggle('is-on', k === i));
      swapNum($('evCur'), pad(pos + 1));
      $('evPrev').disabled = pos <= 0; $('evNext').disabled = pos >= visible.length - 1;
      dots.forEach((d, k) => { const p = visible.indexOf(k); d.classList.toggle('is-on', k === i); d.classList.toggle('is-past', p > -1 && p < pos); });
      $('evFill').style.setProperty('--f', visible.length > 1 ? pos / (visible.length - 1) : 0);
      place();
      tick();
      clearTimeout(fitT); fitT = setTimeout(fitMore, reduce ? 0 : 1050);   // once the card has finished opening
      if (byUser) $('evLive').textContent = `${pos + 1} of ${visible.length}: ${EVENTS[i].title}, ${EVENTS[i]._d.long}`;
    }
    const step = d => { const p = visible.indexOf(cur) + d; if (p >= 0 && p < visible.length) go(visible[p], true); };
    $('evPrev').addEventListener('click', () => step(-1));
    $('evNext').addEventListener('click', () => step(1));
    sec.addEventListener('keydown', e => {
      if (e.target.closest('input,textarea')) return;
      if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
    });
    // swipe / drag sideways on the deck
    let sx = null, sy = 0;
    deck.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
    });
    // on phones the deck scrolls natively; the card in the middle is the current one
    let sT = 0;
    deck.addEventListener('scroll', () => {
      if (!mobile.matches) return;
      clearTimeout(sT); sT = setTimeout(() => {
        const mid = deck.scrollLeft + deck.clientWidth / 2;
        let best = cur, dist = Infinity;
        visible.forEach(k => { const c = cards[k], d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = k; } });
        go(best, false, true);
      }, 90);
    }, { passive: true });

    /* ---------- the date line ---------- */
    const dots = EVENTS.map((e, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ev__dot';
      b.setAttribute('aria-label', `${e.title}, ${e._d.long}`);
      b.innerHTML = `<span>${e._d.day} ${e._d.mon}</span>`;
      b.addEventListener('click', () => go(i, true));
      line.appendChild(b); return b;
    });
    function placeDots() {
      dots.forEach((d, i) => {
        const p = visible.indexOf(i);
        d.hidden = p < 0;
        if (p > -1) d.style.left = (visible.length > 1 ? p / (visible.length - 1) * 100 : 50) + '%';
      });
    }

    /* ---------- filters ---------- */
    const fbtns = FILTERS.map(f => {
      const n = EVENTS.filter(f.test).length;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ev__f'; b.setAttribute('aria-pressed', f.id === 'all' ? 'true' : 'false');
      b.innerHTML = `${esc(f.label)}<sup>${pad(n)}</sup>`;
      b.disabled = !n;
      b.addEventListener('click', () => setFilter(f.id));
      $('evFilters').appendChild(b); return b;
    });
    function movePill(instant) {
      const b = fbtns[FILTERS.findIndex(f => f.id === filter)], pill = $('evFpill');
      if (instant) pill.classList.add('no-anim');
      pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft}px)`;
      if (instant) { void pill.offsetWidth; pill.classList.remove('no-anim'); }
    }
    function setFilter(id) {
      if (id === filter) return;
      filter = id;
      const f = FILTERS.find(x => x.id === id);
      fbtns.forEach((b, k) => b.setAttribute('aria-pressed', FILTERS[k].id === id ? 'true' : 'false'));
      movePill();
      visible = EVENTS.map((e, i) => i).filter(i => f.test(EVENTS[i]));
      cards.forEach((c, i) => c.classList.toggle('is-off', !visible.includes(i)));
      $('evTotal').textContent = pad(visible.length);
      placeDots(); layout();
      const keep = visible[Math.floor((visible.length - 1) / 2)];          // the middle one, so tiles sit on both sides
      cur = -1; go(keep, true);
      $('evLive').textContent = `${f.label}: ${visible.length} session${visible.length === 1 ? '' : 's'}`;
    }

    /* ---------- live countdown ---------- */
    function tick() {
      cards.forEach((c, i) => {
        if (i !== cur && !mobile.matches) return;
        const w = when(EVENTS[i]), el = c.querySelector('[data-when]');
        el.textContent = w.text; el.className = 'ev__when ' + w.cls;
        const reg = c.querySelector('.ev__reg');
        reg.classList.toggle('is-past', w.cls === 'is-past');
        reg.firstElementChild.textContent = w.cls === 'is-past' ? 'Registration closed' : w.cls === 'is-live' ? 'Join now' : 'Register now';
      });
    }
    setInterval(() => { if (entered) tick(); }, 1000);

    /* ---------- add to calendar: a real .ics file ---------- */
    const icsTime = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const icsText = s => String(s).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
    function calendar(e, btn) {
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Masters Union//Admissions Connect//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
        `UID:${e.date}-${e.start.replace(':', '')}-${e.title.length}@mastersunion`, `DTSTAMP:${icsTime(new Date())}`,
        `DTSTART:${icsTime(e._s)}`, `DTEND:${icsTime(e._e)}`,
        `SUMMARY:${icsText(e.title)}`, `DESCRIPTION:${icsText(`${e.kind} hosted by ${e.host}. ${e.desc}`)}`, `LOCATION:${icsText(e.where)}`,
        e.href && e.href !== '#' ? `URL:${new URL(e.href, location.href).href}` : '',
        'END:VEVENT', 'END:VCALENDAR'
      ].filter(Boolean).join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      a.download = e.title.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) + '.ics';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      btn.classList.add('is-done'); btn.lastElementChild.textContent = 'Added';
      setTimeout(() => { btn.classList.remove('is-done'); btn.lastElementChild.textContent = 'Add to calendar'; }, 2600);
      toast('Calendar file downloaded');
    }
    let tT = 0;
    function toast(msg) { const t = $('evToast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2200); }

    /* ---------- arrival ---------- */
    new IntersectionObserver(es => es.forEach(e => {
      if (!entered && e.intersectionRatio >= .15) { entered = true; place(true); sec.classList.add('is-in'); tick(); }
    }), { threshold: [0, .15] }).observe(sec);

    $('evTotal').textContent = pad(visible.length);
    placeDots(); layout();
    go(visible[Math.floor((visible.length - 1) / 2)], false);          // open on the middle session
    requestAnimationFrame(() => movePill(true));
    if (document.fonts) document.fonts.ready.then(() => { movePill(true); fitMore(); });
    addEventListener('resize', () => { layout(); movePill(true); });
    mobile.addEventListener('change', () => { layout(); tick(); });
  })();

}
