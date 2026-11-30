'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { developText } from '@/lib/ascii';
import { PORTRAIT } from '@/lib/portrait';

const DEVELOP_MS = 1300;
const HOLD_MS = 700;

/**
 * Two-tone photo on the añil band. On first view the ASCII version develops from noise,
 * then dissolves into the photo. A toggle switches between them. Reduced motion: photo only.
 */
export function Portrait() {
  const ref = useRef<HTMLElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [ascii, setAscii] = useState(false);

  // Cleared in place: the unmount cleanup holds a reference to this same array.
  const clear = () => { timers.current.forEach(clearTimeout); timers.current.length = 0; };

  const develop = useCallback((then?: () => void) => {
    const pre = preRef.current;
    if (!pre) return;
    const start = performance.now();
    let seed = 0;
    const step = () => {
      const progress = (performance.now() - start) / DEVELOP_MS;
      pre.textContent = developText(PORTRAIT, progress, seed++);
      if (progress < 1) timers.current.push(setTimeout(step, 50));
      else if (then) timers.current.push(setTimeout(then, HOLD_MS));
    };
    step();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setAscii(true);
      develop(() => setAscii(false));
    }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    const pending = timers.current;
    return () => { io.disconnect(); pending.forEach(clearTimeout); };
  }, [develop]);

  function toggle() {
    clear();
    const next = !ascii;
    setAscii(next);
    if (next && !matchMedia('(prefers-reduced-motion: reduce)').matches) develop();
    else if (preRef.current) preRef.current.textContent = PORTRAIT;
  }

  return (
    <figure ref={ref} className="portrait band grain" data-ascii={ascii || undefined}>
      <div className="portrait-frame">
        <Image src="/jorge.jpg" alt="Jorge Mejía" width={720} height={931} sizes="(max-width: 960px) 92vw, 460px" />
        <pre ref={preRef} aria-hidden="true">{PORTRAIT}</pre>
      </div>
      <figcaption>
        <span className="mono">Guatemala City · 14.6N 90.5W</span>
        <button type="button" className="portrait-toggle mono" aria-pressed={ascii} onClick={toggle}>
          {ascii ? 'Show photo' : 'Show as ASCII'}
        </button>
      </figcaption>
    </figure>
  );
}
