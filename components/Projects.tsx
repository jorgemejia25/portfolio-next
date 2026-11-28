'use client';

import { useState, type CSSProperties } from 'react';
import { projects, type Project } from '@/lib/content';

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');
const coverStyle = (p: Project) => ({ '--c1': p.cover[0], '--c2': p.cover[1], '--c3': p.cover[2] }) as CSSProperties;

/** Browser window plus phone, both showing a typographic cover for the project (not a screenshot). */
function Devices({ p }: { p: Project }) {
  return (
    <div className="devices" style={coverStyle(p)} aria-hidden="true">
      <div className="browser">
        <div className="browser-bar">
          <i /><i /><i />
          <span>{host(p.url)}</span>
        </div>
        <div className="cover">
          <span className="cover-cat">{p.category}</span>
          <span className="cover-name">{p.name}</span>
        </div>
      </div>
      <div className="phone">
        <div className="phone-island" />
        <div className="cover cover-phone">
          <span className="app-icon">{p.name[0]}</span>
          <span className="app-name">{p.name}</span>
        </div>
      </div>
    </div>
  );
}

function Chevron({ up }: { up: boolean }) {
  return (
    <svg className="acc-chev" data-up={up || undefined} width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <path d="m4 8 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Projects() {
  const [open, setOpen] = useState(0);
  const active = projects[open];

  return (
    <div className="work-panel reveal">
      <ul className="acc">
        {projects.map((p, i) => {
          const isOpen = i === open;
          return (
            <li key={p.name} className="acc-item" data-open={isOpen || undefined}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`acc-${i}`} id={`acc-btn-${i}`} onClick={() => setOpen(i)}>
                  <span>{p.name}</span>
                  <Chevron up={isOpen} />
                </button>
              </h3>
              <div className="acc-body" id={`acc-${i}`} role="region" aria-labelledby={`acc-btn-${i}`} hidden={!isOpen}>
                <div className="acc-mobile-art"><Devices p={p} /></div>
                {p.award && <p className="acc-award"><span className="grad">{p.award}</span></p>}
                <p>{p.description}</p>
                <p className="acc-meta">{p.role} · {p.category} · {p.year}<br />{p.tags.join(', ')}</p>
                <a className="more" href={p.url} target="_blank" rel="noopener noreferrer">
                  Visit {host(p.url)}
                  <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="M1.5 1 6.5 6l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="work-art">
        <Devices key={active.name} p={active} />
      </div>
    </div>
  );
}
