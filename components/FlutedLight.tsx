'use client';

import { useEffect, useRef } from 'react';

/** Width of one glass rib in CSS pixels, and how many columns are drawn for it. */
const RIB = 48;
const COLS = 16;
/** How much wider than itself each rib sees. 1 would be flat glass. */
const BEND = 3.4;
/** Canvas height in pixels. The wave is soft, so the browser can stretch it. */
const ROWS = 320;

/** One column of the wave: page, deep colour, bright crest, then a quick fall back to the page. Takes six-digit hex colours. */
function makeColumn(deep: string, crest: string) {
  const c = document.createElement('canvas');
  c.width = 1;
  c.height = 256;
  const g = c.getContext('2d')!;
  const paint = (stops: [number, number][], colour: string) => {
    const l = g.createLinearGradient(0, 0, 0, 256);
    for (const [at, a] of stops) l.addColorStop(at, colour + Math.round(a * 255).toString(16).padStart(2, '0'));
    g.fillStyle = l;
    g.fillRect(0, 0, 1, 256);
  };
  paint([[0, 0], [0.25, 0.16], [0.5, 0.62], [0.72, 1], [0.86, 0.7], [1, 0]], deep);
  paint([[0.5, 0], [0.74, 0.95], [0.9, 0]], crest);
  return c;
}

/** The header's background: a slow wave of light behind fluted glass. Decoration only. */
export function FlutedLight() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let column: HTMLCanvasElement;
    let width = 0;
    let frame = 0;
    let visible = true;
    const start = performance.now();
    // Pointer position in the hero, 0 to 1, and how strongly it pulls the wave.
    const aim = { x: 0.5, y: 0.5, pull: 0 };
    const at = { ...aim };

    const draw = (now: number) => {
      const t = still.matches ? 6 : 6 + (now - start) / 1000;
      const grow = still.matches ? 1 : 1 - Math.pow(1 - Math.min(1, (now - start) / 1600), 4);
      for (const k of ['x', 'y', 'pull'] as const) at[k] += (aim[k] - at[k]) * 0.05;
      ctx.clearRect(0, 0, canvas.width, ROWS);
      const span = Math.max(width, 720);
      for (let i = 0; i < canvas.width; i++) {
        const rib = Math.floor(i / COLS);
        const local = (i % COLS + 0.5) / COLS - 0.5;
        const px = (rib + 0.5 + local * BEND) * RIB;
        const x = px / span;
        let y = 0.5 + 0.2 * Math.sin(x * 4.2 - t * 0.22) + 0.07 * Math.sin(x * 9 + t * 0.31);
        const near = (px / width - at.x) / 0.22;
        y += (at.y - y) * 0.5 * at.pull * Math.exp(-near * near);
        const h = (0.62 + 0.18 * Math.sin(x * 3 + t * 0.17)) * grow;
        ctx.drawImage(column, i, (y - h * 0.62) * ROWS, 1, h * ROWS);
      }
    };
    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw(performance.now());
      else if (visible) frame = requestAnimationFrame(loop);
    };
    const ink = () => {
      const css = getComputedStyle(hero);
      column = makeColumn(css.getPropertyValue('--deep').trim(), css.getPropertyValue('--crest').trim());
      run();
    };
    const size = () => {
      width = hero.clientWidth;
      const ribs = Math.ceil(width / RIB);
      canvas.width = ribs * COLS;
      canvas.height = ROWS;
      canvas.style.width = `${ribs * RIB}px`;
      if (column) draw(performance.now());
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      aim.x = (e.clientX - r.left) / width;
      aim.y = (e.clientY - r.top) / r.height;
      aim.pull = 1;
    };
    const leave = () => { aim.pull = 0; };

    size();
    ink();
    const resize = new ResizeObserver(size);
    resize.observe(hero);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    seen.observe(hero);
    const theme = new MutationObserver(ink);
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    still.addEventListener('change', run);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      still.removeEventListener('change', run);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <canvas ref={ref} className="flute" aria-hidden="true" />;
}
