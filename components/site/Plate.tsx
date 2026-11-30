'use client';

import { useEffect, useRef } from 'react';
import { PLATE_ROWS, plateFrame, type PlateKind } from '@/lib/ascii';

const DEVELOP_MS = 1200;
const FRAME_MS = 60;

/** Width of one monospace cell at `size` px, using the font the layer actually renders with. */
export function cellWidth(layer: HTMLElement, size: number) {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return size * 0.6;
  context.font = `${size}px ${getComputedStyle(layer).fontFamily}`;
  return context.measureText('M').width || size * 0.6;
}

/**
 * A case plate: ASCII art that develops from noise each time it comes into view,
 * animates only while on screen, and stays still for reduced motion.
 */
export function Plate({ kind }: { kind: PlateKind }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const [bgLayer, fgLayer] = Array.from(element.querySelectorAll('pre'));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let cols = 0, t = 0, seed = 0, developFrom = -1, visible = false, disposed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const measure = () => {
      // Rows are fixed by the frame equations; the font scales to fill the plate's height.
      const size = Math.max(5, Math.min(14, element.clientHeight / (PLATE_ROWS * 1.05)));
      element.style.setProperty('--plate-size', `${size}px`);
      cols = Math.min(300, Math.ceil(element.clientWidth / cellWidth(bgLayer, size)));
    };
    const draw = () => {
      if (!cols || disposed) return;
      const progress = developFrom < 0 ? 1 : (performance.now() - developFrom) / DEVELOP_MS;
      const { bg, fg } = plateFrame(kind, t, cols, progress, seed);
      bgLayer.textContent = bg;
      fgLayer.textContent = fg;
      if (progress >= 1) developFrom = -1;
    };
    const loop = () => {
      if (!visible || document.hidden || disposed || reduced.matches) return;
      t++; seed++;
      draw();
      timer = setTimeout(loop, FRAME_MS);
    };
    const resume = () => {
      clearTimeout(timer);
      draw();
      if (visible && !document.hidden && !reduced.matches) timer = setTimeout(loop, FRAME_MS);
    };

    const io = new IntersectionObserver(([entry]) => {
      const entering = entry.isIntersecting && !visible;
      visible = entry.isIntersecting;
      // Develop on the way in; on the way out, settle on the finished frame so the plate rests complete.
      developFrom = entering && !reduced.matches ? performance.now() : -1;
      resume();
    });
    const ro = new ResizeObserver(() => { measure(); draw(); });
    document.fonts.ready.then(() => {
      if (disposed) return;
      measure();
      draw();
      io.observe(element);
      ro.observe(element);
    });
    document.addEventListener('visibilitychange', resume);
    reduced.addEventListener('change', resume);
    return () => {
      disposed = true;
      clearTimeout(timer);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', resume);
      reduced.removeEventListener('change', resume);
    };
  }, [kind]);

  return (
    <div ref={ref} className="plate" aria-hidden="true">
      <pre className="plate-bg" />
      <pre className="plate-fg" />
    </div>
  );
}
