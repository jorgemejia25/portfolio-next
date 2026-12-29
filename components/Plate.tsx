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
};

/** A live halftone plate. Falls back to a still palette wash without WebGL. */
export function Plate({ preset: id, label, className, children, overlay, maskRef }: Props) {
  const theme = useTheme();
  const preset = PRESETS[id];
  const inks = useMemo(() => forTheme(preset, theme), [preset, theme]);
  const inksRef = useRef(inks);
  const active = useRef<Renderer | null>(null);
  const { ref, clock } = useLoopClock<HTMLDivElement>(preset.still);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let renderer: Renderer | null = null;
    let off = () => {};
    let version = 0;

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
      renderer.draw(clock.t);
      off = clock.onTick((t) => renderer?.draw(t));
      if (maskRef) void mask();
      else setLive(true);
    };
    const lost = (e: Event) => { e.preventDefault(); off(); renderer = null; active.current = null; setLive(false); };
    const ro = new ResizeObserver(() => {
      renderer?.resize();
      renderer?.draw(clock.t);
      if (maskRef) void mask();
    });

    el.addEventListener('webglcontextlost', lost);
    el.addEventListener('webglcontextrestored', start);
    start();
    ro.observe(el);
    return () => {
      version++;
      ro.disconnect();
      el.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('webglcontextrestored', start);
      off();
      renderer?.dispose();
      active.current = null;
    };
  }, [clock, preset, maskRef]);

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
      <div className="plate-frame">
        <div className="plate-art" role="img" aria-label={label}>
          <canvas ref={canvas} hidden={failed} />
          {failed && <p className="plate-note meta">Live plate needs WebGL. Showing its palette.</p>}
        </div>
        {overlay}
      </div>
      {children}
    </div>
  );
}
