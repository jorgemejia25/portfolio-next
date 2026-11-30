'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNow, workday } from './time';

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];
// Section ids in page order, each mapped to the nav item it belongs to.
const SECTIONS: [string, string][] = [
  ['about', '#about'], ['work', '#work'], ['process', '#process'],
  ['experience', '#experience'], ['toolkit', '#experience'], ['recognition', '#experience'], ['contact', '#contact'],
];

function shortStatus(open: string[], weekend: boolean, ready: boolean) {
  if (!ready) return 'Guatemala';
  if (open.length === 2) return 'NY & SF working';
  if (open.length === 1) return `${open[0] === 'New York' ? 'NY' : 'SF'} working`;
  return weekend ? 'Weekend' : 'After US hours';
}

export function TopBar({ email }: { email: string }) {
  const now = useNow();
  const { time, open, weekend } = workday(now);
  const [active, setActive] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  // Scroll spy: the last section whose top has passed 40% of the viewport is "current".
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const [id, href] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) current = href;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);

  // Slide the marker under the active link.
  const place = useCallback(() => {
    const mark = markRef.current, nav = navRef.current;
    if (!mark || !nav) return;
    const link = active ? nav.querySelector<HTMLElement>(`a[href="${active}"]`) : null;
    if (!link || getComputedStyle(nav).position === 'absolute') { mark.style.opacity = '0'; return; }
    mark.style.opacity = '1';
    mark.style.transform = `translateX(${link.offsetLeft}px)`;
    mark.style.width = `${link.offsetWidth}px`;
  }, [active]);
  useLayoutEffect(place, [place]);
  useEffect(() => {
    addEventListener('resize', place);
    document.fonts.ready.then(place);
    return () => removeEventListener('resize', place);
  }, [place]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [menu]);

  // Theme lives on <html data-theme>; CSS picks the icon, so no state or hydration flash.
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('jm-theme', next); } catch {}
  }

  const live = open.length > 0;
  return (
    <header className="top">
      <div className="wrap top-inner">
        <a href="#top" className="top-id">
          <span className="top-name">Jorge Mejía</span>
          <span className="top-role">Full stack engineer</span>
        </a>

        <nav ref={navRef} id="top-nav" className="top-nav" data-open={menu || undefined} aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? 'location' : undefined} onClick={() => setMenu(false)}>{n.label}</a>
          ))}
          <a className="top-nav-email" href={`mailto:${email}`}>Email me</a>
          <span ref={markRef} className="top-mark" aria-hidden="true" />
        </nav>

        <div className="top-end">
          <a className="chip" href="#contact" aria-label={`${time} in Guatemala. ${shortStatus(open, weekend, now !== null)}. Go to contact.`}>
            <i className="dot" data-on={live || undefined} aria-hidden="true" />
            <span className="mono">{time}</span>
            <span className="chip-status" aria-hidden="true">{shortStatus(open, weekend, now !== null)}</span>
          </a>
          <a className="btn btn-primary top-cta" href={`mailto:${email}`}>Email me</a>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle color theme">
            <svg className="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </svg>
            <svg className="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z" />
            </svg>
          </button>
          <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="top-nav" onClick={() => setMenu((m) => !m)}>
            {menu ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
