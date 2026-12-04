'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { PRESETS, type PresetId } from '@/lib/presets';
import { drawMask } from './halftone/mask';
import { createRenderer, type Renderer } from './halftone/renderer';
import { Crop } from './Marks';
import { Scrubber, useLoopClock } from './loop';

type Props = {
  preset: PresetId;
  /** Accessible description of what the plate shows. */
  label: string;
  className?: string;
  /** Extra content between the plate and its scrubber, such as a slug line. */
  children?: ReactNode;
  /** Real content laid over the plate (outside the image role), such as the page title. */
  overlay?: ReactNode;
  /** Text the screen prints brighter, read from the live layout. */
  maskRef?: RefObject<HTMLElement | null>;
  /** Printer's crop marks at the plate corners. */
  crop?: boolean;
};

/** A live halftone plate with its scrubber. Falls back to a still palette wash without WebGL. */
export function Plate({ preset: id, label, className, children, overlay, maskRef, crop }: Props) {
  const preset = PRESETS[id];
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
      renderer = createRenderer(el, preset);
      if (!renderer) { setFailed(true); return; }
      renderer.draw(clock.t);
      off = clock.onTick((t) => renderer?.draw(t));
      if (maskRef) void mask();
      else setLive(true);
    };
    const lost = (e: Event) => { e.preventDefault(); off(); renderer = null; setLive(false); };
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
    };
  }, [clock, preset, maskRef]);

  return (
    <div
      ref={ref}
      className={`plate${className ? ` ${className}` : ''}`}
      data-failed={failed || undefined}
      data-live={live || undefined}
    >
      <div className="plate-frame">
        <div className="plate-art" role="img" aria-label={label}>
          <canvas ref={canvas} />
          {failed && <p className="plate-note meta">Live plate needs WebGL. Showing its palette.</p>}
        </div>
        {overlay}
        {crop && <Crop />}
      </div>
      {children}
      <Scrubber clock={clock} label={`${preset.name} loop`} />
    </div>
  );
}
