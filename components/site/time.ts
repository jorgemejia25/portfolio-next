import { useEffect, useState } from 'react';

export const HOME_ZONE = 'America/Guatemala';
export const US_ZONES = [
  { city: 'New York', zone: 'America/New_York', fallback: -5 },
  { city: 'San Francisco', zone: 'America/Los_Angeles', fallback: -8 },
] as const;

/** UTC offset of a zone at an instant, in hours (DST-aware). */
export function offset(zone: string, at: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    }).formatToParts(at).map((p) => [p.type, p.value]),
  );
  const local = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return Math.round((local - at.getTime()) / 60000) / 60;
}

/** Current instant, refreshed every 30 s. Null until mounted so SSR and hydration match. */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  return now;
}

/** Guatemala clock plus each US city's 9–5 expressed in Guatemala hours. */
export function workday(now: Date | null) {
  const home = now ? offset(HOME_ZONE, now) : -6;
  const time = now
    ? new Intl.DateTimeFormat('en-GB', { timeZone: HOME_ZONE, hour: '2-digit', minute: '2-digit' }).format(now)
    : '--:--';
  const [h, m] = time.split(':').map(Number);
  const hour = now ? h + m / 60 : null;
  const weekday = now ? new Intl.DateTimeFormat('en-US', { timeZone: HOME_ZONE, weekday: 'short' }).format(now) : null;
  const weekend = weekday === 'Sat' || weekday === 'Sun';
  const bands = US_ZONES.map(({ city, zone, fallback }) => {
    const shift = home - (now ? offset(zone, now) : fallback);
    return { city, start: 9 + shift, end: 17 + shift };
  });
  const open = hour === null || weekend ? [] : bands.filter((b) => hour >= b.start && hour < b.end).map((b) => b.city);
  return { time, hour, bands, open, weekend };
}
