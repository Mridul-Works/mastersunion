/* FoundersClimb: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initFoundersClimb() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 9 — Founders in the making: the climb.
     CONTENT:
       FJ_STAGES    the steps, lowest first: name, note (one line), h (step
                    height in %), tiles (how many photos make the step).
       FJ_VENTURES  name, stage (a FJ_STAGES name), sector, what, raised,
                    rounds, img, href.
       FJ_FILL      campus photos that fill a step around its ventures.
     MemoTag, PlaySuper, Bullspree and Eight.Network have their own photos.
     PLACEHOLDER: the stage order and notes, "Name TBC", the images of
     Lexi's, Name TBC and hiveschool, and the FJ_FILL photos.
     ========================================================================= */
  const FJ_V = 'https://images.mastersunion.link/uploads/09122026/v1/';
  const FJ_P = 'https://images.mastersunion.link/uploads/07122026/';
  const FJ_STAGES = [
    { name: 'Student-founded', note: 'Started on campus, in a lab or over a weekend sprint.', h: 34, tiles: 1 },
    { name: 'Pre-seed', note: 'The first cheques, from angels and the campus fund.', h: 46, tiles: 2 },
    { name: 'Early stage', note: 'A product in the market and the first customers paying.', h: 58, tiles: 2 },
    { name: 'Seed', note: 'The first institutional round.', h: 71, tiles: 2 },
    { name: 'Grant + revenue', note: 'Funded by grants and its own sales.', h: 85, tiles: 3 },
    { name: 'Venture-backed', note: 'Backed by venture capital and building to scale.', h: 100, tiles: 3 }
  ];
  const FJ_VENTURES = [
    { name: "Lexi's", stage: 'Student-founded', sector: 'Food', what: 'A student brand from the Food Lab', raised: '', rounds: '', img: FJ_P + 'v1/food-lab-packaging.webp', href: '#' },
    { name: 'Name TBC', stage: 'Pre-seed', sector: 'Consumer', what: 'Add the venture and one line', raised: '', rounds: '', img: FJ_P + 'v2/entrepreneurship-students.webp', href: '#' },   /* placeholder */
    { name: 'MemoTag', stage: 'Early stage', sector: 'Health', what: 'Dementia care wearables', raised: '~₹2.5 Cr', rounds: '', img: FJ_V + 'memotag.webp', href: '#' },
    { name: 'PlaySuper', stage: 'Seed', sector: 'Gaming', what: 'Gaming commerce', raised: '$1.69M', rounds: '4 rounds', img: FJ_V + 'playsuper.webp', href: '#' },
    { name: 'Bullspree', stage: 'Seed', sector: 'Gaming', what: 'Sports gaming', raised: '$1.5M', rounds: '2 rounds', img: FJ_V + 'bullspree.webp', href: '#' },
    { name: 'hiveschool', stage: 'Grant + revenue', sector: 'Edtech', what: 'Education', raised: '', rounds: '', img: FJ_P + 'v1/careers-graduation.webp', href: '#' },
    { name: 'Eight.Network', stage: 'Venture-backed', sector: 'Audio', what: 'Audio streaming', raised: '$3.1M', rounds: '', img: FJ_V + 'eight-widget-reframed-Cwe3daOp.webp', href: '#' }
  ];
  const FJ_FILL = [
    FJ_P + 'v1/demo-day-speaker.webp', FJ_P + 'v1/faculty-speaker.webp', FJ_P + 'v2/d2c-dropshipping-mela.webp',
    FJ_P + 'v2/entrepreneurship-students.webp', FJ_P + 'v1/careers-graduation.webp', FJ_P + 'v1/food-lab-packaging.webp'
  ];

  (function foundersClimb() {
    const $ = id => document.getElementById(id);
    const sec = $('fj'); if (!sec) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const stairs = $('fjStairs'), pin = $('fjPin');
    const N = FJ_STAGES.length, pad = n => String(n).padStart(2, '0');
    const POS = ['50% 30%', '30% 50%', '70% 40%', '50% 70%', '20% 30%', '80% 60%'];

    /* ---------- build the stairs ---------- */
    let fillAt = 0;
    const steps = FJ_STAGES.map((st, c) => {
      const vs = FJ_VENTURES.map((v, i) => ({ v, i })).filter(o => o.v.stage === st.name);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fj__step'; b.id = 'fjStep' + c;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'fjPanel'); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1;
      b.setAttribute('aria-label', `${st.name}, ${vs.length} ${vs.length === 1 ? 'venture' : 'ventures'}`);
      b.style.setProperty('--h', st.h + '%'); b.style.setProperty('--c', c);
      // the ventures sit at the top of their step; campus photos fill the rest
      const tiles = vs.map(o => ({ src: o.v.img, vi: o.i, f: 1.5 }));
      while (tiles.length < Math.max(st.tiles, vs.length)) tiles.push({ src: FJ_FILL[fillAt++ % FJ_FILL.length], f: tiles.length % 2 ? 1 : .8 });
      b.innerHTML = `<span class="fj__lab"><i>${pad(c + 1)}</i><b>${esc(st.name)}</b></span>` + tiles.map((t, k) =>
        `<span class="fj__tile"${t.vi != null ? ` data-v="${t.vi}"` : ''} style="--f:${t.f};--k:${tiles.length - 1 - k};--op:${POS[(c + k) % POS.length]}"><img src="${t.src}" alt="" loading="lazy" decoding="async" draggable="false">${t.vi != null ? `<span class="fj__tn">${esc(FJ_VENTURES[t.vi].name)}</span>` : ''}</span>`).join('');
      b.querySelectorAll('img').forEach(im => im.addEventListener('error', () => { im.style.visibility = 'hidden'; }));
      stairs.appendChild(b); return b;
    });

    /* ---------- the climbing line ---------- */
    let geo = null;
    function measure() {
      const R = stairs.getBoundingClientRect(), off = 12;
      const g = steps.map(s => { const r = s.getBoundingClientRect(); return { l: r.left - R.left, r: r.right - R.left, t: r.top - R.top - off }; });
      if (!g[0] || g[0].r - g[0].l < 1) return;
      // the outline of the stairs: along each top, then up the riser between steps
      const P = [[g[0].l, g[0].t]];
      for (let i = 0; i < N - 1; i++) { const m = (g[i].r + g[i + 1].l) / 2; P.push([m, g[i].t], [m, g[i + 1].t]); }
      P.push([g[N - 1].r, g[N - 1].t]);
      const cum = [0]; for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
      const d = 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
      $('fjBase').setAttribute('d', d); $('fjLit').setAttribute('d', d);
      const total = cum[cum.length - 1];
      $('fjLit').style.strokeDasharray = total + ' ' + total;
      geo = { total, at: g.map((s, i) => { const x = (s.l + s.r) / 2; return { x, y: s.t, len: cum[2 * i] + (x - P[2 * i][0]) }; }) };
      place(true);
    }
    function place(now) {
      if (!geo) return;
      const a = geo.at[cur], lit = $('fjLit'), dot = $('fjDot'), glow = $('fjGlow');
      if (now) [lit, dot, glow].forEach(el => { el.style.transition = 'none'; });
      lit.style.strokeDashoffset = geo.total - a.len;
      dot.style.transform = `translate(${a.x}px,${a.y}px)`;
      glow.style.transform = `translate(${a.x}px,${a.y + 120}px)`;
      if (now) { lit.getBoundingClientRect(); [lit, dot, glow].forEach(el => { el.style.transition = ''; }); }
    }

    /* ---------- the panel ---------- */
    function fillPanel(c) {
      const st = FJ_STAGES[c], vs = FJ_VENTURES.map((v, i) => ({ v, i })).filter(o => o.v.stage === st.name);
      $('fjNo').textContent = pad(c + 1); $('fjOf').textContent = '/ ' + pad(N);
      $('fjName').textContent = st.name; $('fjNote').textContent = st.note;
      $('fjList').innerHTML = vs.map(({ v, i }) => `<li><a class="fj__v" href="${esc(v.href || '#')}" data-v="${i}">
        <img src="${v.img}" alt="" loading="lazy" decoding="async">
        <span class="fj__vt"><b>${esc(v.name)}</b><small>${esc(v.sector)} · ${esc(v.what)}</small></span>
        <span class="fj__vr"><b>${v.raised ? esc(v.raised) : '—'}</b><small>${v.rounds ? esc(v.rounds) : (v.raised ? 'Raised' : 'Bootstrapped')}</small></span></a></li>`).join('');
    }
    // a venture row and its tile point at each other
    function pick(i) { stairs.querySelectorAll('.fj__tile[data-v]').forEach(t => t.classList.toggle('is-pick', t.dataset.v === String(i))); }
    $('fjList').addEventListener('pointerover', e => { const a = e.target.closest('.fj__v'); pick(a ? a.dataset.v : null); });
    $('fjList').addEventListener('pointerleave', () => pick(null));
    $('fjList').addEventListener('focusin', e => { const a = e.target.closest('.fj__v'); pick(a ? a.dataset.v : null); });
    $('fjList').addEventListener('focusout', () => pick(null));

    let cur = -1, anim = null, swapT = 0;
    function go(c, opts = {}) {
      c = Math.max(0, Math.min(N - 1, c));
      if (c === cur) return;
      const dir = c > cur ? 1 : -1, first = cur < 0;
      cur = c;
      steps.forEach((s, k) => { const on = k === c; s.classList.toggle('is-on', on); s.setAttribute('aria-selected', on); s.tabIndex = on ? 0 : -1; });
      $('fjPanel').setAttribute('aria-labelledby', 'fjStep' + c);
      $('fjPrev').disabled = c === 0; $('fjNext').disabled = c === N - 1;
      place(false);
      if (opts.focus) steps[c].focus();
      if (opts.user) $('fjLive').textContent = steps[c].getAttribute('aria-label');
      if (first || reduce) { fillPanel(c); return; }
      // the panel steps with you: out one way, in from the other
      clearTimeout(swapT);
      if (anim) anim.cancel();
      anim = pin.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${-10 * dir}px)` }], { duration: 160, easing: 'ease-in', fill: 'forwards' });
      swapT = setTimeout(() => {
        fillPanel(cur);
        const out = anim;
        anim = pin.animate([{ opacity: 0, transform: `translateY(${14 * dir}px)` }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16,.84,.24,1)' });
        out.cancel();   // drop the held fade-out, or the panel stays hidden afterwards
      }, 160);
    }

    /* ---------- input ---------- */
    let auto = null, touched = false;   // once you have moved, the stairs stop climbing on their own
    const stopAuto = () => { touched = true; if (auto) { clearInterval(auto); auto = null; } };
    steps.forEach((s, k) => {
      s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && sec.classList.contains('is-settled')) { stopAuto(); go(k, { user: true }); } });
      s.addEventListener('click', () => { stopAuto(); go(k, { user: true }); });
    });
    stairs.addEventListener('keydown', e => {
      const m = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      let to = m ? cur + m : e.key === 'Home' ? 0 : e.key === 'End' ? N - 1 : null;
      if (to == null) return;
      e.preventDefault(); stopAuto(); go(to, { focus: true, user: true });
    });
    $('fjPrev').addEventListener('click', () => { stopAuto(); go(cur - 1, { user: true }); });
    $('fjNext').addEventListener('click', () => { stopAuto(); go(cur + 1, { user: true }); });
    sec.addEventListener('touchstart', stopAuto, { passive: true });

    if ('ResizeObserver' in window) new ResizeObserver(() => measure()).observe(stairs); else addEventListener('resize', measure);
    go(0);
    measure();

    // the panel keeps one height: as tall as its tallest stage, so nothing on the left moves as you climb
    function lockHeight() {
      pin.style.minHeight = '';
      let m = 0;
      FJ_STAGES.forEach((_, c) => { fillPanel(c); m = Math.max(m, pin.offsetHeight); });
      fillPanel(cur);
      pin.style.minHeight = m + 'px';
    }
    lockHeight();
    if (document.fonts) document.fonts.ready.then(lockHeight);
    let lockT = 0;
    addEventListener('resize', () => { clearTimeout(lockT); lockT = setTimeout(lockHeight, 150); });

    /* ---------- arrival: lay the stairs, climb once, hand over ---------- */
    function countUp() {
      if (reduce) return;
      sec.querySelectorAll('.fj__stat b').forEach(b => {
        const to = +b.dataset.to, pre = b.dataset.pre || '', post = b.dataset.post || '', t0 = performance.now();
        (function f(t) { const p = Math.min(1, Math.max(0, (t - t0) / 1600)), e = 1 - Math.pow(1 - p, 3);
          b.textContent = pre + Math.round(to * e) + post; if (p < 1) requestAnimationFrame(f); })(t0);
      });
    }
    new IntersectionObserver((es, ob) => es.forEach(e => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      sec.classList.add('is-in'); countUp(); measure();
      if (reduce) { sec.classList.add('is-settled'); go(N - 1); return; }
      setTimeout(() => {
        sec.classList.add('is-settled');
        if (!touched) auto = setInterval(() => { if (cur >= N - 1) return stopAuto(); go(cur + 1); }, 900);
      }, 1900);
    }), { threshold: .3 }).observe(sec);
  })();

}
