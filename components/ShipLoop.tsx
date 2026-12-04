'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

type Step = { name: string; text: string };

/**
 * The five-step workflow, walked by scrolling. On wide screens the section pins under the nav
 * and the playhead crosses the steps as the page scrolls; on narrow screens the rail fills as
 * the list passes the middle of the screen. Reached steps print in; the current one is lit.
 * Without scripts, or with reduced motion, every step shows at once.
 */
export function ShipLoop({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('li'));
    const set = (t: number) => {
      el.style.setProperty('--t', t.toFixed(4));
      const at = Math.min(steps.length - 1, Math.floor(t * steps.length));
      items.forEach((li, i) => {
        li.toggleAttribute('data-done', i <= at);
        li.toggleAttribute('data-active', t < 1 && i === at);
      });
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(1); return; }

    const section = el.closest<HTMLElement>('[data-pin]');
    const pin = section?.querySelector<HTMLElement>('.process-pin');
    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
      let t: number;
      if (section && pin && getComputedStyle(pin).position === 'sticky') {
        const r = section.getBoundingClientRect();
        // A short hold before the first step and after the last.
        const span = r.height - pin.offsetHeight;
        t = ((nav - r.top) / span - 0.08) / 0.84;
      } else {
        const r = el.getBoundingClientRect();
        t = (innerHeight * 0.62 - r.top) / r.height;
      }
      set(Math.min(1, Math.max(0, t)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <div className="ship">
      <ol ref={list} className="ship-steps" style={{ '--n': steps.length, '--t': 1 } as CSSProperties}>
        {steps.map((s, i) => (
          <li key={s.name} style={{ '--i': i } as CSSProperties}>
            <span className="ship-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <strong>{s.name}</strong>
            <p>{s.text}</p>
          </li>
        ))}
        <span className="ship-head" aria-hidden="true" />
      </ol>
    </div>
  );
}
