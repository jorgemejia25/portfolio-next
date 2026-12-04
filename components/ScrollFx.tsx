'use client';

import { useEffect } from 'react';

/**
 * Scroll effects, all opt-in from markup and all off under reduced motion or without JS:
 * - `[data-reveal]` enters once it scrolls into view (`up`, `wipe` or `stagger` for its children);
 * - `[data-stack]` cards stick under the nav and the next card slides over, dimming the last;
 * - `[data-count]` counts its leading number up from zero; `[data-odo="zero"]` counters roll up;
 * - `[data-words]` prints its words in as it scrolls through (`[data-progress]` just gets `--p`); `[data-drift]` screens drift.
 */
export function ScrollFx() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('fx');

    const counted = new WeakSet<Element>();
    const count = (el: HTMLElement) => {
      if (counted.has(el)) return;
      counted.add(el);
      const m = /^(\d+)(.*)$/.exec(el.dataset.count ?? '');
      if (!m) return;
      const end = Number(m[1]);
      const rest = m[2];
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / 1100);
        el.textContent = `${Math.round(end * (1 - (1 - p) ** 3))}${rest}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.setAttribute('data-in', '');
        if (el.dataset.count) count(el);
        el.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
        io.unobserve(el);
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-reveal], [data-count], [data-odo="zero"]').forEach((el) => io.observe(el));
    document.querySelectorAll<HTMLElement>('[data-reveal="stagger"]').forEach((list) => {
      Array.from(list.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)));
    });

    // Stacking cards: each sticks with its foot on screen, a step lower than the one before.
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-stack]'));
    const nav = () => parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 64;
    const STEP = 14;
    let raf = 0;
    // Scroll-linked: words of `[data-words]` print in one by one; `[data-drift]` screens drift.
    const wordy = Array.from(document.querySelectorAll<HTMLElement>('[data-words], [data-progress]'));
    const drift = Array.from(document.querySelectorAll<HTMLElement>('[data-drift]'));
    const update = () => {
      raf = 0;
      wordy.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = (innerHeight * 0.9 - r.top) / (r.height + innerHeight * 0.4);
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
      });
      drift.forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        const p = (innerHeight - r.top) / (innerHeight + r.height);
        el.style.setProperty('--drift', `${((p - 0.5) * Number(el.dataset.drift || 80)).toFixed(1)}px`);
      });
      const top = nav();
      const span = innerHeight - top;
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        const p = next ? Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - top) / span)) : 0;
        c.style.setProperty('--cover', p.toFixed(3));
      });
    };
    const measure = () => {
      const top = nav();
      cards.forEach((c, i) => {
        c.style.setProperty('--stick', `${Math.min(top + i * STEP, innerHeight - c.offsetHeight)}px`);
      });
      update();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(measure);
    cards.forEach((c) => ro.observe(c));
    addEventListener('resize', measure);
    addEventListener('scroll', onScroll, { passive: true });
    measure();

    return () => {
      io.disconnect();
      ro.disconnect();
      removeEventListener('resize', measure);
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      root.classList.remove('fx');
    };
  }, []);

  return null;
}
