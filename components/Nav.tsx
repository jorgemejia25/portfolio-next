'use client';

import { useEffect, useState } from 'react';
import { nav, EMAIL } from '@/lib/content';

// Desktop shows only the main three; the mobile menu lists every section.
const MINOR = new Set(['#highlights', '#toolkit']);

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Transparent over the hero, frosted once the page moves (as on apple.com).
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => innerWidth > 833 && setOpen(false);
    addEventListener('keydown', onKey);
    addEventListener('resize', onResize);
    return () => { removeEventListener('keydown', onKey); removeEventListener('resize', onResize); };
  }, [open]);

  // Theme lives on <html data-theme>; CSS swaps the icon, so there is no hydration flash.
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('jm-theme', next); } catch {}
  }

  return (
    <header className="nav" data-open={open || undefined} data-scrolled={scrolled || undefined}>
      <div className="nav-bar wrap">
        <a href="#top" className="nav-id" onClick={() => setOpen(false)}>Jorge Mejía</a>
        <nav aria-label="Sections" className="nav-links" id="nav-links">
          {nav.map((n) => <a key={n.href} href={n.href} data-minor={MINOR.has(n.href) || undefined} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <div className="nav-end">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
            <svg className="i-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z" /></svg>
            <svg className="i-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
          </button>
          <a className="btn btn-sm" href={`mailto:${EMAIL}`}>Email me</a>
          <button type="button" className="icon-btn nav-menu" aria-expanded={open} aria-controls="nav-links" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
