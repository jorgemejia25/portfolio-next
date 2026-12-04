'use client';

import { useEffect, useRef } from 'react';
import { LOOP_SECONDS } from '@/lib/presets';
import { Scrubber, useLoopClock } from './loop';

type Step = { name: string; text: string };

/** The five-step workflow as one 10-second loop: a playhead walks the steps, two seconds each. */
export function ShipLoop({ steps }: { steps: Step[] }) {
  const { ref, clock } = useLoopClock<HTMLDivElement>(0.6);
  const list = useRef<HTMLOListElement>(null);
  const per = LOOP_SECONDS / steps.length;

  useEffect(() => {
    const apply = (t: number) => {
      const el = list.current;
      if (!el) return;
      el.style.setProperty('--t', String(t / LOOP_SECONDS));
      const active = Math.min(steps.length - 1, Math.floor(t / per));
      el.querySelectorAll('li').forEach((li, i) => li.toggleAttribute('data-active', i === active));
    };
    apply(clock.t);
    return clock.onTick(apply);
  }, [clock, per, steps.length]);

  return (
    <div ref={ref} className="ship">
      <ol ref={list} className="ship-steps" style={{ '--n': steps.length } as React.CSSProperties}>
        {steps.map((s, i) => (
          <li key={s.name}>
            <span className="ship-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span className="meta ship-t">0:{String(i * per).padStart(2, '0')}</span>
            <strong>{s.name}</strong>
            <p>{s.text}</p>
          </li>
        ))}
        <span className="ship-head" aria-hidden="true" />
      </ol>
      <Scrubber clock={clock} label="Workflow loop" />
    </div>
  );
}
