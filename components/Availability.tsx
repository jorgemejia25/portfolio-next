'use client';

import { useNow, workday } from '@/lib/time';

/** Live Guatemala clock and whether US business hours are open right now. */
export function Availability() {
  const now = useNow();
  const { time, open, weekend } = workday(now);
  const status = !now
    ? 'Overlaps US Central time'
    : open.length === 2 ? 'New York and San Francisco are working'
    : open.length === 1 ? `${open[0]} is working`
    : weekend ? 'Weekend in Guatemala' : 'Outside US business hours';

  return (
    <p className="avail" data-live={open.length > 0 || undefined}>
      <span className="avail-dot" aria-hidden="true" />
      <span className="avail-time">{time}</span>
      <span>in Guatemala City · {status}</span>
    </p>
  );
}
