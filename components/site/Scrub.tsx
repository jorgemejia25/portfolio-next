'use client';

import { useRef, useState, type ReactNode, type PointerEvent } from 'react';
import { AXIS } from '@/lib/log';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Reading cursor for the timeline: a hairline with the month under the pointer. */
export function Scrub({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState<{ left: number; label: string } | null>(null);

  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse') return;
    const axis = ref.current?.querySelector<HTMLElement>('.v3-sl-axis');
    if (!axis || !ref.current) return;
    const box = axis.getBoundingClientRect();
    const f = (e.clientX - box.left) / box.width;
    if (f < 0 || f > 1) { setAt(null); return; }
    const t = AXIS.from + f * (AXIS.to - AXIS.from);
    const year = Math.floor(t);
    const month = Math.min(11, Math.floor((t - year) * 12));
    setAt({ left: e.clientX - ref.current.getBoundingClientRect().left, label: `${MONTHS[month]} ${year}` });
  }

  return (
    <div ref={ref} className="v3-scrub" onPointerMove={move} onPointerLeave={() => setAt(null)}>
      {children}
      {at && (
        <span className="v3-scrub-line" style={{ left: at.left }} aria-hidden="true">
          <span className="v3-mono">{at.label}</span>
        </span>
      )}
    </div>
  );
}
