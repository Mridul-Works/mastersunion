/* Home hero: client-side behaviour, taken unchanged from the `pooja` branch
   (lib/sections/hero.js, itself converted from forNowFinal.html). It fills in
   and animates the markup in components/home/HomeHero.tsx: the light moving
   through a day and office windows lighting up. The figures moved to
   components/home/HeroProof.tsx. The photo itself does not move or
   react to the pointer. Plain JavaScript on purpose, so it stays easy to compare with the
   source. Runs once per page load. */
let started = false;

export default function initHero() {
  if (started || typeof window === 'undefined') return;
  started = true;


  /* The page holds the afternoon look (see paintDay(1 / 3) below); paintDay can still blend any two looks. */
  const HOLD = .4;           // share of each step spent holding before the blend starts

  /* =========================================================================
     GEOMETRY: measured from the 2000 × 1611 photo. Each face lists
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
  const el = (tag, a, parent) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); if (parent) parent.appendChild(n); return n; };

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
    // where the middle of the building sits on screen: the sky's radial gradient is centred there (hero.css)
    hero.style.setProperty('--hero-glow-x', (OX + 1300 * S).toFixed(1) + 'px');
    hero.style.setProperty('--hero-glow-y', (OY + 760 * S).toFixed(1) + 'px');
  }

  /* ---------- The light: three looks, cross-faded continuously ---------- */
  const looks = [...document.querySelectorAll('.look')];
  const skyTones = [...document.querySelectorAll('.sky__tone')], skyVeils = [...document.querySelectorAll('.sky__veil')];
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
    // the sky follows the photo (hero.css): its gradients cross-fade the same way, and the dawn / dusk veil over the clouds comes and goes
    skyTones.forEach((s, i) => {
      if (i === a) { s.style.opacity = 1; s.style.zIndex = 1; }
      else if (i === b) { s.style.opacity = e.toFixed(3); s.style.zIndex = 2; }
      else { s.style.opacity = 0; s.style.zIndex = 0; }
    });
    skyVeils.forEach(v => { const k = +v.dataset.k; v.style.opacity = k === a ? (1 - e).toFixed(3) : k === b ? e.toFixed(3) : 0; });
    // how "evening" it is, for the office lights
    const ev = a === 2 ? 1 - e : b === 2 ? e : 0;
    for (const L of lights) { const on = ev > L.at; if (on !== L.on) { L.on = on; L.w.classList.toggle('on', on); } }
  }
  // Daytime only: the afternoon look, held (no cycle into evening).
  paintDay(1 / 3);

  /* ---------- Boot ---------- */
  layout();
  addEventListener('resize', layout);
  if (document.fonts) document.fonts.ready.then(layout);
  requestAnimationFrame(() => hero.classList.add('is-in'));

}
