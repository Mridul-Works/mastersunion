'use client';
import { useEffect, useRef, useState } from 'react';
import { WORLD_DOT_PATH } from '../../lib/world-dot-map';

/* =========================================================================
   A dotted globe on <canvas> (no library). Used by OutcomesStory, chapter 01.
   It tours the destinations: the globe turns so Gurugram and the next city
   are both in view, an arc lifts off the surface and flies there, the pin
   pulses. Drag to spin it; the tour picks up again after a moment.
   The land dots come from the same mask as the live site's flat map
   (lib/world-dot-map.js), thinned toward the poles so the sphere reads evenly.
   ========================================================================= */
const D2R = Math.PI / 180;
const STEP = 3600;      // ms per destination
const FLY = 1500;       // ms for the arc to fly
const TILT = 18 * D2R;  // default tilt (looking a little from the north)

let LAND = null;
function landDots() {
  if (LAND) return LAND;
  const out = [];
  const re = /M([\d.]+) ([\d.]+)h([\d.]+)/g;
  let m, i = 0;
  while ((m = re.exec(WORLD_DOT_PATH))) {
    const x0 = +m[1], y = +m[2], len = +m[3];
    const lat = 80 - y / 3.4722222222;
    const keep = Math.cos(lat * D2R);
    for (let x = x0; x <= x0 + len + .01; x += 7) {
      i++;
      if ((i * .6180339887) % 1 > keep) continue; // even density on the sphere
      out.push(lat * D2R, (x / 1000 * 360 - 180) * D2R);
    }
  }
  return (LAND = new Float32Array(out));
}

const toVec = (lat, lng) => [Math.cos(lat) * Math.cos(lng), Math.cos(lat) * Math.sin(lng), Math.sin(lat)];
const toLL = v => [Math.asin(Math.max(-1, Math.min(1, v[2]))), Math.atan2(v[1], v[0])];
function slerp(a, b, t, w) {
  const s = Math.sin(w);
  if (s < 1e-6) return a;
  const k1 = Math.sin((1 - t) * w) / s, k2 = Math.sin(t * w) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

export default function OsGlobe({ origin, dest, live: chapterLive }) {
  const wrapRef = useRef(null);
  const cvs = useRef(null);
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting));
    io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);
  const live = chapterLive && vis; // draw and tour only while the globe itself is on screen
  const st = useRef({ lam: 40 * D2R, phi: TILT, tl: 40 * D2R, tp: TILT, t0: 0, drag: null, idle: 0, i: 0 });
  const geo = useRef(null);

  // geometry for every route, computed once
  if (!geo.current) {
    const o = [origin.lat * D2R, origin.lng * D2R], ov = toVec(...o);
    geo.current = {
      o,
      routes: dest.map(d => {
        const b = [d.lat * D2R, d.lng * D2R], bv = toVec(...b);
        const w = Math.acos(Math.max(-1, Math.min(1, ov[0] * bv[0] + ov[1] * bv[1] + ov[2] * bv[2])));
        const pts = [];
        const N = 64, h = .06 + .22 * (w / Math.PI);
        for (let k = 0; k <= N; k++) {
          const t = k / N, [la, ln] = toLL(slerp(ov, bv, t, w));
          pts.push(la, ln, 1 + h * Math.sin(Math.PI * t));
        }
        const [ml, mg] = toLL(slerp(ov, bv, .5, w));
        return { b, pts, mid: [ml, mg] };
      })
    };
  }

  // reduced motion: no tour, no flight
  const reduced = useRef(false);
  useEffect(() => { reduced.current = matchMedia('(prefers-reduced-motion: reduce)').matches; if (reduced.current) setPlay(false); }, []);

  // aim the globe at the current route
  useEffect(() => {
    const s = st.current, r = geo.current.routes[i];
    s.i = i;
    s.tl = r.mid[1];
    s.tp = Math.max(-5 * D2R, Math.min(40 * D2R, r.mid[0] * .7 + 8 * D2R));
    s.t0 = performance.now() + 450;
    if (reduced.current) { s.lam = s.tl; s.phi = s.tp; s.t0 = -1e9; }
  }, [i]);

  // advance the tour
  useEffect(() => {
    if (!live || !play) return;
    const t = setTimeout(() => setI(v => (v + 1) % dest.length), STEP);
    return () => clearTimeout(t);
  }, [i, live, play, dest.length]);

  // draw loop (runs only while the chapter is on screen)
  useEffect(() => {
    const c = cvs.current, ctx = c.getContext('2d');
    const land = landDots();
    const font = getComputedStyle(c).fontFamily;
    let raf = 0, W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1;
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      const r = c.getBoundingClientRect();
      W = r.width; H = r.height;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      R = Math.min(W, H) * .43; cx = W / 2; cy = H / 2;
      draw(performance.now());
    };
    const ro = new ResizeObserver(size);

    const draw = now => {
      const s = st.current;
      if (!s.drag) {
        s.lam += wrap(s.tl - s.lam) * .055;
        s.phi += (s.tp - s.phi) * .055;
      }
      const sl = Math.sin(s.phi), cl = Math.cos(s.phi);
      const P = (la, ln, sc = 1) => {
        const a = Math.cos(la), d = ln - s.lam;
        const x = a * Math.sin(d), y = cl * Math.sin(la) - sl * a * Math.cos(d), z = sl * Math.sin(la) + cl * a * Math.cos(d);
        return [cx + x * R * sc, cy - y * R * sc, z, x * sc, y * sc];
      };
      const hidden = p => p[2] < 0 && p[3] * p[3] + p[4] * p[4] < 1;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // the sphere: a white ball with a soft edge
      const g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
      g.addColorStop(0, '#FFFFFF'); g.addColorStop(.75, '#FBFAF7'); g.addColorStop(1, '#F1EEE8');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(9,9,9,.07)'; ctx.lineWidth = 1; ctx.stroke();

      // land dots in four depth bands (front = darker)
      const r0 = Math.max(1.1, R / 165);
      const bands = [[], [], [], []];
      for (let k = 0; k < land.length; k += 2) {
        const p = P(land[k], land[k + 1]);
        if (p[2] <= 0) continue;
        bands[Math.min(3, (p[2] * 4) | 0)].push(p[0], p[1]);
      }
      bands.forEach((b, k) => {
        ctx.fillStyle = `rgba(74,66,56,${.2 + k * .17})`;
        ctx.beginPath();
        for (let j = 0; j < b.length; j += 2) { ctx.moveTo(b[j] + r0, b[j + 1]); ctx.arc(b[j], b[j + 1], r0, 0, Math.PI * 2); }
        ctx.fill();
      });

      // all routes, faint
      const routes = geo.current.routes;
      ctx.lineWidth = 1;
      routes.forEach((r, k) => {
        ctx.strokeStyle = dest[k].st === 'new' ? 'rgba(217,128,74,.32)' : 'rgba(42,141,176,.3)';
        ctx.beginPath();
        let on = false;
        for (let j = 0; j < r.pts.length; j += 3) {
          const p = P(r.pts[j], r.pts[j + 1], r.pts[j + 2]);
          if (hidden(p)) { on = false; continue; }
          on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true;
        }
        ctx.stroke();
      });

      // the active route flies
      const a = routes[s.i], isNew = dest[s.i].st === 'new';
      const col = isNew ? '#C9651F' : '#2A8DB0';
      const f = Math.max(0, Math.min(1, (now - s.t0) / FLY)), e = 1 - (1 - f) ** 3;
      const n = Math.max(1, Math.round((a.pts.length / 3 - 1) * e));
      ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath();
      let on = false, head = null;
      for (let j = 0; j <= n; j++) {
        const p = P(a.pts[j * 3], a.pts[j * 3 + 1], a.pts[j * 3 + 2]);
        head = p;
        if (hidden(p)) { on = false; continue; }
        on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true;
      }
      ctx.stroke();
      if (f > 0 && f < 1 && head && !hidden(head)) {
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(head[0], head[1], 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      // pins
      routes.forEach((r, k) => {
        const p = P(r.b[0], r.b[1]);
        if (p[2] <= 0) return;
        const act = k === s.i;
        ctx.fillStyle = dest[k].st === 'new' ? '#D9804A' : '#2A8DB0';
        ctx.globalAlpha = .45 + .55 * Math.min(1, p[2] * 2);
        ctx.beginPath(); ctx.arc(p[0], p[1], act ? 5 : 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        if (act && f === 1) {
          const q = ((now - s.t0 - FLY) % 1600) / 1600;
          ctx.strokeStyle = ctx.fillStyle; ctx.globalAlpha = (1 - q) * .8; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(p[0], p[1], 5 + q * 16, 0, Math.PI * 2); ctx.stroke();
          ctx.globalAlpha = Math.min(1, (now - s.t0 - FLY) / 300);
          ctx.font = `600 13px ${font}`;
          const tw = ctx.measureText(dest[k].name).width;
          const left = p[0] + 12 + tw > W - 4; ctx.textAlign = left ? 'right' : 'left'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 4; ctx.strokeStyle = '#FFFFFF'; ctx.lineJoin = 'round';
          ctx.strokeText(dest[k].name, p[0] + (left ? -12 : 12), p[1] - 10);
          ctx.fillStyle = '#090909'; ctx.fillText(dest[k].name, p[0] + (left ? -12 : 12), p[1] - 10);
          ctx.globalAlpha = 1;
        }
      });

      // Gurugram
      const o = P(geo.current.o[0], geo.current.o[1]);
      if (o[2] > 0) {
        const q = (now % 2400) / 2400;
        ctx.strokeStyle = '#090909'; ctx.globalAlpha = (1 - q) * .5; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(o[0], o[1], 4 + q * 14, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillStyle = '#090909';
        ctx.beginPath(); ctx.arc(o[0], o[1], 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = `600 12px ${font}`;
        const ol = o[0] + 10 + ctx.measureText(origin.name).width > W - 4;
        ctx.textAlign = ol ? "right" : "left"; ctx.textBaseline = 'middle';
        ctx.lineWidth = 4; ctx.strokeStyle = '#FFFFFF';
        const ox = ol ? o[0] - 10 : o[0] + 10;
        ctx.strokeText(origin.name, ox, o[1] + 12); ctx.fillText(origin.name, ox, o[1] + 12);
      }
    };

    const loop = now => { draw(now); raf = requestAnimationFrame(loop); };
    ro.observe(c);
    size();
    if (live && !reduced.current) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [live, i, dest, origin]); // eslint-disable-line react-hooks/exhaustive-deps

  // drag to spin
  const down = e => {
    const s = st.current;
    s.drag = { x: e.clientX, y: e.clientY, l: s.lam, p: s.phi };
    cvs.current.setPointerCapture(e.pointerId);
    setPlay(false);
  };
  const move = e => {
    const s = st.current;
    if (!s.drag) return;
    const R = cvs.current.getBoundingClientRect().width * .43;
    s.lam = s.drag.l - (e.clientX - s.drag.x) / R;
    s.phi = Math.max(-60 * D2R, Math.min(60 * D2R, s.drag.p + (e.clientY - s.drag.y) / R));
    s.tl = s.lam; s.tp = s.phi;
  };
  const up = () => {
    const s = st.current;
    if (!s.drag) return;
    s.drag = null;
    if (!reduced.current) setPlay(true);
  };

  const d = dest[i];
  return (
    <figure className="os-globe" ref={wrapRef} aria-label={`International placements: ${dest.length} locations`}>
      <span className="os-globe__halo" aria-hidden="true" />
      <canvas ref={cvs} className="os-globe__cvs" aria-hidden="true"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      <figcaption className="os-globe__cap">
        <span className="os-globe__route" aria-live="polite">
          <small>{origin.name} <i aria-hidden="true">→</i></small>
          <b key={i}>{d.name}</b>
          <em key={'e' + i}>{d.offers ? `${d.offers} · ` : ''}{d.region}</em>
        </span>
        <span className="os-globe__ctrl">
          <button type="button" onClick={() => { setPlay(false); setI(v => (v - 1 + dest.length) % dest.length); }} aria-label="Previous destination">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span className="os-globe__n">{String(i + 1).padStart(2, '0')}<i>/{dest.length}</i></span>
          <button type="button" onClick={() => { setPlay(false); setI(v => (v + 1) % dest.length); }} aria-label="Next destination">
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="os-globe__play" onClick={() => setPlay(v => !v)} aria-label={play ? 'Pause the tour' : 'Play the tour'}>
            {play
              ? <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2v8M8.5 2v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              : <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.2v7.6L10 6z" fill="currentColor" /></svg>}
          </button>
        </span>
      </figcaption>
      <ul className="os-globe__legend" aria-hidden="true"><li className="is-est">Established</li><li className="is-new">New in 2026</li></ul>
    </figure>
  );
}
