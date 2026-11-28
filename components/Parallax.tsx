'use client';

import { useEffect } from 'react';

/**
 * Damped scroll parallax, after apple.com: a lerped "shadow" scroll value drives
 * translate3d on every [data-speed] element. speed > 0 lags behind the page (farther away),
 * speed < 0 runs ahead (closer). Only transform is written; nothing runs with reduced motion.
 */
export function Parallax() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    type Layer = { el: HTMLElement; speed: number; center: number; y: number };
    let layers: Layer[] = [];
    let current = scrollY;
    let frame = 0;

    // Measure untransformed positions in document coordinates.
    function measure() {
      const els = [...document.querySelectorAll<HTMLElement>('[data-speed]')];
      els.forEach((el) => { el.style.transform = ''; });
      layers = els.map((el) => {
        const r = el.getBoundingClientRect();
        return { el, speed: Number(el.dataset.speed) || 0, center: r.top + scrollY + r.height / 2, y: 0 };
      });
      current = scrollY;
      paint();
    }

    function paint() {
      const mid = innerHeight / 2;
      for (const l of layers) {
        const offset = l.center - current - mid;
        if (Math.abs(offset) > innerHeight * 1.6) continue;
        const y = Math.round(-offset * l.speed * 10) / 10;
        if (y !== l.y) { l.y = y; l.el.style.transform = `translate3d(0, ${y}px, 0)`; }
      }
    }

    function tick() {
      const target = scrollY;
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) current = target;
      paint();
      frame = current === target ? 0 : requestAnimationFrame(tick);
    }

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(tick); };
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(measure, 120); };
    const ro = new ResizeObserver(onResize);

    measure();
    document.fonts?.ready.then(measure);
    ro.observe(document.body);
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      ro.disconnect();
      removeEventListener('scroll', onScroll);
    };
  }, []);
  return null;
}
