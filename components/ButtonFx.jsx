'use client';
import { useEffect } from 'react';

/* Site-wide button effects (mounted once in app/layout.jsx).
   Feeds the cursor position into --x / --y on any .mu-btn--glass, so its watery
   light pools from where the cursor enters. Without JS it spreads from the centre. */
export default function ButtonFx() {
  useEffect(() => {
    const track = e => {
      const b = e.target instanceof Element && e.target.closest('.mu-btn--glass');
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--x', `${e.clientX - r.left}px`);
      b.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointerover', track);
    document.addEventListener('pointermove', track, { passive: true });
    document.addEventListener('pointerout', track);
    return () => {
      document.removeEventListener('pointerover', track);
      document.removeEventListener('pointermove', track);
      document.removeEventListener('pointerout', track);
    };
  }, []);
  return null;
}
