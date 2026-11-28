'use client';

export function DemoHeader() {
  // Theme lives on <html data-theme>; CSS picks the icon, so no state or hydration flash.
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('jm-theme', next); } catch {}
  }
  return (
    <header className="v3-header">
      <div className="v3-wrap v3-header-inner">
        <a href="#top" className="v3-brand" aria-label="Jorge Mejía, back to top">JM</a>
        <nav aria-label="Sections" className="v3-nav">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className="v3-icon-btn" onClick={toggle} aria-label="Toggle color theme">
          <svg className="v3-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </svg>
          <svg className="v3-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z" />
          </svg>
        </button>
      </div>
    </header>
  );
}
