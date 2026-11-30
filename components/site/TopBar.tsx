'use client';

import { useNow, workday } from './time';

// Compact meter slice of the Guatemala day, in hours.
const FROM = 6;
const TO = 22;
const pct = (h: number) => `${((Math.min(TO, Math.max(FROM, h)) - FROM) / (TO - FROM)) * 100}%`;
const hh = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:00`;

function status(open: string[], weekend: boolean, ready: boolean) {
  if (!ready) return 'Guatemala City';
  if (open.length === 2) return 'New York & San Francisco are working';
  if (open.length === 1) return `${open[0]} is working`;
  return weekend ? 'Weekend in Guatemala' : 'Outside US hours';
}

export function TopBar({ email }: { email: string }) {
  const now = useNow();
  const { time, hour, bands, open, weekend } = workday(now);
  const live = open.length > 0;
  const summary = bands.map((b) => `${b.city} 9–5 is ${hh(b.start)}–${hh(b.end)} in Guatemala`).join('; ');

  // Theme lives on <html data-theme>; CSS picks the icon, so no state or hydration flash.
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('jm-theme', next); } catch {}
  }

  return (
    <header className="v3-top">
      <div className="v3-wrap v3-top-inner">
        <a href="#top" className="v3-top-id">
          <span className="v3-top-name">Jorge Mejía</span>
          <span className="v3-top-role">Full stack engineer</span>
        </a>

        <div className="v3-top-meter" data-live={live || undefined}>
          <span className="v3-top-clock v3-mono">{time}<span> GT</span></span>
          <span className="v3-top-track" role="img" aria-label={summary}>
            {bands.map((b, i) => (
              <span key={b.city} data-row={i} style={{ left: pct(b.start), width: `calc(${pct(b.end)} - ${pct(b.start)})` }} />
            ))}
            {hour !== null && <i style={{ left: pct(hour) }} />}
          </span>
          <span className="v3-top-status">{status(open, weekend, now !== null)}</span>
        </div>

        <div className="v3-top-end">
          <a className="v3-top-cta" href={`mailto:${email}`}>Email me</a>
          <button type="button" className="v3-icon-btn" onClick={toggle} aria-label="Toggle color theme">
            <svg className="v3-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </svg>
            <svg className="v3-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
