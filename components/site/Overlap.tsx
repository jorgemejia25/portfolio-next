'use client';

import { useNow, workday } from './time';
import { Flap } from './Flap';

const FROM = 6;
const TO = 22;
const pct = (h: number) => `${((Math.min(TO, Math.max(FROM, h)) - FROM) / (TO - FROM)) * 100}%`;
const hh = (h: number) => {
  const whole = Math.floor(h), minutes = Math.round((h - whole) * 60);
  return `${String(whole).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

export function statusLine(open: string[], weekend: boolean, ready: boolean) {
  if (!ready) return 'Guatemala City';
  if (open.length === 2) return 'New York and San Francisco are working';
  if (open.length === 1) return `${open[0]} is working`;
  return weekend ? 'Weekend in Guatemala' : 'Outside US working hours';
}

/** Full-size overlap band for the contact section: US 9–5 shown in Guatemala time. */
export function Overlap() {
  const now = useNow();
  const { hour, bands, open, weekend } = workday(now);
  return (
    <div className="ov">
      <div className="ov-clocks">
        <p><span>Guatemala</span><Flap zone="America/Guatemala" label="Time in Guatemala" /></p>
        <p><span>New York</span><Flap zone="America/New_York" label="Time in New York" /></p>
        <p><span>San Francisco</span><Flap zone="America/Los_Angeles" label="Time in San Francisco" /></p>
      </div>
      <div className="ov-chart" role="img" aria-label={bands.map((b) => `${b.city} 9 to 5 is ${hh(b.start)} to ${hh(b.end)} in Guatemala`).join('. ')}>
        <span className="ov-lab" />
        <div className="ov-axis" aria-hidden="true">
          {[6, 10, 14, 18, 22].map((h) => <span key={h} style={{ left: pct(h) }}>{String(h).padStart(2, '0')}</span>)}
        </div>
        {bands.map((b) => (
          <div className="ov-row" key={b.city}>
            <span className="ov-lab">{b.city}</span>
            <div className="ov-track">
              <b style={{ left: pct(b.start), width: `calc(${pct(b.end)} - ${pct(b.start)})` }}>{hh(b.start)}–{hh(b.end)}</b>
              {hour !== null && <i style={{ left: pct(hour) }} />}
            </div>
          </div>
        ))}
      </div>
      <p className="ov-status" aria-live="polite">
        <i className="dot" data-on={open.length > 0 || undefined} />
        {statusLine(open, weekend, now !== null)}
      </p>
    </div>
  );
}
