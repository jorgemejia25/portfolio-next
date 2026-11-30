'use client';

import { useState } from 'react';
import { CASES } from '@/lib/cases';
import { Plate } from './Plate';

const pad = (n: number) => String(n).padStart(2, '0');

/** Hero plate: previews a case on hover or focus of its index link; the link jumps to the case. */
export function HeroCases() {
  const [index, setIndex] = useState(0);
  const c = CASES[index];
  return (
    <div className="hero-cases">
      <div className="hero-plate band grain">
        <p className="hero-plate-top mono">
          <span>{pad(index + 1)} / {pad(CASES.length)} · {c.sector} · {c.when}</span>
          {c.href
            ? <a href={c.href} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>
            : <a href={`#case-${c.id}`}>Read case <span aria-hidden="true">↓</span></a>}
        </p>
        <Plate kind={c.art} />
        <div>
          <p className="hero-plate-name"><a href={`#case-${c.id}`}>{c.name}</a></p>
          <p className="hero-plate-sub">{c.role} · {c.results[0].value} {c.results[0].label}</p>
        </div>
      </div>
      <nav className="hero-index" aria-label="Case files">
        {CASES.map((x, i) => (
          <a
            key={x.id}
            href={`#case-${x.id}`}
            aria-current={i === index ? 'true' : undefined}
            onPointerEnter={() => setIndex(i)}
            onFocus={() => setIndex(i)}
          >
            <span className="mono">{pad(i + 1)}</span>{x.name}
          </a>
        ))}
      </nav>
    </div>
  );
}
