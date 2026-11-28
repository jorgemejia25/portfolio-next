'use client';

import { useEffect, useState } from 'react';
import { AXIS, ENTRIES } from '@/lib/log';

const x = (t: number) => `${((t - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;
const LANE_ROW: Record<string, number> = { Roles: 0, Products: 1, Recognition: 3, Education: 4 };

/** Sticky strip inside the ship log: which entry you are reading, and where it sits in time. */
export function Minimap() {
  const [active, setActive] = useState(ENTRIES[0].id);

  useEffect(() => {
    const nodes = ENTRIES.map((e) => document.getElementById(`e-${e.id}`)).filter(Boolean) as HTMLElement[];
    // A thin band a third of the way down the viewport decides the "current" entry.
    const io = new IntersectionObserver(
      (records) => {
        for (const r of records) if (r.isIntersecting) setActive(r.target.id.slice(2));
      },
      { rootMargin: '-30% 0px -65% 0px' },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const index = ENTRIES.findIndex((e) => e.id === active);
  const entry = ENTRIES[index];

  return (
    <div className="v3-mini" aria-hidden="true">
      <div className="v3-mini-inner">
        <p className="v3-mini-label">
          <span className="v3-mono">{String(index + 1).padStart(2, '0')}/{String(ENTRIES.length).padStart(2, '0')}</span>
          <span className="v3-mini-title">{entry.title}</span>
          <span className="v3-mini-when v3-mono">{entry.when}</span>
        </p>
        <div className="v3-mini-track">
          {ENTRIES.map((e) => (
            <a
              key={e.id}
              href={`#e-${e.id}`}
              tabIndex={-1}
              data-on={e.id === active || undefined}
              data-point={e.span.precision === 'point' || undefined}
              style={{
                left: x(e.span.start),
                width: e.span.precision === 'point' ? undefined : `calc(${x(e.span.end)} - ${x(e.span.start)})`,
                top: `${(LANE_ROW[e.span.lane] + e.span.row) * 5}px`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
