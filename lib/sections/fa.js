/* Faculty: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initFaculty() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 6 — Faculty: the 40 / 30 / 30 model.
     Pinned on desktop: scrolling through the section moves through the
     three groups. The numeral rolls, the bar fills, and the six faculty
     swap with a curtain that follows the scroll direction. Stacked (phones,
     short screens): no pin; the bar works as tabs.
     ========================================================================= */
  (function faculty() {
    const sec = document.getElementById('fa');
    if (!sec) return;
    const $ = id => document.getElementById(id);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stacked = matchMedia('(max-width: 900px), (max-height: 600px)');
    const U = 'https://cdn.unionstack.in/uploads/22102026/v1/';

    const FA = [
      { pct: 40, name: 'Industry practitioners', short: 'Practitioners',
        desc: 'Founders, CEOs and operators teaching what they are running right now.',
        people: [
          { name: 'Rajat Mathur',        role: 'Managing Director',     org: 'Morgan Stanley',      img: U + 'Photo1.webp', logo: U + 'image24.webp' },
          { name: 'Naveen Munjal',       role: 'Managing Director',     org: 'Hero Electric',       img: U + 'Photo2.webp', logo: U + 'image25.webp' },
          { name: 'Arjun Vaidya',        role: 'Founder',               org: "Dr. Vaidya's",        img: U + 'Photo3.webp', logo: U + 'Group1171280657.svg' },
          { name: 'Manoj Kohli',         role: 'Former Country Head',   org: 'SoftBank',            img: U + 'Photo4.webp', logo: U + 'Frame2043683489.webp' },
          { name: 'Captain Raghu Raman', role: 'Former President',      org: 'Reliance Industries', img: U + 'Photo5.webp', logo: U + 'image26.webp' },
          { name: 'Rohit Kapoor',        role: 'CEO, Food Marketplace', org: 'Swiggy',              img: U + 'Photo6.webp', logo: U + 'image27.webp' }
        ] },
      { pct: 30, name: 'Full-time faculty', short: 'Full-time',
        desc: 'Doctorates from the IIMs who build the core curriculum and stay with your cohort all year.',
        people: [
          { name: 'Dr. Bhupesh Manoharan', role: 'PhD, IIM Calcutta',        org: 'IIM Calcutta',        img: U + 'Photo10.webp', logo: U + 'image30.webp' },
          { name: 'Dr. Nandini Seth',      role: 'PhD, IIM Bangalore',       org: 'IIM Bangalore',       img: U + 'Photo11.webp', logo: U + 'image31.webp' },
          { name: 'Dr. Manu Prasad',       role: 'PhD, IIM Tiruchirappalli', org: 'IIM Tiruchirappalli', img: U + 'Photo12.webp', logo: U + 'image32.webp' },
          { name: 'Dr. Kashika Sud',       role: 'PhD, IIM Ahmedabad',       org: 'IIM Ahmedabad',       img: U + 'Photo9.webp',  logo: U + 'image29.webp' },
          { name: 'Dr. Vipin Sreekumar',   role: 'PhD, IIM Calcutta',        org: 'IIM Calcutta',        img: U + 'Photo8.webp',  logo: U + 'image28.webp' },
          { name: 'Dr. Garima Chaklader',  role: 'PhD, IIM Bangalore',       org: 'IIM Bangalore',       img: U + 'Photo7.webp',  logo: U + 'Frame1321317330.webp' }
        ] },
      { pct: 30, name: 'Visiting faculty', short: 'Visiting',
        desc: 'Professors from Harvard, Cornell, MIT Sloan, NYU and Imperial who teach the modules they are known for.',
        people: [
          { name: 'Dr. Zal Phiroz',           role: 'Adjunct Professor, Supply Chain & Operations',  org: 'Harvard University',               img: U + 'Photo13.webp', logo: U + 'image33.webp' },
          { name: 'Rajat Baijal',             role: 'Adjunct Professor, Enterprise Risk Management', org: 'Cornell University',               img: U + 'Photo14.webp', logo: U + 'Frame1321317065.webp' },
          { name: 'Dr. Shad Morris',          role: 'Adjunct Professor, Management',                 org: 'MIT Sloan',                        img: U + 'Photo16.webp', logo: U + 'Frame13213170651.webp' },
          { name: 'Dr. Lan Ma',               role: 'Adjunct Professor of Business',                 org: 'NYU',                              img: U + 'Photo17.webp', logo: U + 'image35.webp' },
          { name: 'Dr. Rajesh Bhargave',      role: 'Associate Professor of Marketing',              org: 'Imperial College Business School', img: U + 'Photo18.webp', logo: U + 'image36.webp' },
          { name: 'Dr. Daniel Van Der Vliet', role: 'Executive Director',                            org: 'Cornell University',               img: 'https://images.mastersunion.link/uploads/06112025/v1/masterDaniel.webp', logo: U + 'Frame1321317065.webp' }
        ] }
    ];
    const N = FA.length;
    const pad = n => String(n).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const clamp01 = v => Math.max(0, Math.min(1, v));

    /* ---------- build ---------- */
    ['faD0', 'faD1'].forEach(id => { $(id).innerHTML = '0123456789'.split('').map(d => `<b>${d}</b>`).join(''); });

    const segs = FA.map((g, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fa__seg'; b.id = 'faSeg' + k;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); b.setAttribute('aria-controls', 'faSet' + k);
      b.setAttribute('aria-label', `${g.pct}% ${g.name}`);
      b.style.setProperty('--w', g.pct);
      b.innerHTML = `<span class="fa__trk" aria-hidden="true"><i></i></span><span class="fa__sl"><b>${g.pct}%</b><span>${esc(g.short)}</span></span>`;
      b.addEventListener('click', () => jump(k));
      $('faMix').appendChild(b);
      return b;
    });

    const wrap = $('faSets');
    const sets = FA.map((g, k) => {
      const el = document.createElement('div');
      el.className = 'fa__set'; el.id = 'faSet' + k;
      el.setAttribute('role', 'tabpanel'); el.setAttribute('aria-labelledby', 'faSeg' + k);
      el.setAttribute('aria-hidden', 'true'); el.inert = true;
      el.innerHTML = g.people.map((p, j) => `<article class="fa__card" style="--i:${j}">
          <div class="fa__ph"><img class="fa__pic" src="${p.img}" alt="${esc(p.name)}" loading="lazy" decoding="async"><img class="fa__logo" src="${p.logo}" alt="${esc(p.org)}" loading="lazy" decoding="async"></div>
          <div class="fa__cb"><strong>${esc(p.name)}</strong><span title="${esc(p.role)}">${esc(p.role)}</span></div>
        </article>`).join('');
      wrap.appendChild(el);
      return el;
    });

    /* ---------- switching group ---------- */
    let cur = -1;
    function swap(el, text, back) {
      const span = el.firstElementChild;
      if (span.textContent === text) return;
      clearTimeout(el._t);
      if (reduce) { span.textContent = text; return; }
      el.classList.toggle('is-back', back); el.classList.add('is-out');
      el._t = setTimeout(() => {
        span.textContent = text; el.classList.remove('is-out'); el.classList.add('is-pre');
        void el.offsetWidth; el.classList.remove('is-pre');
      }, 300);
    }
    function setGroup(k) {
      if (k === cur) return;
      const fwd = k > cur, back = cur >= 0 && !fwd;
      wrap.dataset.dir = fwd ? 1 : -1;
      if (cur >= 0) {
        const prev = sets[cur];
        prev.classList.remove('is-on'); prev.classList.add('is-out');
        prev.inert = true; prev.setAttribute('aria-hidden', 'true');
        clearTimeout(prev._t); prev._t = setTimeout(() => prev.classList.remove('is-out'), 1100);
      }
      const next = sets[k];
      clearTimeout(next._t);
      next.classList.add('is-reset'); next.classList.remove('is-out');   // start from the curtain, wherever it was
      void next.offsetWidth;
      next.classList.remove('is-reset'); next.classList.add('is-on');
      next.inert = false; next.setAttribute('aria-hidden', 'false');

      const g = FA[k];
      $('faD0').style.setProperty('--d', Math.floor(g.pct / 10));
      $('faD1').style.setProperty('--d', g.pct % 10);
      if (cur >= 0) {
        swap($('faIdx'), pad(k + 1), back);
        swap($('faGn'), g.name, back);
        swap($('faGd'), g.desc, back);
      }
      segs.forEach((s, i) => s.setAttribute('aria-selected', String(i === k)));
      $('faLive').textContent = `${g.pct}% of teaching: ${g.name}`;
      cur = k;
    }

    /* ---------- scroll drives the groups (when pinned) ---------- */
    let ready = false;
    function progress() {
      const total = sec.offsetHeight - innerHeight;
      return total > 0 ? clamp01(-sec.getBoundingClientRect().top / total) : 0;
    }
    function onScroll() {
      if (!ready || stacked.matches) return;
      const f = progress() * N;
      setGroup(Math.min(N - 1, Math.floor(f)));
      segs.forEach((s, i) => s.style.setProperty('--p', clamp01(f - i).toFixed(3)));
      sec.classList.toggle('is-late', f > .12);
    }
    function fillTabs() { segs.forEach((s, i) => s.style.setProperty('--p', i <= cur ? 1 : 0)); }
    function jump(k) {
      if (stacked.matches) { setGroup(k); fillTabs(); return; }
      const total = sec.offsetHeight - innerHeight;
      const top = sec.getBoundingClientRect().top + scrollY + total * (k ? (k + .04) / N : 0);
      scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    }
    $('faMix').addEventListener('keydown', e => {
      const k = e.key === 'ArrowRight' ? cur + 1 : e.key === 'ArrowLeft' ? cur - 1 : -1;
      if (k < 0 || k >= N) return;
      e.preventDefault(); jump(k); segs[k].focus({ preventScroll: true });
    });

    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    stacked.addEventListener('change', () => { if (stacked.matches) fillTabs(); else onScroll(); });

    // the first six arrive when the section does
    new IntersectionObserver((es, io) => es.forEach(e => {
      if (!e.isIntersecting) return;
      sec.classList.add('is-in'); io.disconnect();
      ready = true;
      if (stacked.matches) { setGroup(0); fillTabs(); } else onScroll();
    }), { threshold: .15 }).observe(sec);
  })();

}
