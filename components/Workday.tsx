'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { Odo } from './Odo';

type Zone = { city: string; tz: string; std: number };

/** Standard-time offsets for the first render; the browser swaps in today's real ones. */
const ZONES: Zone[] = [
  { city: 'Guatemala City', tz: 'America/Guatemala', std: -6 },
  { city: 'Chicago', tz: 'America/Chicago', std: -6 },
  { city: 'New York', tz: 'America/New_York', std: -5 },
  { city: 'San Francisco', tz: 'America/Los_Angeles', std: -8 },
];
const START = 9;
const END = 18;
const HOME = -6;

function offsetNow(tz: string): number | null {
  try {
    const part = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' })
      .formatToParts(new Date()).find((p) => p.type === 'timeZoneName')?.value ?? '';
    const m = /GMT([+-]\d+)(?::(\d+))?/.exec(part);
    return m ? Number(m[1]) : 0;
  } catch {
    return null;
  }
}

const utc = (o: number) => `UTC${o < 0 ? '−' : '+'}${Math.abs(o)}`;
const working = (h: number) => h >= START && h < END;
const clock = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;

/**
 * Working hours (9 to 6, local) in four cities, laid on Guatemala City's clock: one dot per
 * hour, printed solid while that city is at work. The columns where Guatemala City and a city
 * overlap print in cobalt; a hairline marks the current hour in Guatemala City.
 */
export function Workday() {
  const [offsets, setOffsets] = useState(() => ZONES.map((z) => z.std));
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      setOffsets(ZONES.map((z) => offsetNow(z.tz) ?? z.std));
      const d = new Date();
      const h = (d.getUTCHours() + d.getUTCMinutes() / 60 + HOME + 24) % 24;
      setNow(h);
    };
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <figure className="workday" aria-labelledby="workday-h">
      <figcaption className="workday-head">
        <h3 id="workday-h">Same workday</h3>
        <p>Working hours, 9 to 6 local, on Guatemala City’s clock. Cobalt is shared time.</p>
      </figcaption>
      <div className="workday-grid" style={{ '--now': now ?? -1 } as CSSProperties}>
        <div className="workday-hours meta" aria-hidden="true">
          {[0, 6, 12, 18].map((h) => <span key={h} style={{ '--h': h } as CSSProperties}>{String(h).padStart(2, '0')}:00</span>)}
        </div>
        {ZONES.map((z, r) => {
          const shift = offsets[r] - offsets[0];
          let shared = 0;
          const cells = hours.map((h) => {
            const local = (h + shift + 24) % 24;
            const on = working(local);
            const both = on && working(h);
            if (both) shared++;
            return <i key={h} style={{ '--d': h * 18 } as CSSProperties} data-on={on || undefined} data-both={(r > 0 && both) || (r === 0 && on) || undefined} />;
          });
          return (
            <div key={z.city} className="workday-row">
              <p className="workday-city">
                <strong>{z.city}</strong>
                <span className="meta">{utc(offsets[r])}</span>
              </p>
              <div className="workday-cells" aria-hidden="true">{cells}</div>
              <p className="workday-shared meta">{r === 0 ? 'Home' : <><Odo value={String(shared)} fromZero /> h shared</>}</p>
            </div>
          );
        })}
        {now !== null && (
          <span className="workday-now" aria-hidden="true">
            <b className="meta">Now <Odo value={clock(now)} /></b>
          </span>
        )}
      </div>
    </figure>
  );
}
