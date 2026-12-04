'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Odo } from './Odo';

type Role = {
  id: string; company: string; role: string; when: string; where: string;
  span: readonly [number, number]; current: boolean; points: readonly string[];
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Experience as a press run sheet. A side panel holds still while the roles scroll past: it
 * prints the year of the role in focus in halftone dots and lights that role's lane on a
 * vertical timeline. The roles themselves are plain articles; the panel is decoration and
 * repeats what they say.
 */
export function RunSheet({ roles, from, to }: { roles: readonly Role[]; from: number; to: number }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target));
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const years: number[] = [];
  for (let y = Math.ceil(from); y <= Math.floor(to); y++) years.push(y);
  // Newest at the top, like the list.
  const top = (t: number) => `${((to - t) / (to - from)) * 100}%`;
  const r = roles[active];

  return (
    <div className="run">
      <aside className="run-side" aria-hidden="true">
        <p className="run-kicker meta">Run <b><Odo value={pad(active + 1)} /></b> / {pad(roles.length)}</p>
        <p className="run-year"><Odo value={String(Math.floor(r.span[0]))} fromZero /></p>
        <p key={`${r.id}-c`} className="run-now meta">{r.current ? 'Now printing' : `Until ${r.when.split('–')[1]?.trim() ?? ''}`} · {r.company}</p>
        <div className="run-ruler" data-reveal="lanes">
          {years.map((y) => (
            <span key={y} className="run-tick meta" style={{ top: top(y) }}>{y}</span>
          ))}
          <div className="run-lanes" style={{ '--n': roles.length } as CSSProperties}>
            {roles.map((x, i) => (
              <i
                key={x.id}
                data-on={i === active || undefined}
                style={{ '--l': i, top: top(Math.min(x.span[1], to)), bottom: `calc(100% - ${top(x.span[0])})` } as CSSProperties}
              />
            ))}
          </div>
          <span className="run-head" style={{ top: top(r.span[0]) }} />
        </div>
      </aside>
      <ol ref={list} className="run-roles">
        {roles.map((x, i) => (
          <li key={x.id} data-on={i === active || undefined}>
            <article aria-labelledby={`role-${x.id}`}>
              <p className="run-year run-year-sm" aria-hidden="true"><Odo value={String(Math.floor(x.span[0]))} fromZero /></p>
              <p className="run-meta meta">
                <span>R-{pad(i + 1)}</span>
                <span>{x.when}</span>
                <span>{x.where}</span>
              </p>
              <h3 id={`role-${x.id}`} className="run-co" data-reveal="wipe">{x.company}</h3>
              <p className="run-title">{x.role}</p>
              <span
                className="run-bar"
                aria-hidden="true"
                data-reveal="bar"
                style={{
                  '--a': (x.span[0] - from) / (to - from),
                  '--b': (Math.min(x.span[1], to) - from) / (to - from),
                } as CSSProperties}
              />
              <ul className="run-points" data-reveal="stagger">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
