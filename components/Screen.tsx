'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from '@/lib/theme';

type Variant = 'bloom' | 'horizon';

// Cheap smooth value noise, so screen edges break up like ink instead of drawing a perfect arc.
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * A static halftone screen printed behind a section: dots (or lines) whose size follows a
 * gradient. Color, cell, angle and shape come from CSS (`color`, `--cell`, `--angle`,
 * `--ox`/`--oy`/`--reach`/`--squash` for a bloom, `--from` for a horizon, `--family: line`, `--peak` caps
 * the tone, `--edge` fades it out before the canvas edges).
 * `drift` (px) lets the screen slide that far against the scroll, for depth.
 * Drawn once per size; without JavaScript the section simply has no screen.
 */
export function Screen({ variant, className, drift }: { variant: Variant; className?: string; drift?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  // Colors come from CSS, so a theme change redraws the screen.
  const theme = useTheme();

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    let raf = 0;

    const draw = () => {
      const cs = getComputedStyle(c);
      const num = (name: string, d: number) => {
        const v = parseFloat(cs.getPropertyValue(name));
        return Number.isFinite(v) ? v : d;
      };
      const W = c.clientWidth, H = c.clientHeight;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = cs.color;

      const cell = num('--cell', 9);
      const ang = (num('--angle', 45) * Math.PI) / 180;
      const line = cs.getPropertyValue('--family').trim() === 'line';
      const ox = num('--ox', 1) * W, oy = num('--oy', 1) * H;
      const reach = num('--reach', 0.6) * W;
      const from = num('--from', 0.5);
      const grain = num('--grain', 260);
      const peak = num('--peak', 1);
      const squash = num('--squash', 1);
      const edge = num('--edge', 0);

      const value = (x: number, y: number) => {
        const n = noise(x / grain, y / grain) - 0.5;
        let v: number;
        if (variant === 'bloom') v = 1 - smooth(0, 1, Math.hypot(x - ox, (y - oy) * squash) / reach + n * 0.35);
        else v = smooth(from, 1, y / H + n * 0.12);
        v *= peak;
        if (edge > 0) v *= smooth(0, edge, x / W) * smooth(0, edge, 1 - x / W) * smooth(0, edge, y / H) * smooth(0, edge, 1 - y / H);
        return Math.min(1, Math.max(0, v));
      };

      const ca = Math.cos(ang), sa = Math.sin(ang);
      // Bounds of the canvas in the rotated grid's space.
      const corners = [[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => [x * ca + y * sa, -x * sa + y * ca]);
      const us = corners.map((p) => p[0]), ws = corners.map((p) => p[1]);
      const i0 = Math.floor(Math.min(...us) / cell) - 1, i1 = Math.ceil(Math.max(...us) / cell) + 1;
      const j0 = Math.floor(Math.min(...ws) / cell) - 1, j1 = Math.ceil(Math.max(...ws) / cell) + 1;

      ctx.beginPath();
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const u = (i + 0.5) * cell, w = (j + 0.5) * cell;
          const x = u * ca - w * sa, y = u * sa + w * ca;
          if (x < -cell || y < -cell || x > W + cell || y > H + cell) continue;
          const v = value(x, y);
          if (v < 0.02) continue;
          if (line) {
            // One segment per cell along the row; thickness carries the tone.
            const t = cell * v;
            const dx = ca * cell * 0.5, dy = sa * cell * 0.5, nx = -sa * t * 0.5, ny = ca * t * 0.5;
            ctx.moveTo(x - dx + nx, y - dy + ny);
            ctx.lineTo(x + dx + nx, y + dy + ny);
            ctx.lineTo(x + dx - nx, y + dy - ny);
            ctx.lineTo(x - dx - nx, y - dy - ny);
            ctx.closePath();
          } else {
            const r = cell * 0.56 * Math.sqrt(v);
            if (r < 0.4) continue;
            ctx.moveTo(x + r, y);
            ctx.arc(x, y, r, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    });
    ro.observe(c);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [variant, theme]);

  return <canvas ref={ref} className={`screen screen-${variant}${className ? ` ${className}` : ''}`} aria-hidden="true" data-drift={drift} />;
}
