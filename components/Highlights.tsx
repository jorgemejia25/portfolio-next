'use client';

import { useRef, useState } from 'react';
import { highlights, type Highlight } from '@/lib/content';

function Ring({ value }: { value: number }) {
  const r = 120;
  const c = 2 * Math.PI * r;
  return (
    <svg className="hl-ring" viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--spec-1)" />
          <stop offset=".5" stopColor="var(--spec-2)" />
          <stop offset="1" stopColor="var(--spec-3)" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r={r} fill="none" stroke="var(--ring-track)" strokeWidth="26" />
      <circle className="ring-value" cx="150" cy="150" r={r} fill="none" stroke="url(#ring-grad)" strokeWidth="26" strokeLinecap="round"
        strokeDasharray={`${(value / 100) * c} ${c}`} transform="rotate(-90 150 150)" />
    </svg>
  );
}

function Tile({ h, onOpen }: { h: Highlight; onOpen: (h: Highlight, el: HTMLButtonElement) => void }) {
  return (
    <li className={`hl hl-${h.layout} reveal`}>
      {h.ring && <div className="hl-ring-wrap" data-speed="-0.12"><Ring value={h.ring} /></div>}
      <p className="hl-text" data-speed="0.06">
        <span className="grad">{h.lead}</span> {h.rest}
      </p>
      <p className="hl-src">{h.source}</p>
      <button type="button" className="plus" aria-label={`More about ${h.lead} ${h.rest}`} onClick={(e) => onOpen(h, e.currentTarget)}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </li>
  );
}

/** Apple-style stat tiles; each + opens a modal with the full line from the CV. */
export function Highlights() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<Highlight | null>(null);

  function open(h: Highlight, el: HTMLButtonElement) {
    opener.current = el;
    setActive(h);
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <ul className="hl-grid">
        {highlights.map((h) => <Tile key={h.id} h={h} onOpen={open} />)}
      </ul>

      <dialog
        ref={dialog}
        className="modal"
        aria-labelledby="modal-h"
        onClose={() => opener.current?.focus()}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {active && (
          <div className="modal-body">
            <p className="modal-src">{active.source}</p>
            <h3 id="modal-h"><span className="grad">{active.lead}</span> {active.rest}</h3>
            <p className="modal-text">{active.detail}</p>
          </div>
        )}
        <button type="button" className="modal-close" onClick={close} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="m2 2 10 10M12 2 2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </dialog>
    </>
  );
}
