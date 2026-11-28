'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { roles } from '@/lib/content';

/** Segmented control over the three roles. All panels render on the server; only the selected one is shown. */
export function Experience() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const jump = e.key === 'Home' ? 0 : e.key === 'End' ? roles.length - 1 : null;
    if (!step && jump === null) return;
    e.preventDefault();
    const next = jump ?? (active + step + roles.length) % roles.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="exp">
      <div className="seg" role="tablist" aria-label="Roles" onKeyDown={onKey}>
        <span className="seg-thumb" aria-hidden="true" style={{ transform: `translateX(${active * 100}%)`, width: `calc((100% - 8px) / ${roles.length})` }} />
        {roles.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${r.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {r.company}
          </button>
        ))}
      </div>

      {roles.map((r, i) => (
        <article key={r.id} id={`panel-${r.id}`} role="tabpanel" aria-labelledby={`tab-${r.id}`} hidden={i !== active} className="exp-panel">
          <header className="exp-head">
            <p className="eyebrow">{r.current ? 'Current role · ' : ''}{r.when}</p>
            <h3>{r.role}</h3>
            <p className="exp-where">{r.company} · {r.where}</p>
          </header>
          <dl className="exp-results">
            {r.results.map((x) => (
              <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>
            ))}
          </dl>
          <ul className="exp-points">
            {r.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
