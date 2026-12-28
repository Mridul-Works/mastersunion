/* TenThings: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initTenThings() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     SECTION 2 — Ten things worth knowing.
     CONTENT: card 0 is the cover. Thing 01 is the sample you sent; 02–10 are
     PLACEHOLDER copy — replace title/body/stats and add img when you have them.
     A card with no img gets colour art with its number instead.
     ========================================================================= */
  const TT_IMG = 'https://images.mastersunion.link/uploads/07122026/v1/';
  const TT_IMG2 = 'https://images.mastersunion.link/uploads/07122026/v2/';
  const THINGS = [
    { cover: true, accent: '#F7D344', img: TT_IMG2 + 'ten-things-cover.webp',
      title: "Ten things worth knowing about Masters' Union University.",
      body: 'Ten pages. Every number checkable. Let it play, or turn the pages yourself.' },
    { tag: 'Curriculum', accent: '#F7D344', img: TT_IMG2 + 'd2c-dropshipping-mela.webp',
      title: 'Your grade depends on how much money you made',
      body: "Revenue, profit, NPS, real customers — that's the report card here. In Term 1, one cohort of 50 teams ran live e-commerce businesses and collectively crossed ₹3.38 crore in 2.5 months. The exam was the market.",
      stats: [['₹3.38 Cr', 'Cohort revenue'], ['₹45L', 'Top team'], ['50', 'Competing teams']] },
    { tag: 'Entrepreneurship', accent: '#F7D344', img: TT_IMG2 + 'entrepreneurship-students.webp',     /* placeholder copy */
      title: 'Students build companies, not slide decks',
      body: 'Ideas get customers, then revenue, then a cheque. Startups are incubated on campus while their founders are still in class.',
      stats: [['30+', 'Startups incubated'], ['₹593 Cr', 'Portfolio value']] },
    { tag: 'Investing', accent: '#F7D344', img: TT_IMG + 'founders-fellowship.webp', title: 'Students run a real fund',                       /* placeholder copy */
      body: 'An investment committee of students sources deals, argues the thesis and writes real cheques.',
      stats: [['₹5 Cr', 'Student-run fund']] },
    { tag: 'Pitching', accent: '#F7D344', img: TT_IMG + 'demo-day-speaker.webp', title: 'Founders from here have pitched on Shark Tank India', /* placeholder copy */
      body: 'Pitching is practised every week, in front of people whose money is on the line.',
      stats: [['6', 'On Shark Tank India']] },
    { tag: 'Faculty', accent: '#F7D344', img: TT_IMG + 'faculty-speaker.webp', title: 'Taught by people who do the job',                    /* placeholder copy */
      body: 'Classes are led by founders, operators and investors who bring this week’s problems into the room.' },
    { tag: 'Live projects', accent: '#F7D344', img: TT_IMG + 'food-lab-packaging.webp', title: 'The case studies are still happening',         /* placeholder copy */
      body: 'Teams crack live briefs from real companies and present their answers to the people who asked.' },
    { tag: 'Internships', accent: '#F7D344', img: TT_IMG + 'careers-graduation.webp', title: 'Work starts before graduation',                   /* placeholder copy */
      body: 'Internship sprints with fast-growing startups put you on a real team with a real target.' },
    { tag: 'Campus', accent: '#F7D344', img: TT_IMG + 'campus-build.webp', title: 'A campus that works like an office',                   /* placeholder copy */
      body: 'From morning class to late-night pitch rehearsals, the building in Gurugram runs on a working day.' },
    { tag: 'Reflection', accent: '#F7D344', img: TT_IMG + 'immersion-slide.webp', title: 'Every win and every miss gets a post-mortem',      /* placeholder copy */
      body: 'What worked, what didn’t and what to change next — written down, discussed and kept.' },
    { tag: 'Community', accent: '#F7D344', img: TT_IMG + 'creator-challenge.webp', title: 'Your batch is your first network',                  /* placeholder copy */
      body: 'Co-founders, first hires and first customers often sit two seats away.' }
  ];
  const TT_MS = 7000;        // how long each card stays before flipping

  (function tenThings() {
    const $ = id => document.getElementById(id);
    const sec = $('tt'), stage = $('ttStage'), segsBox = $('ttSegs'), amb = $('ttAmb');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = THINGS.length, pad = i => String(i).padStart(2, '0');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

    /* ---------- build ---------- */
    const cards = THINGS.map((t, i) => {
      const c = document.createElement('article');
      c.className = 'tt__card' + (t.cover ? ' tt__card--cover' : '');
      c.style.setProperty('--c', t.accent);
      c.setAttribute('role', 'group');
      c.setAttribute('aria-roledescription', 'slide');
      c.setAttribute('aria-label', `${i + 1} of ${n}`);
      const media = t.img
        ? `<div class="tt__media"><img src="${t.img}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async" draggable="false"></div>`
        : `<div class="tt__art" aria-hidden="true"><b>${pad(i)}</b></div>`;
      const body = t.cover
        ? `<h3 class="tt__h">${esc(t.title)}</h3><p class="tt__p">${esc(t.body)}</p><span class="tt__rule"></span>
           <p class="tt__count">01—${pad(n - 1)} <small>THINGS</small></p>`
        : `<p class="tt__kicker"><b>${pad(i)}</b><i></i><span>${esc(t.tag)}</span></p>
           <h3 class="tt__h">${esc(t.title)}</h3>
           ${t.body ? `<p class="tt__p">${esc(t.body)}</p>` : ''}
           ${t.stats ? `<div class="tt__stats">${t.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('')}</div>` : ''}`;
      const foot = `<p class="tt__foot"><span>Masters' Union · The Prospectus</span><span>${t.cover ? 'Cover' : pad(i) + ' / ' + pad(n - 1)}</span></p>`;
      c.innerHTML = media + '<div class="tt__veil"></div><div class="tt__body">' + body + foot + '</div>';
      const img = c.querySelector('img');
      if (img) img.addEventListener('error', () => {
        img.parentNode.outerHTML = `<div class="tt__art" aria-hidden="true"><b>${pad(i)}</b></div>`;
      });
      c.addEventListener('click', () => { if (i !== cur) go(i, true); });
      stage.appendChild(c);
      return c;
    });
    const glows = THINGS.map(t => {
      const g = document.createElement('i');
      if (t.img) g.style.backgroundImage = `url("${t.img}")`;
      amb.appendChild(g); return g;
    });
    const segs = THINGS.map((t, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tt__seg'; b.setAttribute('aria-label', i ? `Go to page ${i}` : 'Go to the cover');
      b.innerHTML = '<i></i>';
      b.addEventListener('click', () => go(i, true));
      segsBox.appendChild(b); return b;
    });

    /* ---------- never cut the text: grow every card to fit the longest page ----------
       The CSS height (--ch) is the starting point. Each page's text is measured (offsetTop/Height,
       so the entrance transforms and the vertical centring don't matter); if any page needs more
       room, all cards grow by that much. A few passes, because on phones the text block is only
       the lower part of the card, so it grows by a fraction of what the card grows. */
    function fitHeight() {
      sec.style.removeProperty('--ch');
      for (let pass = 0; pass < 4; pass++) {
        let need = 0;
        cards.forEach(c => {
          const b = c.querySelector('.tt__body'); if (!b) return;
          const kids = [...b.children].filter(k => !k.classList.contains('tt__foot'));
          if (!kids.length) return;
          const cs = getComputedStyle(b), last = kids[kids.length - 1];
          const content = last.offsetTop + last.offsetHeight - kids[0].offsetTop
            + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
          need = Math.max(need, content - b.clientHeight);
        });
        if (need <= 1) break;
        sec.style.setProperty('--ch', Math.ceil(cards[0].offsetHeight + need + 4) + 'px');
      }
    }
    fitHeight();
    document.fonts && document.fonts.ready.then(() => { fitHeight(); layout(); });

    /* ---------- place the cards in 3D ---------- */
    let cur = 0, prevD = cards.map(() => 0);
    const PERSP = 1500, ANG = 68 * Math.PI / 180;
    function layout(snap = -1) {
      const cw = cards[0].offsetWidth, W = stage.offsetWidth, h = cw / 2;
      const side = (W - cw) / 2;                                   // room beside the middle card
      const gap = Math.max(4, Math.min(22, side * .08));
      const step = Math.max(3, Math.min(58, (side - gap - 8) / 4)); // width of each visible sliver
      cards.forEach((c, i) => {
        let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;    // shortest way round: -5 … 5
        const a = Math.abs(d), s = Math.sign(d);
        c.classList.toggle('is-jump', i === snap || Math.abs(d - prevD[i]) > 1); // wrapping round (or the page being turned in): move without animating
        prevD[i] = d;
        if (d === 0) {
          c.style.transform = 'translate3d(0,0,0) rotateY(0deg)';
        } else {
          // card turned to face the centre, pushed back so no part comes in front of the middle card;
          // solve x so its outer edge lands exactly at the edge of its sliver on screen
          const zOuter = -(30 + a * 70), z = zOuter - h * Math.sin(ANG);
          const target = h + gap + Math.min(a, 4) * step;
          const x = target * (PERSP - zOuter) / PERSP - h * Math.cos(ANG);
          c.style.transform = `translate3d(${(s * x).toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${(-s * ANG * 180 / Math.PI).toFixed(1)}deg)`;
        }
        c.style.zIndex = 100 - a * 10;
        c.style.opacity = a >= 5 ? 0 : 1;
        c.classList.toggle('is-active', d === 0);
        c.classList.toggle('is-r', d > 0);
        c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
        c.inert = d !== 0;
      });
      if (cards.some(c => c.classList.contains('is-jump'))) {
        void stage.offsetWidth;                                    // apply the jump, then restore transitions
        requestAnimationFrame(() => cards.forEach(c => c.classList.remove('is-jump')));
      }
    }

    /* ---------- state ---------- */
    let elapsed = 0, userPaused = reduce, hovering = false, visible = false;
    /* ---------- the page turn ----------
       A leaf hinged on the spine (the middle of the open page) turns over:
       its front is the half of the old page that's leaving, its back is the
       matching half of the new one. Underneath, the new page is already in place. */
    const TURN_MS = 1150;
    let turn = null;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    function halfOf(card, side, withText) {
      const c = card.cloneNode(true);
      c.className = card.className.replace(/\bis-(jump|turning|r)\b/g, '') + ' is-active';
      c.removeAttribute('style'); c.style.setProperty('--c', card.style.getPropertyValue('--c'));
      c.removeAttribute('aria-label'); c.removeAttribute('role'); c.removeAttribute('aria-roledescription');
      if (!withText) { const b = c.querySelector('.tt__body'); b && b.remove(); }
      return c;
    }
    function endTurn() {
      if (!turn) return;
      cancelAnimationFrame(turn.raf); turn.box.remove();
      turn.card.classList.remove('is-turning');
      turn = null;
    }
    function pageTurn(from, to, dir) {
      endTurn();
      const fwd = dir > 0;
      const box = document.createElement('div'); box.className = 'tt__turn'; box.setAttribute('aria-hidden', 'true');
      // the half of the old page that stays put until the leaf lands on it
      const under = document.createElement('div'); under.className = 'tt__half tt__half--' + (fwd ? 'l' : 'r');
      under.appendChild(halfOf(from, fwd ? 'l' : 'r', true));
      const underSh = document.createElement('i'); underSh.className = 'tt__under-sh'; under.appendChild(underSh);
      // shadow the leaf casts on the new page as it lifts
      const revealSh = document.createElement('div'); revealSh.className = 'tt__half tt__half--' + (fwd ? 'r' : 'l');
      revealSh.innerHTML = '<i class="tt__under-sh"></i>'; const castSh = revealSh.firstChild;
      const leaf = document.createElement('div'); leaf.className = 'tt__leaf tt__leaf--' + (fwd ? 'next' : 'prev');
      const front = document.createElement('div'); front.className = 'tt__face tt__face--front tt__face--' + (fwd ? 'r' : 'l');
      const back = document.createElement('div'); back.className = 'tt__face tt__face--back tt__face--' + (fwd ? 'l' : 'r');
      front.appendChild(halfOf(from, fwd ? 'r' : 'l', true));
      back.appendChild(halfOf(to, fwd ? 'l' : 'r', false));
      [front, back].forEach(f => { f.insertAdjacentHTML('beforeend', '<i class="tt__face-sh"></i><i class="tt__face-gl"></i>'); });
      leaf.append(front, back);
      box.append(revealSh, under, leaf);
      stage.appendChild(box);
      const fSh = front.querySelector('.tt__face-sh'), bSh = back.querySelector('.tt__face-sh');
      const fGl = front.querySelector('.tt__face-gl'), bGl = back.querySelector('.tt__face-gl');
      to.classList.add('is-turning');
      const t0 = performance.now();
      turn = { box, card: to, raf: 0 };
      (function frame(now) {
        const p = Math.min(1, (now - t0) / TURN_MS), e = ease(p);
        const ang = e * 180;                                   // 0 → 180 degrees over the spine
        const lift = Math.sin(e * Math.PI);                    // 0 → 1 → 0, highest when the leaf stands up
        leaf.style.transform = `rotateY(${(fwd ? -ang : ang).toFixed(2)}deg) translateZ(${(lift * 2).toFixed(1)}px)`;
        const up = Math.min(1, ang / 90), down = Math.max(0, (ang - 90) / 90);
        fSh.style.opacity = (up * .85).toFixed(3);            // front darkens as it turns away from the light
        bSh.style.opacity = ((1 - down) * .85).toFixed(3);    // back brightens as it settles
        fGl.style.opacity = bGl.style.opacity = (lift * .9).toFixed(3);
        castSh.style.opacity = (ang < 90 ? lift * .9 : 0).toFixed(3);
        underSh.style.opacity = (ang > 90 ? lift * .9 : 0).toFixed(3);
        if (p < 1) turn.raf = requestAnimationFrame(frame); else endTurn();
      })(t0);
    }

    function go(i, byUser) {
      const next = ((i % n) + n) % n;
      if (next === cur && cards[cur].classList.contains('is-active')) return;
      let dir = ((next - cur) % n + n) % n; if (dir > n / 2) dir -= n;
      const from = cards[cur], to = cards[next], first = !from.classList.contains('is-active');
      cur = next; elapsed = 0; $('ttPlay').style.setProperty('--tp', 0);
      if (!first && dir && !reduce) { layout(cur); pageTurn(from, to, dir); }
      else { endTurn(); layout(); }
      const t = THINGS[cur];
      sec.style.setProperty('--acc', t.accent);
      glows.forEach((g, k) => g.classList.toggle('is-on', k === cur && !!THINGS[k].img));
      segs.forEach((s, k) => { s.firstChild.style.setProperty('--p', k < cur ? 1 : 0); s.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
      $('ttNum').innerHTML = cur === 0 ? '<b>Cover</b>' : `<b>${pad(cur)}</b> / ${pad(n - 1)}`;
      if (byUser || userPaused) $('ttLive').textContent = `${cur + 1} of ${n}: ${t.title}`;
    }
    function setPaused(p) {
      userPaused = p; sec.classList.toggle('is-paused', p);
      $('ttPlay').setAttribute('aria-label', p ? 'Play' : 'Pause');
    }
    $('ttPlay').addEventListener('click', () => setPaused(!userPaused));
    $('ttPrev').addEventListener('click', () => go(cur - 1, true));
    $('ttNext').addEventListener('click', () => go(cur + 1, true));
    stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovering = true; });
    stage.addEventListener('pointerleave', () => { hovering = false; });
    sec.addEventListener('focusin', () => { hovering = true; });
    sec.addEventListener('focusout', () => { hovering = false; });
    sec.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { go(cur - 1, true); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(cur + 1, true); e.preventDefault(); }
    });

    // swipe / drag sideways to flip
    let sx = null, sy = 0;
    stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1), true);
    });
    stage.addEventListener('dragstart', e => e.preventDefault());

    // only play while the section is on screen
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: .35 }).observe(sec);

    let last = performance.now();
    (function tick(now) {
      const dt = Math.min(now - last, 100); last = now;
      if (!userPaused && !hovering && visible && !document.hidden) {
        elapsed += dt;
        const prog = Math.min(1, elapsed / TT_MS).toFixed(4);
        segs[cur].firstChild.style.setProperty('--p', prog);
        $('ttPlay').style.setProperty('--tp', prog);
        if (elapsed >= TT_MS) go(cur + 1, false);
      }
      requestAnimationFrame(tick);
    })(last);

    setPaused(userPaused);
    go(0, false);
    addEventListener('resize', () => { fitHeight(); layout(); });
  })();

}
