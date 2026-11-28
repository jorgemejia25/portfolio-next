'use client';

import { useNow, workday } from './time';

// Visible slice of the Guatemala day, in hours.
const FROM = 6;
const TO = 22;
const pct = (h: number) => `${((Math.min(TO, Math.max(FROM, h)) - FROM) / (TO - FROM)) * 100}%`;
const hh = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:00`;

export function Overlap() {
  const { time, hour, bands } = workday(useNow());
  return (
    <figure className="v3-overlap" aria-label="Working-hours overlap between Guatemala City and the US">
      <p className="v3-overlap-now"><span className="v3-mono">{time}</span> in Guatemala City</p>
      <div className="v3-track" aria-hidden="true">
        {bands.map((b, i) => (
          <span key={b.city} className="v3-band" data-row={i} style={{ left: pct(b.start), width: `calc(${pct(b.end)} - ${pct(b.start)})` }} />
        ))}
        {hour !== null && <span className="v3-now" style={{ left: pct(hour) }} />}
      </div>
      <figcaption className="v3-overlap-legend">
        {bands.map((b, i) => (
          <span key={b.city} data-row={i}>{b.city} 9–5 <span className="v3-mono">= {hh(b.start)}–{hh(b.end)}</span> here</span>
        ))}
      </figcaption>
    </figure>
  );
}
