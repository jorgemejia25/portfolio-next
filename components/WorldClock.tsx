'use client';

import { HOME_ZONE, US_ZONES, useNow, workday } from '@/lib/time';

const CITIES = [{ city: 'Guatemala City', zone: HOME_ZONE }, ...US_ZONES.map(({ city, zone }) => ({ city, zone }))];

// Meter covers 6:00–22:00 in Guatemala time.
const FROM = 6;
const TO = 22;
const pct = (h: number) => ((Math.min(TO, Math.max(FROM, h)) - FROM) / (TO - FROM)) * 100;
const hh = (h: number) => `${Math.floor(h)}:00`;

function local(zone: string, now: Date | null) {
  if (!now) return { time: '--:--', open: false };
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', weekday: 'short' })
      .formatToParts(now).map((p) => [p.type, p.value]),
  );
  const h = Number(parts.hour);
  const weekday = parts.weekday !== 'Sat' && parts.weekday !== 'Sun';
  return { time: `${parts.hour}:${parts.minute}`, open: weekday && h >= 9 && h < 17 };
}

/** Apple-style world clock widget: three cities, who is at work now, and the shared hours on one bar. */
export function WorldClock() {
  const now = useNow();
  const { hour, bands } = workday(now);
  const summary = bands.map((b) => `${b.city} 9 to 5 is ${hh(b.start)} to ${hh(b.end)} in Guatemala`).join('. ');

  return (
    <div className="clock">
      <ul className="clock-rows">
        {CITIES.map(({ city, zone }) => {
          const t = local(zone, now);
          return (
            <li key={city}>
              <span className="clock-label">
                <span className="clock-city">{city}</span>
                <span className="clock-state" data-open={t.open || undefined}>{now ? (t.open ? 'Working now' : 'Off hours') : '\u00a0'}</span>
              </span>
              <span className="clock-time">{t.time}</span>
            </li>
          );
        })}
      </ul>
      <div className="clock-meter" role="img" aria-label={summary}>
        {bands.map((b, i) => (
          <span key={b.city} className="clock-band" data-row={i} style={{ left: `${pct(b.start)}%`, width: `${pct(b.end) - pct(b.start)}%` }}>
            <em>{b.city}</em>
          </span>
        ))}
        {hour !== null && <i className="clock-now" style={{ left: `${pct(hour)}%` }} />}
      </div>
      <div className="clock-axis" aria-hidden="true"><span>6:00</span><span>14:00</span><span>22:00</span></div>
      <p className="clock-cap">US business hours, shown in Guatemala time</p>
    </div>
  );
}
