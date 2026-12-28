/* CareerStory: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initCareerStory() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 8b — Career story.
     ALUMNI come from views/partials/components/hearFromAlumni.hbs (mu-new-theme).
     CS_RECRUITERS are the names on the current recruiter wall; add a logo URL
     to any of them to show the logo instead of the typeset name.
     ========================================================================= */
  (function careerStory() {
    const sec = document.getElementById('cs');
    if (!sec) return;
    const F = 'https://files.mastersunion.link/resources/img/';
    const ALUMNI = [
      { name: 'Daniel Nath',      role: 'Strategy Lead',       org: 'Google',         cohort: "Cohort '21", img: F + 'hs1.webp', yt: 'K1goR1Gu2bI' },
      { name: 'Jeneesha Singh',   role: 'Consultant',          org: 'Bain & Company', cohort: "Cohort '21", img: F + 'hs3.webp', yt: '_Ejeyy1UWDc' },
      { name: 'Deepankar Mathur', role: "Founder's Office",    org: 'Zerodha',        cohort: "Cohort '22", img: F + 'hs4.webp', yt: 'yDne-VC--Ws' },
      { name: 'Vibhor Agarwal',   role: "Founder's Office",    org: 'Hike',           cohort: "Cohort '23", img: F + 'hs6.webp', yt: 'UJMO8fYIQTE' },
      { name: 'Mehul Soni',       role: 'Quantitative Trader', org: 'Avirom Capital', cohort: "Cohort '24", img: 'https://files.mastersunion.link/media/img/Avirom.webp', yt: 'lAxRrbfgx9g' },
      { name: 'Anurag Bansal',    role: "Founder's Office",    org: 'Zerodha',        cohort: "Cohort '23", img: F + 'hs5.webp', yt: 'tXjPUfEqQr4' }
    ];
    // Two rolling rows. Add a logo URL as a third item to show the logo instead of the typeset name.
    const CS_RECRUITERS = [
      [['McKinsey & Company'], ['Bain & Company'], ['BCG'], ['Accenture'], ['Google'], ['Meta'], ['Microsoft'], ['YouTube'],
       ['Zerodha'], ['Hike'], ['Flipkart'], ['Zomato'], ['Zepto'], ['Unacademy']],
      [['Avirom Capital'], ['ICICI Bank'], ['HSBC'], ['Citi'], ['American Express'], ['WebEngage'], ['Zycus'],
       ['Kapture'], ['Twyn'], ['Good Capital'], ['Waterbridge Ventures'], ['Antler'], ['Stride Ventures']]
    ].map(row => row.map(([name, , logo]) => ({ name, logo })));
    const CS_PODCAST = {
      img: '',      // PLACEHOLDER: cut-out photo of the two speakers (transparent WebP/PNG)
      youtube: ''   // PLACEHOLDER: YouTube video id of the podcast
    };

    const $ = id => document.getElementById(id);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const key = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const pad = n => String(n).padStart(2, '0');

    /* ---------- the founder's line, word by word ---------- */
    (function splitQuote() {
      let i = 0;
      const wrap = node => {
        [...node.childNodes].forEach(n => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(part => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.append(part); return; }
              const w = document.createElement('span'); w.className = 'cs-w'; w.style.setProperty('--i', i++); w.textContent = part; frag.append(w);
            });
            n.replaceWith(frag);
          } else wrap(n);
        });
      };
      wrap($('csQuoteText'));
    })();

    /* ---------- alumni and the recruiter rows ---------- */
    const grid = $('csAlumni'), wall = $('csWall');
    grid.innerHTML = ALUMNI.map((a, i) => `
      <figure class="cs-alum" data-org="${key(a.org)}" data-cs-in style="--d:${i * 80}">
        <button class="cs-alum__ph" type="button" data-i="${i}" aria-label="Watch ${esc(a.name)}'s story">
          <img src="${a.img}" alt="" loading="lazy" decoding="async">
          <span class="cs-alum__n" aria-hidden="true">${pad(i + 1)}</span>
          <span class="cs-alum__play" aria-hidden="true"><i><svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3v18l15-9z"/></svg></i>Their story</span>
        </button>
        <figcaption><b>${esc(a.name)}</b><span class="cs-alum__line" aria-hidden="true"></span><span>${esc(a.role)}</span><span>${esc(a.org)} · ${esc(a.cohort)}</span></figcaption>
      </figure>`).join('');

    const byOrg = {};
    ALUMNI.forEach(a => (byOrg[key(a.org)] = byOrg[key(a.org)] || []).push(a));
    const tile = (r, copy) => {
      const al = byOrg[key(r.name)];
      const label = esc(r.name) + (al ? ', where ' + al.map(a => esc(a.name)).join(' and ') + (al.length > 1 ? ' work' : ' works') : '');
      return `<div class="cs-tile" data-org="${key(r.name)}" ${copy ? 'aria-hidden="true"' : `role="listitem" aria-label="${label}" ${al ? 'tabindex="0"' : ''}`}>
        <span class="cs-tile__mark">${r.logo ? `<img src="${r.logo}" alt="" loading="lazy" decoding="async">` : esc(r.name)}</span>
        ${al ? `<span class="cs-tile__faces" aria-hidden="true">${al.map(a => `<img src="${a.img}" alt="" loading="lazy" decoding="async">`).join('')}</span>` : ''}
      </div>`;
    };
    // each row is printed twice so it can roll forever; the second copy is hidden from screen readers
    wall.innerHTML = CS_RECRUITERS.map((row, i) =>
      `<div class="cs-row${i % 2 ? ' cs-row--rev' : ''}">${row.map(r => tile(r, false)).join('')}${row.map(r => tile(r, true)).join('')}</div>`).join('');

    // point at a graduate and their firm lights up in the rows (which stop rolling), and the other way round
    function light(org) {
      const pair = !!org && !!wall.querySelector(`[data-org="${org}"]`);
      grid.classList.toggle('has-focus', pair);
      wall.classList.toggle('has-focus', pair);
      wall.classList.toggle('is-paused', pair);
      sec.querySelectorAll('.cs-alum,.cs-tile').forEach(el => el.classList.toggle('is-lit', pair && el.dataset.org === org));
    }
    const bindLight = (el, org) => {
      el.addEventListener('pointerenter', () => light(org));
      el.addEventListener('focus', () => light(org));
      el.addEventListener('pointerleave', () => light(null));
      el.addEventListener('blur', () => light(null));
    };
    grid.querySelectorAll('.cs-alum').forEach(f => bindLight(f, f.dataset.org));
    grid.querySelectorAll('.cs-alum__ph').forEach(b => bindLight(b, b.closest('.cs-alum').dataset.org));
    wall.querySelectorAll('.cs-tile').forEach(t => { if (byOrg[t.dataset.org]) bindLight(t, t.dataset.org); });

    /* ---------- films: the podcast, and each graduate's story, open from where you clicked ---------- */
    const media = $('csMedia'), play = $('csPlay'), playBtn = $('csPlayBtn');
    if (CS_PODCAST.img) {
      const im = new Image(); im.src = CS_PODCAST.img; im.alt = ''; im.id = 'csImg';
      $('csPh').replaceWith(im);
    }
    if (!reduce && matchMedia('(pointer:fine)').matches) {
      play.addEventListener('pointermove', e => {
        const r = playBtn.getBoundingClientRect();
        playBtn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .25}px) scale(1.06)`;
      });
      play.addEventListener('pointerleave', () => { playBtn.style.transform = ''; });
    }
    let stage = null, ghostImg = null, lastFocus = null;
    function openFilm(frame, yt, title, still, radius) {
      if (stage) return;
      lastFocus = document.activeElement;
      const r = frame.getBoundingClientRect(), W = innerWidth, H = innerHeight;
      stage = document.createElement('div');
      stage.className = 'cs-stage';
      stage.setAttribute('role', 'dialog'); stage.setAttribute('aria-modal', 'true'); stage.setAttribute('aria-label', title);
      stage.style.cssText = `--t:${Math.max(0, r.top)}px;--r:${W - r.right}px;--b:${Math.max(0, H - r.bottom)}px;--l:${r.left}px;--rad:${radius}px`;
      stage.innerHTML = (yt
          ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
          : `<div class="cs-stage__msg">Set CS_PODCAST.youtube to play the film here</div>`)
        + `<button class="cs-stage__x" type="button" aria-label="Close video"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>`;
      document.body.append(stage);
      if (still) { // the picture holds for a beat while the frame grows round it
        const s = still.getBoundingClientRect();
        ghostImg = still.cloneNode(); ghostImg.removeAttribute('id'); ghostImg.className = 'cs-stage__ghost';
        ghostImg.style.cssText = `left:${s.left}px;top:${s.top}px;width:${s.width}px;height:${s.height}px;object-fit:${getComputedStyle(still).objectFit};object-position:${getComputedStyle(still).objectPosition};border-radius:${radius}px`;
        stage.after(ghostImg);
      }
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => stage && stage.classList.add('is-open')));
      stage.querySelector('.cs-stage__x').addEventListener('click', closeFilm);
      setTimeout(() => stage && stage.querySelector('.cs-stage__x').focus(), 60);
    }
    function closeFilm() {
      if (!stage) return;
      const s = stage, g = ghostImg;
      stage = null; ghostImg = null;
      s.querySelector('iframe')?.remove();
      s.classList.remove('is-open');
      setTimeout(() => { s.remove(); g && g.remove(); document.documentElement.style.overflow = ''; }, reduce ? 0 : 850);
      lastFocus && lastFocus.focus({ preventScroll: true });
    }
    const openPodcast = () => openFilm(media, CS_PODCAST.youtube, "How Masters' Union prepares students for top 1% placements", $('csImg'), 28);
    play.addEventListener('click', openPodcast);
    media.addEventListener('click', openPodcast);
    grid.addEventListener('click', e => {
      const b = e.target.closest('.cs-alum__ph'); if (!b) return;
      const a = ALUMNI[+b.dataset.i];
      openFilm(b, a.yt, `${a.name}, ${a.role} at ${a.org}`, b.querySelector('img'), 14);
    });
    addEventListener('keydown', e => {
      if (!stage) return;
      if (e.key === 'Escape') closeFilm();
      if (e.key === 'Tab') { e.preventDefault(); stage.querySelector('.cs-stage__x').focus(); }
    });

    /* ---------- reveals and count-up ---------- */
    function countUp(el) {
      const to = parseFloat(el.dataset.csCount), dec = +(el.dataset.dec || 0);
      if (reduce) { el.textContent = to.toFixed(dec); return; }
      const t0 = performance.now(), dur = 1500;
      const tick = t => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    let rt;
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      en.target.querySelectorAll('[data-cs-count]').forEach(countUp);
      io.unobserve(en.target);
      clearTimeout(rt); rt = setTimeout(buildThread, 1000); // reveals shift things a few px: re-measure once settled
    }), { threshold: .25, rootMargin: '0px 0px -8% 0px' });
    sec.querySelectorAll('[data-cs-in],#csCohort,#csAxis,#csPc,#csQuote,.cs-lw__count').forEach(el => io.observe(el));

    /* ---------- the thread ----------
       One line from the first chapter to the last. It stays in the left gutter and reaches out:
       along the salary axis, round the film like a viewfinder, into the founder's signature,
       across a bus that drops into each graduate's photo (which turns to colour when it lands),
       and finally onto the rail the recruiters roll along. A bright spark rides the tip, and
       every stop it reaches blooms. */
    const svg = $('csThread'), ghost = $('csGhost'), live = $('csLive'), spark = $('csSpark'), head = $('csHead'), nodesG = $('csNodes');
    const card = sec.querySelector('.cs-pc__card');
    const SVGNS = 'http://www.w3.org/2000/svg';
    let samples = [], total = 0, stops = [];
    const A = i => sec.querySelector(`[data-cs-thread="${i}"]`);
    function at(el, x, y) {
      const s = sec.getBoundingClientRect(), r = el.getBoundingClientRect();
      return [{ left: r.left, center: r.left + r.width / 2, right: r.right }[x] - s.left,
              { top: r.top, mid: r.top + r.height / 2, bottom: r.bottom }[y] - s.top];
    }
    function buildThread() {
      if (innerWidth <= 900) { total = 0; return; }
      const s0 = sec.getBoundingClientRect(), rel = r => ({ t: r.top - s0.top, b: r.bottom - s0.top, l: r.left - s0.left, r: r.right - s0.left });
      const g = Math.max(16, at(A(0), 'left', 'mid')[0] - 34), k = 28;
      const p0 = at(A(0), 'left', 'mid'), pc = at(A(1), 'left', 'mid');
      const ax = at(A(2), 'left', 'top'), axEnd = at(A(2), 'right', 'top'), axY = ax[1] + 96;
      const q = at(A(3), 'right', 'mid');
      const m = at(A(4), 'left', 'mid'), w = at(A(5), 'left', 'mid');
      const c = rel(card.getBoundingClientRect()), o = 12, r = 28 + o;
      const fT = c.t - o, fB = c.b + o, fR = c.r + o;
      const xR = axEnd[0] + 34;
      const why = rel(sec.querySelector('.cs-why').getBoundingClientRect()).b;
      const yBack = Math.max(why + 40, (why + pc[1]) / 2);
      const photos = [...grid.querySelectorAll('.cs-alum__ph')].map(b => rel(b.getBoundingClientRect()));
      const busY = photos[0].t - 34;
      const rows = wall.getBoundingClientRect(), firstRow = rel(wall.querySelector('.cs-row').getBoundingClientRect());
      const railY = firstRow.b + 15, railEnd = rel(rows).r - 6;

      // pieces of the path; a stop marks a place that blooms when the line reaches it
      const parts = [], stopAt = [];
      const add = (...p) => parts.push(...p);
      const stop = (x, y, onReach) => stopAt.push({ i: parts.length, x, y, onReach });
      add(`M${g},${p0[1] - 140}`, `L${g},${p0[1]}`, `L${p0[0] - 10},${p0[1]}`); stop(p0[0] - 10, p0[1]);
      add(`M${g},${p0[1]}`, `L${g},${axY - k}`, `Q${g},${axY} ${g + k},${axY}`, `L${xR - k},${axY}`); stop(axEnd[0], axY);
      add(`Q${xR},${axY} ${xR},${axY + k}`, `L${xR},${yBack - k}`, `Q${xR},${yBack} ${xR - k},${yBack}`,
          `L${g + k},${yBack}`, `Q${g},${yBack} ${g},${yBack + k}`, `L${g},${pc[1]}`, `L${pc[0] - 10},${pc[1]}`); stop(pc[0] - 10, pc[1]);
      add(`M${g},${pc[1]}`, `L${g},${fT - k}`, `Q${g},${fT} ${g + k},${fT}`, `L${fR - r},${fT}`,
          `A${r},${r} 0 0 1 ${fR},${fT + r}`, `L${fR},${fB - r}`, `A${r},${r} 0 0 1 ${fR - r},${fB}`, `L${g + k},${fB}`);
      stop(g + k, fB, on => card.classList.toggle('is-framed', on));
      add(`Q${g},${fB} ${g},${fB + k}`, `L${g},${q[1]}`, `L${q[0]},${q[1]}`); stop(q[0], q[1]);
      add(`M${g},${q[1]}`, `L${g},${m[1]}`, `L${m[0] - 10},${m[1]}`); stop(m[0] - 10, m[1]);
      // the bus: along the top of the alumni, dropping into each photo in turn
      add(`M${g},${m[1]}`, `L${g},${busY - k}`, `Q${g},${busY} ${g + k},${busY}`);
      const alums = [...grid.querySelectorAll('.cs-alum')];
      photos.forEach((ph, i) => {
        const cx = (ph.l + ph.r) / 2;
        add(`L${cx},${busY}`, `L${cx},${ph.t}`); stop(cx, ph.t, on => alums[i].classList.toggle('is-reached', on));
        add(`M${cx},${busY}`);
      });
      // back to the gutter, down to chapter 04, and out along the recruiters' rail
      add(`M${g},${busY - k}`, `L${g},${w[1]}`, `L${w[0] - 10},${w[1]}`); stop(w[0] - 10, w[1]);
      add(`M${g},${w[1]}`, `L${g},${railY - k}`, `Q${g},${railY} ${g + k},${railY}`, `L${railEnd},${railY}`); stop(railEnd, railY);

      svg.setAttribute('viewBox', `0 0 ${sec.clientWidth} ${sec.offsetHeight}`);
      $('csThreadGrad').setAttribute('y2', sec.offsetHeight);
      // how far along the line each stop is
      stops = stopAt.map(st => { ghost.setAttribute('d', parts.slice(0, st.i).join(' ')); return { ...st, len: ghost.getTotalLength() - 2, on: false }; });
      const d = parts.join(' ');
      ghost.setAttribute('d', d); live.setAttribute('d', d); spark.setAttribute('d', d);
      total = live.getTotalLength();
      live.style.strokeDasharray = total;
      nodesG.replaceChildren(...stops.flatMap(st => {
        const n = document.createElementNS(SVGNS, 'circle'); n.setAttribute('class', 'cs-node'); n.setAttribute('cx', st.x); n.setAttribute('cy', st.y); n.setAttribute('r', 3.5);
        const b = document.createElementNS(SVGNS, 'circle'); b.setAttribute('class', 'cs-bloom'); b.setAttribute('cx', st.x); b.setAttribute('cy', st.y); b.setAttribute('r', 3.5);
        st.node = n; st.bloom = b; return [b, n];
      }));
      // Each bit of line is drawn when the reading line reaches it, but no sooner than a quarter of
      // the distance travelled since the last bit, so level runs draw out as you scroll.
      samples = [];
      let prev = null, when = -Infinity;
      for (let l = 0; l <= total; l += 8) {
        const p = live.getPointAtLength(l);
        when = Math.max(prev ? when + Math.hypot(p.x - prev.x, p.y - prev.y) * .25 : p.y, p.y);
        samples.push([l, when]);
        prev = p;
      }
      drawThread();
    }
    const SPARK = 90;
    function drawThread() {
      if (!total) return;
      const line = innerHeight * .62 - sec.getBoundingClientRect().top; // reading line, in section coordinates
      let len = 0;
      for (const [l, when] of samples) { if (when > line) break; len = l; }
      if (reduce) len = total;
      live.style.strokeDashoffset = total - len;
      spark.style.strokeDasharray = `${Math.min(SPARK, len)} ${total + SPARK}`;
      spark.style.strokeDashoffset = -(len - Math.min(SPARK, len));
      spark.style.opacity = len > 4 && len < total - 4 && !reduce ? 1 : 0;
      const pt = live.getPointAtLength(len);
      head.setAttribute('cx', pt.x); head.setAttribute('cy', pt.y);
      head.style.opacity = len > 4 && len < total - 4 ? 1 : 0;
      stops.forEach(st => {
        const on = len >= st.len;
        if (on === st.on) return;
        st.on = on;
        st.node.classList.toggle('on', on);
        if (on && !reduce) { st.bloom.classList.remove('on'); void st.bloom.getBBox(); st.bloom.classList.add('on'); }
        st.onReach && st.onReach(on);
      });
    }
    let raf = 0;
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; drawThread(); }); }, { passive: true });
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildThread, 150); });
    addEventListener('load', buildThread);
    if (document.fonts) document.fonts.ready.then(buildThread);
    buildThread();
  })();

}
