'use client';

import { useCallback, useEffect, useRef } from 'react';
import { developText } from '@/lib/ascii';
import { PORTRAIT } from '@/lib/portrait';

const DEVELOP_MS = 1300;
const REPLAY_GAP_MS = 2500;

/**
 * ASCII portrait on the añil band. It is complete at rest, develops from noise the first
 * time it comes into view, and again on hover. Reduced motion keeps it still.
 */
export function Portrait() {
  const ref = useRef<HTMLElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastRun = useRef(-Infinity);

  const develop = useCallback(() => {
    const pre = preRef.current;
    if (!pre || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    if (start - lastRun.current < REPLAY_GAP_MS) return;
    lastRun.current = start;
    clearTimeout(timer.current);
    let seed = 0;
    const step = () => {
      const progress = (performance.now() - start) / DEVELOP_MS;
      pre.textContent = developText(PORTRAIT, progress, seed++);
      if (progress < 1) timer.current = setTimeout(step, 50);
    };
    step();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      develop();
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer.current); };
  }, [develop]);

  return (
    <figure ref={ref} className="portrait band grain" onPointerEnter={develop}>
      <div className="portrait-frame" role="img" aria-label="ASCII portrait of Jorge Mejía">
        <pre ref={preRef} aria-hidden="true">{PORTRAIT}</pre>
      </div>
      <figcaption className="mono">Guatemala City · 14.6N 90.5W</figcaption>
    </figure>
  );
}
