'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { PRESETS, forTheme, type PresetId } from '@/lib/presets';
import { useTheme } from '@/lib/theme';
import { drawMask } from './halftone/mask';
import { createRenderer, type Renderer } from './halftone/renderer';
import { useLoopClock } from './loop';

type Props = {
  preset: PresetId;
  /** Accessible description of what the plate shows. */
  label: string;
  className?: string;
  /** Extra content under the plate, such as a slug line. */
  children?: ReactNode;
  /** Real content laid over the plate (outside the image role), such as the page title. */
  overlay?: ReactNode;
  /** Text the screen prints brighter, read from the live layout. */
  maskRef?: RefObject<HTMLElement | null>;
  /** A printer's loupe that follows the pointer and rests at `loupe.park` (fractions) otherwise. */
  loupe?: { park: [number, number] };
};

const LOUPE_R = 76;
const LOUPE_MIN_W = 720;

/** A live halftone plate. Falls back to a still palette wash without WebGL. */
export function Plate({ preset: id, label, className, children, overlay, maskRef, loupe }: Props) {
  const theme = useTheme();
  const preset = PRESETS[id];
  const inks = useMemo(() => forTheme(preset, theme), [preset, theme]);
  const inksRef = useRef(inks);
  const active = useRef<Renderer | null>(null);
  const { ref, clock } = useLoopClock<HTMLDivElement>(preset.still);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const [failed, setFailed] = useState(false);
  const [live, setLive] = useState(false);
  const hasLoupe = Boolean(loupe);
  const parkX = loupe?.park[0];
  const parkY = loupe?.park[1];

  useEffect(() => {
    const el = canvas.current;
    const box = frame.current;
    if (!el || !box) return;
    let renderer: Renderer | null = null;
    let off = () => {};
    let version = 0;
    let raf = 0;
    let hover = false;
    const pos = { x: 0, y: 0 };

    const redraw = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; renderer?.draw(clock.t); });
    };
    const placeLens = () => {
      if (parkX === undefined || parkY === undefined || !renderer) return;
      // On a narrow plate the parked loupe would sit on the name, so it only shows where touched.
      const shown = hover || el.clientWidth >= LOUPE_MIN_W;
      if (!hover) { pos.x = el.clientWidth * parkX; pos.y = el.clientHeight * parkY; }
      renderer.setLens(pos.x, pos.y, shown ? LOUPE_R : 0);
      const t = tag.current;
      if (t) {
        const d = LOUPE_R * 0.72;
        const x = Math.min(pos.x + d, el.clientWidth - t.offsetWidth - 8);
        const y = Math.max(8, pos.y - d - t.offsetHeight);
        t.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
        t.style.visibility = shown ? '' : 'hidden';
      }
      redraw();
    };
    const mask = async () => {
      const src = maskRef?.current;
      if (!src || !renderer) return;
      const v = ++version;
      const img = await drawMask(src, el);
      if (v !== version || !renderer) return;
      renderer.setMask(img);
      renderer.draw(clock.t);
      setLive(true);
    };
    const start = () => {
      renderer = createRenderer(el, inksRef.current);
      active.current = renderer;
      if (!renderer) { setFailed(true); return; }
      placeLens();
      renderer.draw(clock.t);
      off = clock.onTick((t) => renderer?.draw(t));
      if (maskRef) void mask();
      else setLive(true);
    };
    const lost = (e: Event) => { e.preventDefault(); off(); renderer = null; active.current = null; setLive(false); };
    const ro = new ResizeObserver(() => {
      renderer?.resize();
      placeLens();
      renderer?.draw(clock.t);
      if (maskRef) void mask();
    });
    // The loupe follows a mouse or pen; a touch moves it where the finger lands.
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && e.type === 'pointermove') return;
      const r = el.getBoundingClientRect();
      pos.x = e.clientX - r.left;
      pos.y = e.clientY - r.top;
      hover = true;
      placeLens();
    };
    const leave = () => { hover = false; placeLens(); };

    el.addEventListener('webglcontextlost', lost);
    el.addEventListener('webglcontextrestored', start);
    if (hasLoupe) {
      box.addEventListener('pointermove', move);
      box.addEventListener('pointerdown', move);
      box.addEventListener('pointerleave', leave);
    }
    start();
    ro.observe(el);
    return () => {
      version++;
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('webglcontextrestored', start);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerdown', move);
      box.removeEventListener('pointerleave', leave);
      off();
      renderer?.dispose();
      active.current = null;
    };
  }, [clock, preset, maskRef, hasLoupe, parkX, parkY]);

  // A theme change swaps the inks on the running plate.
  useEffect(() => {
    inksRef.current = inks;
    const r = active.current;
    if (r) { r.setInks(inks); r.draw(clock.t); }
  }, [inks, clock]);

  return (
    <div
      ref={ref}
      className={`plate${className ? ` ${className}` : ''}`}
      data-failed={failed || undefined}
      data-live={live || undefined}
    >
      <div ref={frame} className="plate-frame" data-loupe={hasLoupe || undefined}>
        <div className="plate-art" role="img" aria-label={label}>
          <canvas ref={canvas} />
          {failed && <p className="plate-note meta">Live plate needs WebGL. Showing its palette.</p>}
        </div>
        {overlay}
        {loupe && <span ref={tag} className="loupe-tag meta" aria-hidden="true">2.6×</span>}
      </div>
      {children}
    </div>
  );
}
