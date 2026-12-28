/* StudentStories: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initStudentStories() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* shared with other sections in the original page */
  const TT_IMG2 = 'https://images.mastersunion.link/uploads/07122026/v2/';

  /* =========================================================================
     SECTION 3 — Student stories.
     CONTENT: stories 01 and 02 come from the live site. 03 and 04 are
     PLACEHOLDER copy and dates: replace title/body/date/href before launch.
     accent: the story's colour (kept dark enough to read on the light page).
     pos (optional): which part of the photo to keep in the 4:3 card, e.g. '50% 22%'.
     WALL: photos for the little tiles in the intro (repeats are fine).
     ========================================================================= */
  const ST_IMG = 'https://images.mastersunion.link/uploads/07122026/v1/';
  const STORIES = [
    { tag: 'Career Outcomes', date: 'Dec 01 · 2026', accent: '#E38330', img: ST_IMG + 'placements-grads.webp', pos: '50% 22%', href: '#',
      title: 'PGP TBM’s Class of 2026 steps into the tech economy',
      body: 'Inside PGP TBM’s 2026 placement cycle: ₹33.24 lakh average CTC and growing demand for strategy, product and founder’s office roles.' },
    { tag: 'Entrepreneurship', date: 'Jun 02 · 2026', accent: '#E38330', img: ST_IMG + 'playsuper-after.webp', href: '#',
      title: 'PlaySuper earns a place on Forbes Asia 30 Under 30',
      body: 'From campus to Forbes Asia’s 2026 list: the founders building autonomous AI for mobile game monetisation.' },
    { tag: 'Student Life', date: 'May 18 · 2026', accent: '#E38330', img: ST_IMG + 'hyrox-campus-story.webp', href: '#',      /* placeholder copy + date */
      title: 'HYROX comes to campus, and the whole batch shows up',
      body: 'Eight runs, eight stations and a lot of noise: how students trained, raced and cheered each other across the line.' },
    { tag: 'Entrepreneurship', date: 'Apr 09 · 2026', accent: '#E38330', img: ST_IMG + 'entrepreneurship-students1.webp', href: '#', /* placeholder copy + date */
      title: 'Student ventures land their first paying customers',
      body: 'A new entrepreneurship cohort is turning class projects into companies, one first customer at a time.' }
  ];
  const ST_WALL = STORIES.map(s => s.img).concat([
    TT_IMG2 + 'ten-things-cover.webp', TT_IMG2 + 'd2c-dropshipping-mela.webp', TT_IMG2 + 'entrepreneurship-students.webp'
  ]);
  const ST_MS = 6500;   // how long each story stays before the next one opens

  (function studentStories() {
    const $ = id => document.getElementById(id);
    const sec = $('st'); if (!sec) return;
    const stage = $('stStage'), card = $('stCard'), text = $('stText'), ring = $('stRing');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = STORIES.length, pad = i => String(i).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const rnd = (a, b) => a + Math.random() * (b - a);
    const RING = 194.8;

    /* ---------- the big card: one photo layer per story ---------- */
    const pics = STORIES.map((s, i) => {
      const d = document.createElement('div'); d.className = 'st__pic';
      d.innerHTML = `<img src="${esc(s.img)}" alt="" decoding="async" draggable="false" style="object-position:${esc(s.pos || '50% 50%')}">`;
      card.insertBefore(d, card.firstChild); return d;
    });
    const imgOf = i => pics[i].firstChild;

    /* ---------- story text ---------- */
    let swapT = 0;
    function render(i) {
      const s = STORIES[i];
      $('stNo').textContent = pad(i + 1); $('stOf').textContent = '/ ' + pad(n);
      $('stTag').textContent = s.tag; $('stDate').textContent = s.date; $('stChip').textContent = s.tag;
      $('stH').innerHTML = s.title.split(' ').map((w, k) => `<span class="wd"><span style="--i:${k}">${esc(w)}</span></span>`).join(' ');
      $('stP').textContent = s.body;
      $('stH').href = $('stCta').href = card.href = s.href;
      card.setAttribute('aria-label', `Read the story: ${s.title}`);
    }
    function swapText(i) {
      clearTimeout(swapT);
      if (reduce) { render(i); return; }
      text.classList.remove('is-shown'); text.classList.add('is-leaving');
      swapT = setTimeout(() => {
        render(i); text.classList.remove('is-leaving');
        void text.offsetWidth; text.classList.add('is-shown');
      }, 420);
    }

    /* ---------- change story: the new photo opens from a small square in the middle ---------- */
    let cur = 0, live = false, elapsed = 0;
    function showPic(i, prev, animate) {
      pics.forEach((p, k) => {
        if (k === i) {
          p.className = 'st__pic is-reset' + (animate ? '' : ' is-on');
          void p.offsetWidth; p.className = 'st__pic is-on';
        } else p.className = k === prev ? 'st__pic is-prev' : 'st__pic';
      });
    }
    function go(i, byUser) {
      if (!live) return;
      i = ((i % n) + n) % n;
      if (i === cur) return;
      const prev = cur; cur = i; elapsed = 0;
      showPic(i, prev, !reduce);
      sec.style.setProperty('--sacc', STORIES[i].accent);
      swapText(i);
      if (byUser) $('stLive').textContent = `${STORIES[i].tag}: ${STORIES[i].title}`;
    }
    function goLive() {
      live = true; sec.classList.add('is-live');
      render(cur); void text.offsetWidth; text.classList.add('is-shown');
    }

    /* ---------- intro: a wall of little tiles rises, gathers in and sinks away, one opens up ---------- */
    function buildWall() {
      const wall = document.createElement('div'); wall.className = 'st__wall'; wall.setAttribute('aria-hidden', 'true');
      const W = stage.clientWidth, H = stage.clientHeight, narrow = W < 700;
      const cols = narrow ? 5 : 9, rows = narrow ? 4 : 3;
      const s = Math.min(W / (cols * 1.45), H / (rows * 1.75), 118), g = s * .42;
      const gw = cols * s + (cols - 1) * g, gh = rows * s + (rows - 1) * g;
      const x0 = (W - gw) / 2, y0 = (H - gh) / 2;
      const cx = (cols - 1) / 2, cy = (rows - 1) / 2;
      const tiles = []; let pick = null, best = 1e9, pool = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (!pool.length) pool = ST_WALL.slice().sort(() => Math.random() - .5);
        const t = document.createElement('i'); t.className = 'st__tile';
        const lift = (c % 2 ? .28 : -.08) * s;                       // columns sit at slightly different heights
        const x = x0 + c * (s + g) + rnd(-.12, .12) * s, y = y0 + r * (s + g) + lift + rnd(-.1, .1) * s;
        const dist = Math.hypot((c - cx) * 1.2, r - cy);
        t.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--s:${s.toFixed(1)}px;` +
          `--rx:${rnd(6, 16).toFixed(1)}deg;--ry:${((c - cx) * -4 + rnd(-4, 4)).toFixed(1)}deg;--rz:${rnd(-4, 4).toFixed(1)}deg;` +
          `--d:${Math.round(dist * 90 + rnd(0, 160))}ms;background-image:url("${pool.pop()}")`;
        t._x = x; t._y = y; t._d = dist;
        wall.appendChild(t); tiles.push(t);
        if (dist < best) { best = dist; pick = t; }
      }
      // the tile in the middle is the first story, standing straight so it can open cleanly
      pick.style.backgroundImage = `url("${STORIES[0].img}")`;
      pick.style.setProperty('--rx', '0deg'); pick.style.setProperty('--ry', '0deg'); pick.style.setProperty('--rz', '0deg');
      const far = Math.max(...tiles.map(t => t._d));
      tiles.forEach(t => {
        if (t === pick) return;
        t.style.setProperty('--tx', ((pick._x - t._x) * .45).toFixed(1) + 'px');
        t.style.setProperty('--ty', ((pick._y - t._y) * .45).toFixed(1) + 'px');
        t.style.setProperty('--b', Math.round((far - t._d) * 70 + rnd(0, 80)) + 'ms');
      });
      stage.appendChild(wall);
      return { wall, tiles, pick };
    }
    function openFrom(tile, done) {
      // start the big card exactly on top of the tile: same centre, same size, square crop, then let it grow
      const tr = tile.getBoundingClientRect(), cr = card.getBoundingClientRect();
      const m = Math.min(cr.width, cr.height), k = tr.width / m;
      const dx = tr.left + tr.width / 2 - (cr.left + cr.width / 2), dy = tr.top + tr.height / 2 - (cr.top + cr.height / 2);
      const ix = (cr.width - m) / 2, iy = (cr.height - m) / 2;
      card.style.transition = 'none';
      card.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k.toFixed(4)})`;
      card.style.clipPath = `inset(${iy.toFixed(1)}px ${ix.toFixed(1)}px round ${(10 / k).toFixed(1)}px)`;
      showPic(0, -1, false);
      card.classList.add('is-shown', 'is-flying');
      void card.offsetWidth;
      tile.style.visibility = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        card.style.transition = '';
        card.style.transform = 'translate3d(0px,0px,0) scale(1)';
        card.style.clipPath = 'inset(0px 0px round 22px)';
        setTimeout(done, 650);                                    // text starts while the card settles
        setTimeout(() => {
          card.classList.remove('is-flying');
          card.style.transform = ''; card.style.clipPath = ''; card.style.transition = '';
        }, 1400);
      }));
    }

    let entered = false, visible = false;
    function enter() {
      if (entered) return;
      entered = true; sec.classList.add('is-in');
      if (reduce) { showPic(0, -1, false); card.classList.add('is-shown'); goLive(); return; }
      const { wall, tiles, pick } = buildWall();
      const ready = imgOf(0).decode ? imgOf(0).decode().catch(() => {}) : Promise.resolve();
      setTimeout(() => {                                          // the wall gathers in and sinks back, the middle tile steps forward
        pick.classList.add('is-pick');
        tiles.forEach(t => { if (t !== pick) t.classList.add('is-out'); });
      }, 2100);
      setTimeout(() => ready.then(() => openFrom(pick, () => {
        goLive();
        setTimeout(() => wall.remove(), 900);
      })), 3350);
    }
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.intersectionRatio >= .45;
      if (e.intersectionRatio >= .4) enter();
    }), { threshold: [0, .4, .45] }).observe(sec);

    /* ---------- controls ---------- */
    let userPaused = reduce, holding = false;
    function setPaused(p) {
      userPaused = p; sec.classList.toggle('is-paused', p);
      $('stPlay').setAttribute('aria-label', p ? 'Play' : 'Pause');
    }
    $('stPlay').addEventListener('click', () => setPaused(!userPaused));
    $('stPrev').addEventListener('click', () => go(cur - 1, true));
    $('stNext').addEventListener('click', () => go(cur + 1, true));
    sec.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { go(cur - 1, true); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(cur + 1, true); e.preventDefault(); }
    });
    $('stFrame').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') holding = true; });
    $('stFrame').addEventListener('pointerleave', () => { holding = false; });

    // swipe the card sideways on touch screens (a swipe never opens the link)
    let sx = null, sy = 0, swiped = false;
    card.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; swiped = false; });
    card.addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) { swiped = true; go(cur + (dx < 0 ? 1 : -1), true); }
    });
    card.addEventListener('click', e => { if (swiped || card.getAttribute('href') === '#') e.preventDefault(); swiped = false; });
    card.addEventListener('dragstart', e => e.preventDefault());

    /* ---------- autoplay with a progress ring ---------- */
    let last = performance.now();
    (function tick(now) {
      const dt = Math.min(now - last, 100); last = now;
      if (live && !userPaused && !holding && visible && !document.hidden) {
        elapsed += dt;
        if (elapsed >= ST_MS) go(cur + 1, false);
      }
      if (live) ring.style.strokeDashoffset = (RING * (1 - Math.min(1, elapsed / ST_MS))).toFixed(1);
      requestAnimationFrame(tick);
    })(last);

    setPaused(userPaused);
    render(0);
  })();

}
