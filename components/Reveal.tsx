'use client';

import { useEffect } from 'react';

/**
 * Fades `.reveal` elements in once as they enter the viewport.
 * CSS hides them only under `html.motion`, which is set here, so content stays visible
 * without JavaScript and for people who prefer reduced motion.
 */
export function Reveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    const items = [...document.querySelectorAll<HTMLElement>('.reveal')];
    // Anything already on screen stays put; only content below the fold animates.
    items.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); });
    root.classList.add('motion');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => !el.classList.contains('in') && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
