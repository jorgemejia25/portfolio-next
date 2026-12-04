'use client';

import { useEffect, useRef, useState } from 'react';
import { LOOP_SECONDS } from '@/lib/presets';

type Tick = (t: number) => void;

/**
 * A seamless loop that only runs while its element is on screen and the tab is visible.
 * Reduced motion holds it on a still frame.
 */
export class LoopClock {
  t: number;
  playing = true;
  private visible = false;
  private raf = 0;
  private last = 0;
  private ticks = new Set<Tick>();

  constructor(start: number) {
    this.t = start;
  }

  onTick(fn: Tick) { this.ticks.add(fn); return () => { this.ticks.delete(fn); }; }

  setVisible(v: boolean) { this.visible = v; this.sync(); }
  setPlaying(p: boolean) { this.playing = p; this.sync(); }
  emit() { this.ticks.forEach((fn) => fn(this.t)); }

  sync = () => {
    const run = this.playing && this.visible && !document.hidden;
    if (run && !this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    } else if (!run && this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  };

  private frame = (now: number) => {
    this.t = (this.t + Math.min(now - this.last, 100) / 1000) % LOOP_SECONDS;
    this.last = now;
    this.emit();
    this.raf = requestAnimationFrame(this.frame);
  };

  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
}

/** Creates a clock bound to an element's visibility; honors reduced motion. */
export function useLoopClock<T extends HTMLElement>(start: number) {
  const ref = useRef<T>(null);
  const [clock] = useState(() => new LoopClock(start));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) clock.setPlaying(false);
    const io = new IntersectionObserver(([e]) => clock.setVisible(e.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    document.addEventListener('visibilitychange', clock.sync);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', clock.sync);
      clock.stop();
    };
  }, [clock]);

  return { ref, clock };
}
