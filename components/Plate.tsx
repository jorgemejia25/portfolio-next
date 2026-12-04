'use client';

import { useEffect, useRef, useState } from 'react';
import { PRESETS, type PresetId } from '@/lib/presets';
import { createRenderer, type Renderer } from './halftone/renderer';
import { Scrubber, useLoopClock } from './loop';

type Props = {
  preset: PresetId;
  /** Accessible description of what the plate shows. */
  label: string;
  className?: string;
  /** Extra content between the plate and its scrubber, such as spec rows. */
  children?: React.ReactNode;
};

/** A live halftone plate with its scrubber. Falls back to a still palette wash without WebGL. */
export function Plate({ preset: id, label, className, children }: Props) {
  const preset = PRESETS[id];
  const { ref, clock } = useLoopClock<HTMLDivElement>(preset.still);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let renderer: Renderer | null = null;
    let off = () => {};
    const start = () => {
      renderer = createRenderer(el, preset);
      if (!renderer) { setFailed(true); return; }
      renderer.draw(clock.t);
      off = clock.onTick((t) => renderer?.draw(t));
    };
    const lost = (e: Event) => { e.preventDefault(); off(); renderer = null; };
    const ro = new ResizeObserver(() => { renderer?.resize(); renderer?.draw(clock.t); });
    el.addEventListener('webglcontextlost', lost);
    el.addEventListener('webglcontextrestored', start);
    start();
    ro.observe(el);
    return () => {
      ro.disconnect();
      el.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('webglcontextrestored', start);
      off();
      renderer?.dispose();
    };
  }, [clock, preset]);

  return (
    <div ref={ref} className={`plate${className ? ` ${className}` : ''}`} data-failed={failed || undefined}>
      <div className="plate-art" role="img" aria-label={label}>
        <canvas ref={canvas} />
        {failed && <p className="plate-note meta">Live plate needs WebGL. Showing its palette.</p>}
      </div>
      {children}
      <Scrubber clock={clock} label={`${preset.name} loop`} />
    </div>
  );
}
