/* SiteNav: client-side behaviour, moved unchanged from forNowFinal.html
   (colours swapped to the MU design-system palette). Runs once per page load. */
let started = false;

export default function initSiteNav() {
  if (started || typeof window === 'undefined') return;
  started = true;

  /* =========================================================================
     Site header: compacts once you scroll, hides while you scroll down and
     comes back when you scroll up; a progress line along its bottom edge; a
     pill that follows the pointer across the links; the section you are in
     gets an orange dot; a menu panel on phones.
     ========================================================================= */
  (function siteNav() {
    const nav = document.getElementById('siteNav'); if (!nav) return;
    const box = document.getElementById('navLinks'), lamp = document.getElementById('navLamp'), menu = document.getElementById('navMenu');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const links = [...box.querySelectorAll('a')];
    const targets = links.map(a => { const id = a.getAttribute('href').slice(1); return id ? document.getElementById(id) : null; });
    let lastY = scrollY, hover = null, active = null, ticking = false;

    function lampTo(a) {
      if (!a) { lamp.style.opacity = 0; return; }
      lamp.style.width = a.offsetWidth + 'px';
      lamp.style.transform = `translateX(${a.offsetLeft}px)`;
      lamp.style.opacity = 1;
    }
    links.forEach(a => a.addEventListener('pointerenter', () => { hover = a; lampTo(a); }));
    box.addEventListener('pointerleave', () => { hover = null; lampTo(active); });

    function spy() {
      const line = innerHeight * .35;
      let on = null;
      targets.forEach((t, k) => { if (t) { const r = t.getBoundingClientRect(); if (r.top <= line && r.bottom > line) on = links[k]; } });
      if (on !== active) {
        links.forEach(a => a.classList.toggle('is-on', a === on));
        active = on;
        if (!hover) lampTo(active);
      }
    }
    function update() {
      ticking = false;
      const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      // one step only: full bar at the very top, logo + Apply as soon as you scroll
      nav.classList.toggle('is-scrolled', y > 40);
      if (!nav.classList.contains('is-open') && !nav.querySelector(':focus-visible')) nav.classList.toggle('is-compact', y > 40);
      lastY = y;
      nav.style.setProperty('--p', Math.min(1, y / max).toFixed(4));
      spy();
    }
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', () => { lampTo(hover || active); update(); });
    nav.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) nav.classList.remove('is-compact'); });   // keyboard users can still reach the links
    nav.addEventListener('focusout', e => { if (!nav.contains(e.relatedTarget)) nav.classList.toggle('is-compact', scrollY > 40); });

    // links glide to their section
    links.forEach((a, k) => a.addEventListener('click', e => {
      const t = targets[k];
      if (!t) return;
      e.preventDefault();
      setMenu(false);
      scrollTo({ top: t.getBoundingClientRect().top + scrollY - 10, behavior: reduce ? 'auto' : 'smooth' });
    }));

    // phones: the menu panel
    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', open);
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menu.focus(); } });
    document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });

    requestAnimationFrame(() => { nav.classList.add('is-ready'); update(); });
    if (document.fonts) document.fonts.ready.then(() => lampTo(hover || active));
  })();

}
