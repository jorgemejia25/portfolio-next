'use client';

import { useEffect } from 'react';
import AOS from 'aos';

/**
 * Scroll reveals via AOS. We skip AOS's stylesheet on purpose: our own CSS only hides
 * elements once AOS has marked them `.aos-init`, so content stays visible without JS
 * and for people who prefer reduced motion (AOS never starts for them).
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    AOS.init({ once: true, offset: 80, duration: 0, easing: 'ease-out-cubic' });
    // Fonts change layout height; recompute trigger points once they land.
    document.fonts.ready.then(() => AOS.refresh());
  }, []);
  return null;
}
