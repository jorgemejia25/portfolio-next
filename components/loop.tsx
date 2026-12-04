'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Icon } from './Icon';
import { LOOP_SECONDS } from '@/lib/presets';

type Tick = (t: number) => void;

/**
 * A 10-second loop that only runs while its element is on screen, the tab is visible
 * and the visitor has not paused it. Reduced motion starts it paused on a still frame.
 */
export class LoopClock {
  t: number;
  playing = true;
  private visible = false;
  private raf = 0;
  private last = 0;
  private ticks = new Set<Tick>();
  private states = new Set<() => void>();

  constructor(start: number) {
    this.t = start;
  }

  onTick(fn: Tick) { this.ticks.add(fn); return () => { this.ticks.delete(fn); }; }
  subscribe = (fn: () => void) => { this.states.add(fn); return () => { this.states.delete(fn); }; };
  getPlaying = () => this.playing;

  setVisible(v: boolean) { this.visible = v; this.sync(); }
  setPlaying(p: boolean) { this.playing = p; this.sync(); this.states.forEach((fn) => fn()); }
  toggle() { this.setPlaying(!this.playing); }
  seek(t: number) { this.t = ((t % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS; this.emit(); }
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

const stamp = (t: number) => `0:${t.toFixed(1).padStart(4, '0')}`;

/** Play/pause plus a scrub bar with timecodes, as on the specimen card. */
export function Scrubber({ clock, label }: { clock: LoopClock; label: string }) {
  const playing = useSyncExternalStore(clock.subscribe, clock.getPlaying, () => true);
  const range = useRef<HTMLInputElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const resume = useRef(false);

  useEffect(() => clock.onTick((t) => {
    const r = range.current;
    if (r) {
      r.value = String(t);
      r.style.setProperty('--p', `${(t / LOOP_SECONDS) * 100}%`);
      r.setAttribute('aria-valuetext', `${stamp(t)} of 0:10`);
    }
    if (time.current) time.current.textContent = stamp(t);
  }), [clock]);

  return (
    <div className="scrub">
      <div className="scrub-row">
        <button
          type="button"
          className="scrub-btn"
          aria-label={playing ? `Pause ${label}` : `Play ${label}`}
          onClick={() => clock.toggle()}
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <input
          ref={range}
          type="range"
          min={0}
          max={LOOP_SECONDS}
          step={0.1}
          defaultValue={clock.t}
          aria-label={`${label} position`}
          onPointerDown={() => { resume.current = clock.playing; clock.setPlaying(false); }}
          onPointerUp={() => { if (resume.current) clock.setPlaying(true); resume.current = false; }}
          onInput={(e) => clock.seek(Number(e.currentTarget.value))}
          style={{ '--p': `${(clock.t / LOOP_SECONDS) * 100}%` } as React.CSSProperties}
        />
      </div>
      <p className="scrub-times meta" aria-hidden="true">
        <span ref={time}>{stamp(clock.t)}</span>
        <span>0:10</span>
      </p>
    </div>
  );
}
