/* Hero: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initHero() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     CONTENT — what's happening behind the windows. One shows at a time, on a
     random window, in one line. Numbers marked [verify] should be checked.
     ========================================================================= */
  const MOMENTS = [   // day: 0 morning, 1 afternoon, 2 evening — pointers follow the light
    { day: 0, time: '08:30', title: 'Class with a founder',          meta: 'Taught by people who do it' },
    { day: 0, time: '10:15', title: 'Crack a live company brief',    meta: 'Real problems, real clients' },
    { day: 0, time: '11:40', title: 'Customer calls for your startup', meta: 'Talk to real buyers' },
    { day: 1, time: '13:00', title: 'Build your startup',            meta: '30+ incubated' },          /* [verify] */
    { day: 1, time: '14:30', title: 'Investment committee',          meta: '₹5 Cr student fund' },     /* [verify] */
    { day: 1, time: '15:45', title: 'Internship sprint',             meta: 'With top startups' },
    { day: 2, time: '17:30', title: 'Pitch to real investors',       meta: '6 on Shark Tank India' },  /* [verify] */
    { day: 2, time: '18:45', title: 'Demo day rehearsal',            meta: '₹593 Cr portfolio' },      /* [verify] */
    { day: 2, time: '19:30', title: 'Post-mortem: what we learnt',   meta: 'Every win and every miss' }
  ];
  const PHASE_NAMES = ['Morning', 'Afternoon', 'Evening'];
  const POINTER_MS = 4800;   // how long each window stays lit

  /* The light moves through the day on its own: morning → afternoon → evening → morning …
     Each look holds for a while, then slowly blends into the next. */
  const DAY_MS = 42000;      // one full loop
  const HOLD = .4;           // share of each step spent holding before the blend starts

  /* =========================================================================
     GEOMETRY — measured from the 2000 × 1611 photo. Each face lists
     [x, y of the first floor line under the roof, y of the last floor line
     above the podium]; the glass block has 9 floors between them.
     ========================================================================= */
  const IMG_W = 2000, IMG_H = 1611, LEVELS = 9;
  const LEFT  = [[597, 933, 1117], [640, 897, 1113], [900, 680, 1086], [1100, 510, 1061], [1237, 404, 1046]];
  const FRONT = [[1237, 404, 1046], [1560, 498, 1059], [1900, 597, 1066]];
  const FOCUS_WIDE = [1000, 735], FOCUS_STACKED = [1570, 760];

  const NS = 'http://www.w3.org/2000/svg';
  const $ = id => document.getElementById(id);
  const hero = $('hero'), stage = $('stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const qs = new URLSearchParams(location.search);
  // FONT TRIAL (temporary): ?font=a|b|c|d swaps the hero's fonts, see styles/sections/base.css
  if (/^[abcd]$/.test(qs.get('font') || '')) document.documentElement.dataset.font = qs.get('font');

  const lerp = (a, b, t) => a + (b - a) * t;
  function along(t, x, col) {
    if (x <= t[0][0]) return t[0][col];
    for (let i = 0; i < t.length - 1; i++) if (x <= t[i + 1][0]) return lerp(t[i][col], t[i + 1][col], (x - t[i][0]) / (t[i + 1][0] - t[i][0]));
    return t[t.length - 1][col];
  }
  const lineY = (face, x, i) => lerp(along(face, x, 1), along(face, x, 2), i / LEVELS);
  const faceX = (face, u) => lerp(face[0][0], face[face.length - 1][0], u);
  const P = (face, u, i) => { const x = faceX(face, u); return [x, lineY(face, x, i)]; };
  const poly = p => p.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ');
  const quad = (face, u0, u1, i0, i1) => poly([P(face, u0, i0), P(face, u1, i0), P(face, u1, i1), P(face, u0, i1)]);
  const el = (tag, a, parent) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); parent && parent.appendChild(n); return n; };

  /* ---------- Office lights: come on one by one as evening sets in ---------- */
  /* Real offices: whole rooms light up together (runs of neighbouring panes on one floor),
     in warm white rather than yellow, brightest at the ceiling and fading to the floor,
     each room a little brighter or dimmer than the next. Mostly warm, a few cooler LED rooms. */
  const TONES = ['#FFE4BC', '#FFE4BC', '#FFEBD0', '#FFF3E2', '#E9EEF4'];
  const defs = document.querySelector('#hero .svg defs');
  const grad = TONES.map((tone, i) => {
    const g = el('linearGradient', { id: 'litRoom' + i, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': tone, 'stop-opacity': 1 }, g);
    el('stop', { offset: .35, 'stop-color': tone, 'stop-opacity': .78 }, g);
    el('stop', { offset: 1, 'stop-color': tone, 'stop-opacity': .38 }, g);
    return 'url(#litRoom' + i + ')';
  });
  const lights = [];
  [[LEFT, 52], [FRONT, 24]].forEach(([face, cols]) => {
    for (let f = 1; f <= LEVELS; f++) {
      let c = Math.floor(Math.random() * 4);
      while (c < cols) {
        const run = 2 + Math.floor(Math.random() * 4);           // a room: 2–5 panes wide
        if (Math.random() < .42) {                                // ~40% of rooms in use
          const fill = grad[Math.floor(Math.random() * grad.length)];
          const strength = (.55 + Math.random() * .45).toFixed(2);
          const at = .25 + Math.random() * .7;                    // the whole room switches on at once
          for (let k = c; k < Math.min(c + run, cols); k++) {
            const w = el('polygon', { class: 'w', fill, 'fill-opacity': strength,
              points: quad(face, (k + .07) / cols, (k + .93) / cols, LEVELS - f + .14, LEVELS - f + .9) }, $('gWins'));
            lights.push({ w, at, on: false });
          }
        }
        c += run + Math.floor(Math.random() * 3);                 // dark gap between rooms
      }
    }
  });

  /* ---------- Cover-fit the photo to the viewport ---------- */
  let S = 1, OX = 0, OY = 0, W = 0, H = 0;
  function layout() {
    W = hero.clientWidth; H = hero.clientHeight;
    const stacked = W < 760 || W / H < 1.25;
    hero.classList.toggle('is-stacked', stacked);
    S = Math.max(W / IMG_W, H / IMG_H);
    const [fx, fy] = stacked ? FOCUS_STACKED : FOCUS_WIDE;
    OX = Math.min(0, Math.max(W - IMG_W * S, W / 2 - fx * S));
    OY = Math.min(0, Math.max(H - IMG_H * S, H / 2 - fy * S));
    stage.style.transform = `translate(${OX}px,${OY}px) scale(${S})`;
    if (cur) place(cur.el, cur.at);
  }
  const toScreen = ([x, y]) => [OX + x * S, OY + y * S];

  /* ---------- The light: three looks, cross-faded continuously ---------- */
  const looks = [...document.querySelectorAll('.look')];
  const smooth = x => x * x * (3 - 2 * x);
  function paintDay(t) {                       // t in [0,1): 0 morning, 1/3 afternoon, 2/3 evening
    const n = looks.length, pos = t * n, a = Math.floor(pos) % n, b = (a + 1) % n;
    const e = smooth(Math.min(1, Math.max(0, (pos % 1 - HOLD) / (1 - HOLD))));
    looks.forEach((l, i) => {
      // the outgoing look stays fully opaque underneath; the incoming one fades in on top
      if (i === a) { l.style.opacity = 1; l.style.zIndex = 1; }
      else if (i === b) { l.style.opacity = e.toFixed(3); l.style.zIndex = 2; }
      else { l.style.opacity = 0; l.style.zIndex = 0; }
    });
    setPhase(e < .5 ? a : b);
    // how "evening" it is, for the office lights
    const ev = a === 2 ? 1 - e : b === 2 ? e : 0;
    for (const L of lights) { const on = ev > L.at; if (on !== L.on) { L.on = on; L.w.classList.toggle('on', on); } }
  }
  let phase = -1;
  function setPhase(p) {
    if (p === phase) return;
    const first = phase < 0; phase = p;
    const node = $('phase');
    if (first || reduce) { node.textContent = PHASE_NAMES[p]; return; }
    node.classList.add('is-swap');
    setTimeout(() => { node.textContent = PHASE_NAMES[p]; node.classList.remove('is-swap'); }, 600);
  }
  const START = { morning: 0, noon: 1 / 3, evening: 2 / 3 };
  const hr = new Date().getHours();
  // the hero stays on the evening look (the one we like best); ?mode= still previews the others
  let dayT = qs.has('mode') ? (START[qs.get('mode')] ?? 0) : START.evening;
  paintDay(dayT);
  const CYCLE = false;   // set to true to bring back the morning → afternoon → evening loop
  if (CYCLE && !reduce && !qs.has('mode')) {
    let last = performance.now();
    (function tick(now) {
      const dt = Math.min(now - last, 100); last = now;
      dayT = (dayT + dt / DAY_MS) % 1;
      paintDay(dayT);
      setTimeout(() => requestAnimationFrame(tick), 60);   // ~15 fps is plenty for a slow fade
    })(last);
  }

  /* ---------- One random window, one pointer ---------- */
  const slots = [{ el: $('ptA'), win: $('fwA'), sheen: $('sheenRunA') }, { el: $('ptB'), win: $('fwB'), sheen: $('sheenRunB') }];
  let cur = null, turn = 0, order = [], lastFloor = 0, ptT = 0, paused = false;
  let lastMoment = null;
  function nextMoment() {
    const pool = MOMENTS.filter(m => m.day === phase && m !== lastMoment);
    const list = pool.length ? pool : MOMENTS.filter(m => m !== lastMoment);
    return (lastMoment = list[Math.floor(Math.random() * list.length)]);
  }

  function candidate() {
    // mostly the big front face, sometimes the long side near the corner; never the top or bottom floor
    const front = Math.random() < .72, face = front ? FRONT : LEFT, cols = front ? 12 : 26;
    let f; do { f = 2 + Math.floor(Math.random() * (LEVELS - 2)); } while (Math.abs(f - lastFloor) < 2);
    const c = front ? Math.floor(Math.random() * 10) + 1 : 14 + Math.floor(Math.random() * 11);
    const iTop = LEVELS - f;
    // a room lights up: three panes on that floor, each lit on its own so the dark frames stay between them;
    // the dot sits on the sill so it doesn't cover the light
    const pane = k => 'M' + quad(face, (k + .1) / cols, (k + .9) / cols, iTop + .12, iTop + .9).trim().split(/\s+/).join('L') + 'Z';
    return { f, at: P(face, (c + .5) / cols, iTop + .93), win: pane(c - 1) + pane(c) + pane(c + 1) };
  }
  function place(node, at) {
    const [x, y] = toScreen(at);
    node.style.left = x + 'px'; node.style.top = y + 'px';
    node.classList.remove('is-flip');
    if (node.getBoundingClientRect().right > W - 16) node.classList.add('is-flip');
  }
  function clash(node) {
    const r = node.getBoundingClientRect(), h = hero.getBoundingClientRect();
    if (r.left < h.left + 12 || r.right > h.right - 12 || r.top < h.top + 92 || r.bottom > h.bottom - 12) return true;
    return ['copy', 'proof'].some(id => {
      const c = $(id).getBoundingClientRect(); if (!c.width) return false;
      return !(r.right < c.left - 16 || r.left > c.right + 16 || r.bottom < c.top - 16 || r.top > c.bottom + 16);
    });
  }
  function show() {
    const slot = slots[turn % 2], prev = cur; turn++;
    const m = nextMoment();
    slot.el.querySelector('.pt__title').textContent = m.title;
    slot.el.querySelector('.pt__meta').textContent = m.meta;
    let pick;
    for (let tries = 0; tries < 40; tries++) { pick = candidate(); place(slot.el, pick.at); if (!clash(slot.el)) break; }
    lastFloor = pick.f;
    if (prev) { prev.el.classList.remove('is-on'); prev.win.classList.remove('is-on'); }
    slot.win.querySelectorAll('path').forEach(p => p.setAttribute('d', pick.win));   // every glass layer takes the room's shape
    cur = { el: slot.el, win: slot.win, at: pick.at };
    setTimeout(() => {
      slot.el.classList.add('is-on'); slot.win.classList.add('is-on');
      // the reflection glides across the glass once as the light comes up
      if (!reduce && slot.sheen && slot.sheen.beginElement) slot.sheen.beginElement();
    }, prev ? 700 : 0);
    $('live').textContent = `${m.title}. ${m.meta}`;
  }
  function loop() {
    clearTimeout(ptT);
    ptT = setTimeout(() => { if (!paused && !document.hidden) show(); loop(); }, POINTER_MS);
  }
  slots.forEach(s => {
    s.el.addEventListener('pointerenter', () => { paused = true; });
    s.el.addEventListener('pointerleave', () => { paused = false; });
  });

  /* ---------- Count the numbers up once ---------- */
  function countUp() {
    document.querySelectorAll('.proof b').forEach(b => {
      const to = +b.dataset.to, pre = b.dataset.pre || '', post = b.dataset.post || '';
      if (reduce) return;
      const t0 = performance.now();
      (function step(t) { const p = Math.min(1, (t - t0) / 1800), e = 1 - Math.pow(1 - p, 3);
        b.textContent = pre + Math.round(to * e) + post; if (p < 1) requestAnimationFrame(step); })(t0);
    });
  }

  /* ---------- Jelly glass: drag anywhere on the section, it wobbles and settles ---------- */
  (function jelly() {
    if (reduce) return;
    const J = $('jelly'), N = $('jellyN'), D = $('jellyD');
    const canWarp = CSS.supports('filter', 'url(#jellyF)');
    let down = false, sx = 0, sy = 0, px = 0, py = 0, mvx = 0, mvy = 0;
    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, raf = 0, ox = 50, oy = 50;
    const MAX = 14;
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    function frame(t) {
      raf = 0;
      // underdamped spring towards the drag target: overshoots a few times, then rests
      vx = (vx + (tx - x) * .1) * .86; vy = (vy + (ty - y) * .1) * .86;
      x += vx; y += vy;
      const e = Math.hypot(x, y) + Math.hypot(vx, vy) * 3;
      const skx = clamp(-vx * .08 - x * .01, 1.5), sky = clamp(-vy * .04, 1);
      const sq = clamp((Math.abs(vx) - Math.abs(vy)) * .001, .012);
      const grow = 1 + Math.min(.02, e * .0012);
      J.style.transformOrigin = `${ox}% ${oy}%`;
      J.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) skew(${skx.toFixed(2)}deg,${sky.toFixed(2)}deg) scale(${(grow + sq).toFixed(4)},${(grow - sq).toFixed(4)})`;
      if (canWarp) {
        D.setAttribute('scale', Math.min(12, e * .5).toFixed(1));
        N.setAttribute('baseFrequency', `${(.0035 + .0008 * Math.sin(t / 300)).toFixed(5)} ${(.006 + .001 * Math.cos(t / 360)).toFixed(5)}`);
      }
      const moving = down || e > .15;
      hero.classList.toggle('is-wobble', canWarp && moving);
      if (moving) kick(); else J.style.transform = '';
    }
    hero.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button') || e.button > 0) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      const r = hero.getBoundingClientRect();
      down = true; sx = px = e.clientX; sy = py = e.clientY;
      ox = (e.clientX - r.left) / r.width * 100; oy = (e.clientY - r.top) / r.height * 100;
      hero.classList.add('is-drag'); kick();
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      mvx = e.clientX - px; mvy = e.clientY - py; px = e.clientX; py = e.clientY;
      // resists more the further you pull, like jelly
      const dx = e.clientX - sx, dy = e.clientY - sy;
      tx = MAX * Math.tanh(dx / 300); ty = MAX * .6 * Math.tanh(dy / 300);
      kick();
    });
    const release = () => {
      if (!down) return;
      down = false; hero.classList.remove('is-drag');
      vx += clamp(mvx, 30) * .15; vy += clamp(mvy, 30) * .1;   // flick carries into the wobble
      tx = ty = 0; kick();
    };
    addEventListener('pointerup', release); addEventListener('pointercancel', release);
    hero.addEventListener('dragstart', e => e.preventDefault());
  })();

  /* ---------- Boot ---------- */
  layout();
  addEventListener('resize', layout);
  document.fonts && document.fonts.ready.then(layout);
  requestAnimationFrame(() => {
    hero.classList.add('is-in');
    setTimeout(countUp, 900);
    // window labels (dot + line + text) are off for now; set POINTERS to true to bring them back
    const POINTERS = false;
    if (POINTERS) setTimeout(() => { show(); if (!reduce) loop(); }, reduce ? 0 : 1600);
  });

}
