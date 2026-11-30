'use client';

import { useNow } from './time';

const format = (zone: string, now: Date) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(now);

/** Split-flap clock: each digit is its own tile and re-mounts (and flips) when it changes. */
export function Flap({ zone, label }: { zone: string; label?: string }) {
  const now = useNow();
  const time = now ? format(zone, now) : '--:--';
  return (
    <span className="flap" role="img" aria-label={label ? `${label}: ${time}` : time}>
      {time.split('').map((char, i) =>
        char === ':'
          ? <i key={i} aria-hidden="true">:</i>
          : <b key={`${i}-${char}`} aria-hidden="true" style={{ animationDelay: `${i * 60}ms` }}>{char}</b>,
      )}
    </span>
  );
}
