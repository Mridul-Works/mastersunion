/* Masterclasses: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initMasterclasses() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 7 — Masterclasses: the curved reel.
     Each poster sits on the inside of a cylinder: x = R·sinθ, z = R·(1−cosθ),
     turned −θ to face the middle. `pos` (a float, in posters) eases toward
     `target`; dragging writes pos directly and a flick carries on. The
     timeline's active segment is the autoplay clock: when its fill animation
     ends, the reel turns.
     ========================================================================= */
  (function masterclasses() {
    const sec = document.getElementById('mc');
    if (!sec) return;
    const $ = id => document.getElementById(id);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const C = 'https://cdn.unionstack.in/uploads/13102026/v1/';

    const MC = [
      { title: 'Strategic HR Management',            by: 'Avantika Tomar',    img: 'AvantikaTomar',   yt: 'cIwcTjcZV7U', tint: '#E38330' },
      { title: 'Master the Art of Decision Making',  by: 'Rajat Mathur',      img: 'RajatMathur',     yt: 'rwD1iM4K8gU', tint: '#E38330' },
      { title: 'Business Transformation in the Digital Era', by: 'Manoj Kohli', img: 'ManojKohli',   yt: 'uQdW8SJuIVY', tint: '#E38330' },
      { title: 'Family Business Management',         by: 'Rajiv Gupta',       img: 'RajivGupta',      yt: 'ZNbVM5gFiR8', tint: '#E38330' },
      { title: 'Social Entrepreneurship',            by: 'Alok Shrivastav',   img: 'AlokShrivastav',  yt: 'mvlcxnG-E1g', tint: '#E38330' },
      { title: 'Tech in Finance',                    by: 'Monica Jasuja',     img: 'MonicaJasuja',    yt: 'dnHLyNoTkV4', tint: '#E38330' },
      { title: 'The Art of Communication',           by: 'Nidhi Dinesh',      img: 'NidhiDinesh',     yt: 'y-kLTcu8RG0', tint: '#E38330' },
      { title: 'Master the Science of Modern Sales', by: 'Saurabh Sen Gupta', img: 'SaurabhSenGupta', yt: '5fof2r7ptTE', tint: '#E38330' },
      { title: 'Statistics for Business',            by: 'Nandini Seth',      img: 'NandiniSeth',     yt: 'LfPCEMcm9Ac', tint: '#E38330' }
    ];
    const N = MC.length;
    const pad = n => String(n).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const mod = (a, n) => ((a % n) + n) % n;
    const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11L13 8z" fill="currentColor"/></svg>';

    /* ---------- build ---------- */
    const stage = $('mcStage'), ring = $('mcRing');
    const cards = MC.map((m, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'mc__card'; b.tabIndex = -1;
      b.setAttribute('aria-roledescription', 'slide');
      b.setAttribute('aria-label', `${m.title}, with ${m.by}. Masterclass ${i + 1} of ${N}`);
      b.innerHTML = `<span class="mc__inner"><img src="${C + m.img}.webp" alt="" draggable="false" ${i < 3 || i > N - 3 ? '' : 'loading="lazy"'} decoding="async"><span class="mc__play" aria-hidden="true">${PLAY}</span></span>`;
      b.addEventListener('click', () => {
        if (moved) return;
        if (i === active) open(i); else go(nearest(i));
      });
      ring.appendChild(b);
      return b;
    });
    const ticks = MC.map((m, i) => {
      const t = document.createElement('button');
      t.type = 'button'; t.className = 'mc__tick';
      t.setAttribute('aria-label', `${i + 1}: ${m.title}`);
      t.innerHTML = '<span><i></i></span>';
      t.addEventListener('click', () => go(nearest(i)));
      $('mcLine').appendChild(t);
      return t;
    });
    $('mcTotal').textContent = pad(N);

    /* ---------- geometry ---------- */
    let cw = 300, R = 870, step = .38;
    function measure() {
      // the poster takes the height the stage has left, so the whole section fits one screen
      const sh = stage.clientHeight || 480;
      const ch = Math.round(Math.max(200, Math.min(sh / 1.2, innerWidth * (innerWidth < 700 ? .95 : .44), 580)));
      sec.style.setProperty('--ch', ch + 'px');
      cw = cards[0].offsetWidth || ch * 112 / 199;
      R = cw * (innerWidth < 700 ? 2.8 : 3.4);
      step = (cw * 1.1) / R;                         // poster width plus a tenth, as arc length
    }

    /* ---------- motion ---------- */
    let pos = -4.5, target = -4.5, raf = 0, ease = .12, active = -1, intro = true;
    function render() {
      for (let i = 0; i < N; i++) {
        let rel = mod(i - pos, N); if (rel > N / 2) rel -= N;
        const a = Math.abs(rel), th = rel * step, c = cards[i];
        if (a > 3.4) { if (c._vis !== 0) { c.style.opacity = 0; c.style.visibility = 'hidden'; c._vis = 0; } continue; }
        if (c._vis === 0) { c.style.visibility = ''; c._vis = 1; }
        c.style.transform = `translate3d(${(R * Math.sin(th)).toFixed(2)}px,0,${(R * (1 - Math.cos(th))).toFixed(2)}px) rotateY(${(-th).toFixed(4)}rad)`;
        c.style.opacity = Math.max(0, Math.min(1, (3.2 - a) / .8)).toFixed(3);
        c.style.setProperty('--dim', Math.min(1, a / 2.2).toFixed(3));
      }
      const k = mod(Math.round(pos), N);
      if (k !== active && !intro) setActive(k);
    }
    function loop() {
      if (!dragging) pos += (target - pos) * (reduce ? 1 : ease);
      if (intro && Math.abs(target - pos) < .35) { intro = false; ease = .12; }
      render();
      if (dragging || Math.abs(target - pos) > .0006) raf = requestAnimationFrame(loop);
      else { pos = target; render(); raf = 0; }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const nearest = i => { const base = Math.round(target); let d = mod(i - base, N); if (d > N / 2) d -= N; return base + d; };
    function go(t) { target = t; kick(); }

    /* ---------- the active poster ---------- */
    let lastDir = 1;
    function swap(el, text, back) {
      const span = el.firstElementChild;
      if (span.textContent === text) return;
      clearTimeout(el._t);
      if (reduce) { span.textContent = text; return; }
      el.classList.toggle('is-back', back); el.classList.add('is-out');
      el._t = setTimeout(() => {
        span.textContent = text; el.classList.remove('is-out'); el.classList.add('is-pre');
        void el.offsetWidth; el.classList.remove('is-pre');
      }, 260);
    }
    function setActive(k) {
      const back = active >= 0 && mod(k - active, N) > N / 2;
      if (active >= 0) { cards[active].classList.remove('is-on'); cards[active].tabIndex = -1; ticks[active].classList.remove('is-on'); ticks[active].removeAttribute('aria-current'); }
      active = k;
      const m = MC[k];
      cards[k].classList.add('is-on'); cards[k].tabIndex = 0;
      ticks[k].classList.add('is-on'); ticks[k].setAttribute('aria-current', 'true');
      swap($('mcIdx'), pad(k + 1), back);
      swap($('mcT'), m.title, back);
      swap($('mcBy'), 'with ' + m.by, back);
      sec.style.setProperty('--mct', m.tint);
      clearTimeout(setActive._t);
      setActive._t = setTimeout(() => { $('mcLive').textContent = `Masterclass ${k + 1} of ${N}: ${m.title}, with ${m.by}`; }, 500);
    }

    /* ---------- drag, flick, trackpad ---------- */
    let dragging = false, moved = false, sx = 0, sy = 0, sp = 0, lx = 0, lt = 0, v = 0, pid = null;
    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      dragging = true; moved = false; pid = e.pointerId;
      sx = lx = e.clientX; sy = e.clientY; sp = pos; lt = performance.now(); v = 0;
      hold('drag', true); kick();
    });
    addEventListener('pointermove', e => {
      if (!dragging || e.pointerId !== pid) return;
      const dx = e.clientX - sx;
      if (!moved) {
        if (Math.abs(e.clientY - sy) > 10 && Math.abs(e.clientY - sy) > Math.abs(dx)) { release(true); return; }   // a vertical swipe scrolls the page
        if (Math.abs(dx) < 6) return;
        moved = true; stage.classList.add('is-drag');
      }
      const now = performance.now(), dt = Math.max(1, now - lt);
      v = v * .6 + (-(e.clientX - lx) / (cw * 1.1) / dt) * .4;           // posters per ms
      lx = e.clientX; lt = now;
      pos = target = sp - dx / (cw * 1.1);
    });
    function release(cancel) {
      if (!dragging) return;
      dragging = false; stage.classList.remove('is-drag'); hold('drag', false);
      if (cancel || !moved) { target = Math.round(pos); kick(); return; }
      const fling = Math.max(-3, Math.min(3, v * 220));
      target = Math.round(pos + fling); kick();
      setTimeout(() => { moved = false; }, 0);                           // swallow the click that ends a drag
    }
    addEventListener('pointerup', e => { if (e.pointerId === pid) release(false); });
    addEventListener('pointercancel', e => { if (e.pointerId === pid) release(true); });

    let wheelT = 0;
    stage.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;                // vertical wheel keeps scrolling the page
      e.preventDefault();
      pos = target = target + e.deltaX / (cw * 2.2); kick();
      hold('wheel', true);
      clearTimeout(wheelT);
      wheelT = setTimeout(() => { target = Math.round(target); kick(); hold('wheel', false); }, 140);
    }, { passive: false });

    stage.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(target) + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(target) - 1); }
      else if ((e.key === 'Enter' || e.key === ' ') && e.target === stage) { e.preventDefault(); open(active); }
    });
    $('mcPrev').addEventListener('click', () => go(Math.round(target) - 1));
    $('mcNext').addEventListener('click', () => go(Math.round(target) + 1));
    $('mcWatch').addEventListener('click', () => open(active));

    /* ---------- autoplay: the active segment is the clock ---------- */
    const holds = new Set();
    function hold(why, on) { on ? holds.add(why) : holds.delete(why); sec.classList.toggle('is-hold', holds.size > 0); }
    let stopped = reduce;
    function setStopped(s) {
      stopped = s; sec.classList.toggle('is-stop', s);
      $('mcPP').setAttribute('aria-label', s ? 'Play the reel' : 'Pause the reel');
    }
    setStopped(stopped);
    $('mcPP').addEventListener('click', () => setStopped(!stopped));
    $('mcLine').addEventListener('animationend', e => {
      if (stopped || holds.size || e.animationName !== 'mc-fill') return;
      go(Math.round(target) + 1);
    });
    stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold('hover', true); });
    stage.addEventListener('pointerleave', () => hold('hover', false));
    sec.addEventListener('focusin', () => hold('focus', true));
    sec.addEventListener('focusout', e => { if (!sec.contains(e.relatedTarget)) hold('focus', false); });
    hold('view', true);
    new IntersectionObserver(es => es.forEach(e => {
      hold('view', !e.isIntersecting);
      if (e.isIntersecting && !sec.classList.contains('is-in')) {
        sec.classList.add('is-in');
        ease = reduce ? 1 : .045; target = 0; kick();                       // the reel sweeps in
      }
    }), { threshold: .3 }).observe(stage);

    /* ---------- video ---------- */
    const modal = $('mcModal');
    let opener = null;
    function open(i) {
      const m = MC[i];
      if (!m || typeof modal.showModal !== 'function') { if (m) window.open('https://www.youtube.com/watch?v=' + m.yt, '_blank', 'noopener'); return; }
      opener = document.activeElement;
      $('mcFrame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${m.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(m.title)}, with ${esc(m.by)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      $('mcMt').textContent = m.title;
      $('mcMb').textContent = 'Masterclass · ' + m.by;
      hold('video', true);
      modal.showModal();
    }
    modal.addEventListener('close', () => {
      $('mcFrame').innerHTML = ''; hold('video', false);
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    });
    const shut = () => { $('mcFrame').innerHTML = ''; modal.close(); };
    $('mcClose').addEventListener('click', shut);
    modal.addEventListener('click', e => { if (e.target === modal) shut(); });

    /* ---------- go ---------- */
    measure();
    addEventListener('resize', () => { measure(); render(); });
    // re-fit when the stage's height changes (fonts loading, two-line heading, browser bars)
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); render(); }).observe(stage);
    if (document.fonts) document.fonts.ready.then(() => { measure(); render(); });
    setActive(0);
    render();
  })();

}
