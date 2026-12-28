/* ProgrammeFinder: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initProgrammeFinder() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 4 — Programme finder: the index.
     CONTENT: one entry per category.
       accent: the category's colour (tabs, spotlight, ring, Apply).
       img:    the category photo.  who: who the category is for.
       programmes: each one has
         deg + name       e.g. 'BBA' + 'Finance & Economics'
         cohort, round    numbers
         closes           the round's closing date, YYYY-MM-DD. Status is
                          worked out from it: open, closing soon (7 days or
                          less) or closed.
         href             the Apply / programme link
         img              the photo shown when this programme is hovered
         about            one line shown on the photo when hovered
         duration         shown on the photo when hovered
     Undergraduate names, cohorts, rounds and dates come from the live
     programme finder (it lists 07 in total; only 06 were visible, so one is
     missing). Every img / about / duration, and every other category, is
     PLACEHOLDER: the 7th category's name ("Competitions") is a guess from a
     cut-off label. Check all of it before launch.
     ========================================================================= */
  const PF_IMG = 'https://images.mastersunion.link/uploads/07122026/';
  const PF_CARD_IMG = 'https://cdn.unionstack.in/uploads/01102026/v1/bannerImageUg.webp';   // PLACEHOLDER: one photo on every card for now; set to '' to use each programme's img
  const PF_CATS = [
    { name: 'Undergraduate', accent: '#F7D344', img: PF_IMG + 'v2/entrepreneurship-students.webp',
      who: 'For students in Grade 11 & 12 ready to skip the textbook detour and start building.',
      programmes: [
        { deg: 'BBA', name: 'Technology & Business Management', cohort: 5, round: 1, closes: '2026-12-15', href: '#',
          img: PF_IMG + 'v2/ten-things-cover.webp', duration: '4 years',
          about: 'Business fundamentals with a builder’s toolkit: product, growth and tech, learnt by running live projects.' },
        { deg: 'BBA', name: 'Finance & Economics', cohort: 5, round: 1, closes: '2026-12-15', href: '#',
          img: PF_IMG + 'v2/d2c-dropshipping-mela.webp', duration: '4 years',
          about: 'Markets, money and how businesses really make it, taught with live portfolios and real P&Ls.' },
        { deg: 'BBA', name: 'Marketing & Psychology', cohort: 5, round: 1, closes: '2026-12-15', href: '#',
          img: PF_IMG + 'v1/creator-challenge.webp', duration: '4 years',
          about: 'Why people buy, and how to build brands they love. Campaigns go live, with real budgets.' },
        { deg: 'B.Tech', name: 'Data Science & AI', cohort: 3, round: 1, closes: '2026-12-15', href: '#',
          img: PF_IMG + 'v2/entrepreneurship-students.webp', duration: '4 years',
          about: 'From statistics to shipped models: build data products that real teams use.' },
        { deg: 'B.Tech', name: 'Robotics & AI', cohort: 3, round: 1, closes: '2026-12-15', href: '#',
          img: PF_IMG + 'v1/campus-build.webp', duration: '4 years',
          about: 'Hardware meets intelligence: design, build and program machines in the lab from year one.' },
        { deg: 'B.Tech', name: 'Computer Science & AI', cohort: 3, round: 1, closes: '2026-12-15', href: '#',
          img: PF_IMG + 'v1/founders-fellowship.webp', duration: '4 years',
          about: 'Core computer science with AI throughout, and a product shipped every term.' }
      ] },
    { name: 'Postgraduate', accent: '#F7D344', img: PF_IMG + 'v1/careers-graduation.webp',                  /* placeholder */
      who: 'For graduates and early professionals who want to learn by running real businesses.',
      programmes: [
        { deg: 'PGP', name: 'Technology & Business Management', cohort: 9, round: 2, closes: '2027-01-20', href: '#',
          img: PF_IMG + 'v1/careers-graduation.webp', duration: '16 months',
          about: 'A management programme built around tech businesses, taught by people who run them.' },
        { deg: 'PGP', name: 'Human Resources', cohort: 4, round: 2, closes: '2027-01-20', href: '#',
          img: PF_IMG + 'v1/faculty-speaker.webp', duration: '12 months',
          about: 'People strategy for fast-growing companies: hiring, culture and leadership in practice.' },
        { deg: 'PGP', name: 'Sports Management', cohort: 3, round: 1, closes: '2026-12-12', href: '#',
          img: PF_IMG + 'v1/immersion-slide.webp', duration: '12 months',
          about: 'The business of sport: leagues, teams, events and media, learnt on the ground.' }
      ] },
    { name: 'Executive', accent: '#F7D344', img: PF_IMG + 'v1/faculty-speaker.webp',                       /* placeholder */
      who: 'For managers and leaders who want to sharpen how they decide, build and lead.',
      programmes: [
        { deg: 'Exec', name: 'General Management', cohort: 6, round: 1, closes: '2027-02-05', href: '#',
          img: PF_IMG + 'v1/demo-day-speaker.webp', duration: '10 months',
          about: 'Weekend sessions on strategy, finance and leadership for people already leading teams.' },
        { deg: 'Exec', name: 'Applied AI for Leaders', cohort: 2, round: 1, closes: '2026-12-10', href: '#',
          img: PF_IMG + 'v2/entrepreneurship-students.webp', duration: '6 months',
          about: 'What AI can do for your business, and how to lead the teams that put it to work.' }
      ] },
    { name: 'Family Business', accent: '#F7D344', img: PF_IMG + 'v1/founders-fellowship.webp',             /* placeholder */
      who: 'For the next generation taking a family business into its next chapter.',
      programmes: [
        { deg: 'PGP', name: 'Family Business Management', cohort: 4, round: 2, closes: '2027-01-31', href: '#',
          img: PF_IMG + 'v1/founders-fellowship.webp', duration: '12 months',
          about: 'Modernise, grow and govern the family business, alongside peers doing the same.' }
      ] },
    { name: 'Immersions', accent: '#F7D344', img: PF_IMG + 'v1/immersion-slide.webp',                      /* placeholder */
      who: 'Short, intense programmes on campus and abroad.',
      programmes: [
        { deg: 'Immersion', name: 'Summer Immersion Programme', cohort: 7, round: 1, closes: '2027-03-15', href: '#',
          img: PF_IMG + 'v1/immersion-slide.webp', duration: '4 weeks',
          about: 'A month on campus doing the real work: projects, pitches and a demo day.' },
        { deg: 'Immersion', name: 'Global Immersion Programme', cohort: 2, round: 1, closes: '2026-11-30', href: '#',
          img: PF_IMG + 'v1/campus-build.webp', duration: '2 weeks',
          about: 'Company visits and live briefs in another market, with founders who built there.' }
      ] },
    { name: '1:1 Executive Coaching', accent: '#F7D344', img: PF_IMG + 'v1/demo-day-speaker.webp',         /* placeholder */
      who: 'One-to-one coaching with operators who have done the job.',
      programmes: [
        { deg: 'Coaching', name: '1:1 Executive Coaching', cohort: 1, round: 1, closes: '2027-02-28', href: '#',
          img: PF_IMG + 'v1/demo-day-speaker.webp', duration: '3 months',
          about: 'A coach matched to your role, meeting you every fortnight on the decisions in front of you.' }
      ] },
    { name: 'Competitions', accent: '#F7D344', img: PF_IMG + 'v1/creator-challenge.webp',                  /* placeholder: name is a guess */
      who: 'Open challenges where students compete on real briefs.',
      programmes: [
        { deg: 'Challenge', name: 'Creator Challenge', cohort: 1, round: 1, closes: '2027-01-10', href: '#',
          img: PF_IMG + 'v1/creator-challenge.webp', duration: '6 weeks',
          about: 'Make, post and grow: a content challenge judged on real numbers.' }
      ] }
  ];

  (function programmeFinder() {
    const $ = id => document.getElementById(id);
    const sec = $('pf'); if (!sec) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const pad = n => String(n).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const nav = $('pfNav'), line = $('pfLine'), list = $('pfList'), input = $('pfQ'), empty = $('pfEmpty'), float = $('pfFloat');
    let cur = 0, q = '', re = null, entered = false, inView = false, gen = 0, lastKeys = '';

    const byKey = new Map();
    PF_CATS.forEach((c, ci) => c.programmes.forEach((p, j) => { p._k = ci + '.' + j; byKey.set(p._k, { p, ci }); }));
    const catItems = i => PF_CATS[i].programmes.map(p => byKey.get(p._k));
    const imgOf = it => it.p.img || PF_CATS[it.ci].img;

    function status(p) {
      const end = new Date(p.closes + 'T23:59:59'), now = Date.now();
      const days = Math.floor((end - now) / 864e5);
      const cls = end < now ? 'is-closed' : days <= 7 ? 'is-soon' : 'is-open';
      return { cls, days, short: `${end.getDate()} ${MON[end.getMonth()]}`, date: `${end.getDate()} ${MON[end.getMonth()]} ${end.getFullYear()}` };
    }
    const nextDeadline = items => items.map(it => status(it.p)).filter(s => s.cls !== 'is-closed').sort((a, b) => a.days - b.days)[0];

    /* ---------- text that rolls over ---------- */
    function swap(el, html) {
      const span = el.firstElementChild;
      if (span.innerHTML === html && !el._t) return;
      clearTimeout(el._t);
      if (reduce || !entered) { span.innerHTML = html; el._t = 0; el.classList.remove('is-out', 'is-pre'); return; }
      el.classList.remove('is-pre'); el.classList.add('is-out');
      el._t = setTimeout(() => {
        el._t = 0; span.innerHTML = html;
        el.classList.remove('is-out'); el.classList.add('is-pre');
        void el.offsetWidth; el.classList.remove('is-pre');
      }, 290);
    }

    /* ---------- the room's colour wash ---------- */
    const amb = new Map(), fimgs = new Map();
    const urls = [...new Set(PF_CATS.flatMap(c => [c.img, ...c.programmes.map(p => p.img)]).filter(Boolean))];
    urls.forEach((u, i) => {
      const a = document.createElement('i'); a.style.backgroundImage = `url("${u}")`; $('pfAmb').appendChild(a); amb.set(u, a);
      const f = document.createElement('div'); f.className = 'pf__fimg';
      f.innerHTML = `<img src="${u}" alt="" decoding="async" draggable="false"${i ? ' loading="lazy"' : ''}>`;
      $('pfFImgs').appendChild(f); fimgs.set(u, f);
    });
    function wash(url, hot) { amb.forEach((a, u) => { a.classList.toggle('is-on', u === url); a.classList.toggle('is-hot', u === url && hot); }); }

    /* ---------- the photo that follows the cursor ---------- */
    let fx = 0, fy = 0, tx = 0, ty = 0, rot = 0, raf = 0, floatOn = false, lastX = 0, lastY = 0, shownF = null;
    function aim(cx, cy) {
      lastX = cx; lastY = cy;
      const R = sec.getBoundingClientRect(), w = float.offsetWidth, h = float.offsetHeight;
      const x = cx - R.left, y = cy - R.top, side = x > R.width * .6 ? -1 : 1;     // sits beside the cursor, flips sides near the right edge
      tx = x + side * (w / 2 + 40) - w / 2; ty = y - h / 2;
      if (!floatOn) { fx = tx; fy = ty; rot = 0; }
      if (!raf) raf = requestAnimationFrame(loop);
    }
    function loop() {
      const dx = tx - fx, dy = ty - fy;
      fx += dx * .13; fy += dy * .13;
      rot += (Math.max(-9, Math.min(9, dx * .05)) - rot) * .14;               // leans into the movement
      float.style.transform = `translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;
      raf = (Math.abs(dx) + Math.abs(dy) > .4 || Math.abs(rot) > .05) ? requestAnimationFrame(loop) : 0;
    }
    function floatShow(it, dir) {
      const p = it.p, c = PF_CATS[it.ci], st = status(p);
      $('pfFk').textContent = `${p.deg} · ${c.name}`;
      $('pfFa').textContent = p.about || c.who;
      $('pfFm').innerHTML = `<span>${esc(p.duration || '')}</span><span>Cohort ${pad(p.cohort)}</span><span>Round ${p.round}</span>`;
      const next = fimgs.get(imgOf(it));
      if (next !== shownF) {
        const prev = shownF;
        fimgs.forEach(f => { if (f !== prev && f !== next) f.className = 'pf__fimg'; });
        if (prev) { prev.classList.remove('is-top'); prev.classList.add('is-under'); }
        next.className = 'pf__fimg' + (dir < 0 ? ' from-t' : '');
        void next.offsetWidth;
        next.classList.add('is-on', 'is-top');
        shownF = next;
      }
      float.classList.add('is-on'); floatOn = true;
    }
    function floatHide() { float.classList.remove('is-on'); floatOn = false; }
    addEventListener('scroll', () => { if (floatOn) aim(lastX, lastY); }, { passive: true });

    /* ---------- cards ---------- */
    const hl = text => !re ? esc(text) : String(text).split(re).map((s, k) => k % 2 ? `<mark>${esc(s)}</mark>` : esc(s)).join('');
    function cardHTML(it, k, withCat) {
      const { p, ci } = it, c = PF_CATS[ci], st = status(p), href = esc(p.href || '#'), closed = st.cls === 'is-closed';
      const note = closed ? 'Closed' : st.cls === 'is-soon' ? (st.days <= 0 ? 'Closes today' : plural(st.days, 'day', 'days') + ' left') : `Round ${p.round} open`;
      const go = closed
        ? `<span class="pf__go is-closed" aria-hidden="true">Closed</span>`
        : `<a class="pf__go" href="${href}" aria-label="Apply: ${esc(p.deg + ' – ' + p.name)}">Apply<i>${ARROW}</i></a>`;
      return `<a class="pf__cl" href="${href}">
          <span class="pf__ci"><img src="${PF_CARD_IMG || imgOf(it)}" alt="" loading="lazy" decoding="async" draggable="false">
            <span class="pf__chip">${hl(p.deg)}${withCat ? ' · ' + hl(c.name) : ''}</span>
            <span class="pf__st ${st.cls}"><i></i>${note}</span></span>
          <span class="pf__cb">
            <span class="pf__no" aria-hidden="true">${pad(k + 1)}</span>
            <span class="pf__name">${hl(p.name)}</span>
            <span class="pf__ab">${esc(p.about || c.who)}</span>
            <span class="pf__cm"><span>${esc(p.duration || '')}</span><span>Cohort ${pad(p.cohort)}</span><span>Round ${p.round}</span></span>
          </span>
        </a>
        <div class="pf__cf"><span class="pf__cd"><small>${closed ? 'Round ' + p.round : 'Closes'}</small><b>${closed ? 'Closed' : st.date}</b></span>${go}</div>
        <span class="pf__shade" aria-hidden="true"></span>`;
    }

    /* ---------- the swiper: drag, swipe, trackpad, buttons ---------- */
    const vp = $('pfVp'), ctrl = $('pfCtrl');
    const cardsNow = () => [...list.children].filter(c => c.classList.contains('pf__card'));
    const stepW = () => { const c = cardsNow()[0]; return c ? c.offsetWidth + parseFloat(getComputedStyle(list).columnGap || 20) : 300; };
    function sync() {
      const max = vp.scrollWidth - vp.clientWidth, cs = cardsNow(), n = cs.length;
      const idx = Math.min(n - 1, Math.round(vp.scrollLeft / stepW()));
      const p = max > 2 ? vp.scrollLeft / max : 1;
      $('pfProg').style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
      $('pfPgI').textContent = pad(Math.max(1, idx + 1)); $('pfPgN').textContent = pad(n);
      $('pfPrev').disabled = vp.scrollLeft < 4; $('pfNext').disabled = vp.scrollLeft > max - 4;
      ctrl.classList.toggle('is-static', max <= 2);
    }
    vp.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync);
    $('pfPrev').addEventListener('click', () => vp.scrollBy({ left: -stepW(), behavior: reduce ? 'auto' : 'smooth' }));
    $('pfNext').addEventListener('click', () => vp.scrollBy({ left: stepW(), behavior: reduce ? 'auto' : 'smooth' }));
    // mouse drag with a flick: the swiper keeps going a little and settles on a card
    let drag = null, blockClick = false;
    vp.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button || e.target.closest('.pf__go')) return;
      drag = { x: e.clientX, s: vp.scrollLeft, moved: false, v: 0, lx: e.clientX, lt: performance.now() };
    });
    addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; vp.classList.add('is-drag'); clearHot(); }
      if (!drag.moved) return;
      vp.scrollLeft = drag.s - dx;
      const now = performance.now(), dt = Math.max(1, now - drag.lt);
      drag.v = drag.v * .6 + ((e.clientX - drag.lx) / dt) * .4; drag.lx = e.clientX; drag.lt = now;
    });
    addEventListener('pointerup', () => {
      if (!drag) return;
      const d = drag; drag = null;
      if (!d.moved) return;
      blockClick = true; setTimeout(() => { blockClick = false; }, 0);
      const w = stepW(), aim = vp.scrollLeft - d.v * 260;
      vp.scrollTo({ left: Math.round(aim / w) * w, behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(() => vp.classList.remove('is-drag'), 520);
    });
    vp.addEventListener('click', e => { if (blockClick) { e.preventDefault(); e.stopPropagation(); } }, true);
    vp.addEventListener('dragstart', e => e.preventDefault());

    /* ---------- the reveal ----------
       Cards rise into place one after another, each photo settling
       from a slight zoom and the text following; on a tab change the old cards
       slide away to the left first. */
    let listSeen = false, dealT = 0;
    const persp = 'perspective(1500px) ';
    function unfold() {
      // each card rises into place while its photo settles from a slight zoom; one after another
      const cards = cardsNow();
      list.classList.remove('is-wait');
      sync();
      if (!cards.length || reduce) return;
      list.classList.add('is-deal'); vp.classList.add('is-dealing'); vp.scrollLeft = 0;
      const DUR = 1000, STAG = 95, out = 'cubic-bezier(.16,.84,.24,1)';
      let last = 0;
      cards.forEach((c, k) => {
        const delay = Math.min(k, 6) * STAG;
        const a = c.animate([
          { transform: 'translateY(64px) scale(.97)', opacity: 0 },
          { offset: .45, opacity: 1 },
          { transform: 'none', opacity: 1 }
        ], { duration: DUR, delay, easing: out, fill: 'both' });
        const img = c.querySelector('.pf__ci img');
        const b = img && img.animate([{ transform: 'scale(1.3)' }, { transform: 'scale(1.02)' }], { duration: DUR + 300, delay, easing: out, fill: 'both' });
        const txt = [...c.querySelectorAll('.pf__cb > *, .pf__cf')].map((el, j) => el.animate(
          [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
          { duration: 700, delay: delay + 260 + j * 55, easing: out, fill: 'both' }));
        last = Math.max(last, delay + DUR + 300);
        a.onfinish = () => { a.cancel(); };
        if (b) b.onfinish = () => b.cancel();
        txt.forEach(t => { t.onfinish = () => t.cancel(); });
      });
      clearTimeout(dealT);
      dealT = setTimeout(() => { list.classList.remove('is-deal'); vp.classList.remove('is-dealing'); vp.scrollLeft = 0; list.style.minHeight = ''; sync(); }, last);
    }
    function fadeIn() {
      list.classList.remove('is-wait');
      sync();
      if (reduce) return;
      cardsNow().forEach((c, k) => c.animate(
        [{ opacity: 0, transform: 'translateY(18px) scale(.98)' }, { opacity: 1, transform: 'none' }],
        { duration: 600, delay: Math.min(k, 8) * 45, easing: 'cubic-bezier(.16,.84,.24,1)', fill: 'backwards' }));
      list.style.minHeight = '';
    }
    function render(items, withCat, deal) {
      const keys = items.map(it => it.p._k).join() + (withCat ? '+' : '');
      empty.hidden = items.length > 0;
      ctrl.hidden = !items.length;
      $('pfEmptyQ').textContent = `“${q}”`;
      if (keys === lastKeys) {                                      // same programmes: just refresh the highlighting
        cardsNow().forEach((r, k) => { r.innerHTML = cardHTML(byKey.get(r.dataset.k), k, withCat); });
        return;
      }
      lastKeys = keys;
      const my = ++gen; clearHot();
      const fill = () => {
        if (my !== gen) return;
        list.getAnimations({ subtree: true }).forEach(a => a.cancel());
        list.textContent = '';
        items.forEach((it, k) => {
          const li = document.createElement('li');
          li.className = 'pf__card'; li.dataset.k = it.p._k;
          li.style.setProperty('--a', PF_CATS[it.ci].accent);
          li.innerHTML = cardHTML(it, k, withCat);
          list.appendChild(li);
        });
        vp.scrollLeft = 0;
        if (!listSeen) { list.classList.add('is-wait'); sync(); return; }
        deal ? unfold() : fadeIn();
      };
      const old = cardsNow();
      if (reduce || !listSeen || !old.length) { fill(); return; }
      list.style.minHeight = list.offsetHeight + 'px';
      // the old cards slide away to the left and fade, one after another
      const V = vp.getBoundingClientRect();
      const shown = old.filter(r => { const b = r.getBoundingClientRect(); return b.right > V.left && b.left < Math.min(V.right, innerWidth); });
      const OUT = deal ? 360 : 220, STEP = deal ? 45 : 0;
      shown.forEach((r, k) => r.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: deal ? 'translateX(-60px)' : 'translateY(14px)' }],
        { duration: OUT, delay: k * STEP, easing: 'cubic-bezier(.6,0,.8,.3)', fill: 'forwards' }));
      old.filter(r => !shown.includes(r)).forEach(r => r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }));
      setTimeout(fill, OUT + Math.max(0, shown.length - 1) * STEP + 40);
    }
    new IntersectionObserver((es, ob) => es.forEach(e => {
      if (e.isIntersecting && !listSeen) { listSeen = true; ob.disconnect(); setTimeout(unfold, reduce ? 0 : 120); }
    }), { threshold: 0, rootMargin: '0px 0px -30% 0px' }).observe(vp);

    /* ---------- hover / focus: the card turns white and lifts; the room takes its colour ---------- */
    let hot = null;
    function setHot(r) {
      if (r === hot) return;
      if (hot) hot.classList.remove('is-hot');
      const it = byKey.get(r.dataset.k);
      hot = r; r.classList.add('is-hot'); list.classList.add('is-dim');
      sec.style.setProperty('--pacc', PF_CATS[it.ci].accent);
      wash(imgOf(it), true);
    }
    function clearHot() {
      if (hot) hot.classList.remove('is-hot');
      hot = null; list.classList.remove('is-dim'); floatHide();
      const base = baseAccentImg(); sec.style.setProperty('--pacc', base.acc); wash(base.img, false);
    }
    function baseAccentImg() {
      if (q) { const it = results(q)[0]; if (it) return { acc: PF_CATS[it.ci].accent, img: imgOf(it) }; }
      return { acc: PF_CATS[cur].accent, img: PF_CATS[cur].img };
    }
    list.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || list.classList.contains('is-deal') || drag) return;
      const r = e.target.closest('.pf__card'); if (!r) return;
      const b = r.getBoundingClientRect();
      r.style.setProperty('--mx', (e.clientX - b.left) + 'px'); r.style.setProperty('--my', (e.clientY - b.top) + 'px');
      setHot(r);
    });
    list.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') clearHot(); });
    list.addEventListener('focusin', e => { const r = e.target.closest('.pf__card'); if (r) setHot(r); });
    list.addEventListener('focusout', e => { if (!list.contains(e.relatedTarget)) clearHot(); });
    list.addEventListener('keydown', e => {
      const dirs = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (!(e.key in dirs)) return;
      const links = [...list.querySelectorAll('.pf__cl')];
      const i = links.indexOf(document.activeElement.closest('.pf__card')?.querySelector('.pf__cl'));
      const next = dirs[e.key] > 0 ? links[i + 1] : (i > 0 ? links[i - 1] : input);
      if (next) { e.preventDefault(); next.focus({ preventScroll: next === input }); }
    });

    /* ---------- categories ---------- */
    const tabs = PF_CATS.map((c, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pf__tab'; b.id = 'pfT' + i;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'pfPanel');
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false'); b.tabIndex = i === 0 ? 0 : -1;
      b.innerHTML = `${esc(c.name)}<sup>${pad(c.programmes.length)}</sup>`;
      b.addEventListener('click', () => select(i));
      nav.appendChild(b); return b;
    });
    nav.addEventListener('keydown', e => {
      const n = tabs.length, to = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: n - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const i = (to + n) % n; tabs[i].focus(); select(i);
    });
    function moveLine(instant) {
      const t = tabs[cur];
      if (instant) line.classList.add('no-anim');
      line.style.width = t.offsetWidth + 'px';
      line.style.height = t.offsetHeight + 'px';
      line.style.transform = `translate(${t.offsetLeft}px,${t.offsetTop}px)`;
      if (instant) { void line.offsetWidth; line.classList.remove('no-anim'); }
    }
    function summary() {
      if (q) {
        const items = results(q), cats = new Set(items.map(it => it.ci)).size;
        swap($('pfWho'), items.length ? `${plural(items.length, 'programme', 'programmes')} across ${plural(cats, 'category', 'categories')} ${items.length === 1 ? 'matches' : 'match'} “${esc(q)}”.` : `Nothing matches “${esc(q)}”.`);
        swap($('pfCount'), `<b>${pad(items.length)}</b> ${items.length === 1 ? 'Result' : 'Results'}`);
      } else {
        const c = PF_CATS[cur], items = catItems(cur), nx = nextDeadline(items);
        swap($('pfWho'), esc(c.who));
        swap($('pfCount'), `<b>${pad(items.length)}</b> ${items.length === 1 ? 'Programme' : 'Programmes'}${nx ? ` &nbsp;·&nbsp; Next deadline <b>${nx.short}</b>` : ''}`);
      }
    }
    function select(i) {
      const wasSearch = !!q;
      if (i === cur && !wasSearch) return;
      if (wasSearch) { q = ''; re = null; input.value = ''; sec.classList.remove('is-search', 'has-q'); tabs.forEach((t, k) => { t.querySelector('sup').textContent = pad(PF_CATS[k].programmes.length); }); }
      cur = i;
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
      $('pfPanel').setAttribute('aria-labelledby', tabs[i].id);
      moveLine();
      if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: tabs[i].offsetLeft - nav.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
      sec.style.setProperty('--pacc', PF_CATS[i].accent); wash(PF_CATS[i].img, false);
      summary();
      render(catItems(i), false, true);
      $('pfLive').textContent = `${PF_CATS[i].name}: ${plural(PF_CATS[i].programmes.length, 'programme', 'programmes')}`;
    }

    /* ---------- search, across every category ("btech" finds B.Tech, "and" finds &) ---------- */
    const norm = s => ' ' + String(s).toLowerCase().replace(/&/g, ' and ').replace(/[.’'–—-]/g, '').replace(/\s+/g, ' ').trim() + ' ';
    function results(v) {
      const toks = norm(v).trim().split(' ').filter(Boolean), out = [];
      PF_CATS.forEach((c, ci) => c.programmes.forEach(p => {
        const hay = norm(`${p.deg} ${p.name} ${c.name}`);
        if (toks.every(t => hay.includes(t))) out.push(byKey.get(p._k));
      }));
      return out;
    }
    function search(v) {
      if (v === q) return;
      q = v;
      if (!v) {
        re = null; sec.classList.remove('is-search');
        tabs.forEach((t, k) => { t.querySelector('sup').textContent = pad(PF_CATS[k].programmes.length); });
        sec.style.setProperty('--pacc', PF_CATS[cur].accent); wash(PF_CATS[cur].img, false);
        summary(); render(catItems(cur), false);
        return;
      }
      const words = v.split(/\s+/).filter(w => w && w.toLowerCase() !== 'and');
      re = words.length ? new RegExp('(' + words.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi') : null;
      const items = results(v);
      sec.classList.add('is-search');
      tabs.forEach((t, ci) => {
        const n = items.filter(it => it.ci === ci).length;
        t.classList.toggle('has-hits', n > 0); t.querySelector('sup').textContent = pad(n);
      });
      const base = baseAccentImg(); sec.style.setProperty('--pacc', base.acc); wash(base.img, false);
      summary(); render(items, true);
      $('pfLive').textContent = `${plural(items.length, 'programme matches', 'programmes match')} “${v}”`;
    }
    let qT = 0;
    input.addEventListener('input', () => {
      sec.classList.toggle('has-q', !!input.value);
      clearTimeout(qT); qT = setTimeout(() => search(input.value.trim()), 180);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (input.value) { e.preventDefault(); clearSearch(); } else input.blur(); }
      if (e.key === 'Enter' || e.key === 'ArrowDown') {
        e.preventDefault(); clearTimeout(qT); search(input.value.trim());
        setTimeout(() => { const a = list.querySelector('.pf__cl'); a && a.focus(); }, reduce ? 0 : 420);
      }
    });
    function clearSearch() { input.value = ''; sec.classList.remove('has-q'); clearTimeout(qT); search(''); }
    $('pfClear').addEventListener('click', () => { clearSearch(); input.focus(); });
    empty.addEventListener('click', e => {
      const b = e.target.closest('[data-q]'); if (!b) return;
      input.value = b.dataset.q; sec.classList.add('has-q'); search(b.dataset.q); input.focus();
    });
    document.addEventListener('keydown', e => {
      if (e.key !== '/' || !inView || e.metaKey || e.ctrlKey || e.altKey) return;
      const a = document.activeElement;
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) return;
      e.preventDefault(); input.focus();
    });

    /* ---------- arrival ---------- */
    function enter() {
      entered = true; sec.classList.add('is-in');
      // the cards wait until the list itself comes into view
    }
    new IntersectionObserver(es => es.forEach(e => {
      inView = e.isIntersecting;
      if (!entered && e.intersectionRatio >= .15) enter();
    }), { threshold: [0, .15] }).observe(sec);

    $('pfPanel').setAttribute('aria-labelledby', 'pfT0');
    sec.style.setProperty('--pacc', PF_CATS[0].accent); wash(PF_CATS[0].img, false);
    summary(); render(catItems(0), false);
    requestAnimationFrame(() => moveLine(true));
    if (document.fonts) document.fonts.ready.then(() => moveLine(true));
    addEventListener('resize', () => moveLine(true));
  })();

}
