import type { CSSProperties } from 'react';
import { AsciiArt } from '../atoms/AsciiArt';
import { AXIS, ENTRIES, LANES, PROFILE, type Entry } from '@/lib/log';
import { Scrub } from './Scrub';
import { Minimap } from './Minimap';

// Bars draw in chronological order, so the stagger tells the story left to right.
const ORDER = [...ENTRIES].sort((a, b) => a.span.start - b.span.start).map((e) => e.id);

const x = (t: number) => `${((t - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;

function Timeline() {
  return (
    <Scrub>
    <nav id="sl-chart" className="v3-sl-chart" aria-label="Career timeline, 2021 to present. Each item jumps to its entry.">
      <div className="v3-sl-axis" aria-hidden="true">
        {AXIS.years.map((y) => <span key={y} className="v3-sl-year" style={{ left: x(y) }}><span className="v3-mono">{y}</span></span>)}
      </div>
      {LANES.map(({ lane, rows }) => (
        <div key={lane} className="v3-sl-lane" style={{ '--rows': rows } as CSSProperties}>
          <p className="v3-sl-lane-name">{lane}</p>
          <div className="v3-sl-plot">
            {AXIS.years.map((y) => <span key={y} className="v3-sl-grid" style={{ left: x(y) }} aria-hidden="true" />)}
            {ENTRIES.filter((e) => e.span.lane === lane).map(({ id, when, current, span }) => (
              <a
                key={id}
                href={`#e-${id}`}
                className="v3-sl-item"
                data-aos={span.precision === 'point' ? 'v3-pop' : 'v3-draw'}
                data-aos-anchor="#sl-chart"
                data-precision={span.precision}
                data-current={current || undefined}
                style={{
                  left: x(span.start),
                  width: span.precision === 'point' ? undefined : `calc(${x(span.end)} - ${x(span.start)})`,
                  top: `calc(${span.row} * var(--row-h))`,
                  '--d': `${ORDER.indexOf(id) * 110 + 150}ms`,
                } as CSSProperties}
              >
                <span className="v3-sl-label">{span.label}</span>
                <span className="v3-sr">, {when}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
      <p className="v3-sl-key" aria-hidden="true">
        <span data-k="month">Exact dates</span>
        <span data-k="year">Year only</span>
        <span data-k="current">Current</span>
      </p>
    </nav>
    </Scrub>
  );
}

function EntryView({ e }: { e: Entry }) {
  const hasAside = Boolean(e.results?.length || e.art);
  return (
    <article id={`e-${e.id}`} data-aos="v3-rise" className="v3-e" data-kind={e.kind} data-aside={hasAside || undefined} data-current={e.current || undefined}>
      <div className="v3-e-meta">
        <p className="v3-e-kind">{e.current ? 'Now' : e.kind}</p>
        <p className="v3-mono v3-e-when">{e.when}</p>
        {e.where && <p className="v3-e-where">{e.where}</p>}
      </div>

      <div className="v3-e-main">
        <h3>
          {e.href
            ? <a href={e.href} target="_blank" rel="noopener noreferrer">{e.title} <span aria-hidden="true">↗</span></a>
            : e.title}
        </h3>
        {e.role && <p className="v3-e-role">{e.role}</p>}
        <p className="v3-e-summary">{e.summary}</p>

        {e.groups?.map((g) => (
          <div key={g.label} className="v3-e-group">
            <h4>{g.label}</h4>
            <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}

        {e.sub && (
          <ul className="v3-e-sub">
            {e.sub.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.name} <span aria-hidden="true">↗</span></a>
                <p>{s.text}</p>
                <p className="v3-e-tags">{s.role} · {s.tags.join(', ')}</p>
              </li>
            ))}
          </ul>
        )}

        {e.tags && <p className="v3-e-tags">{e.tags.join(' · ')}</p>}
      </div>

      {hasAside && (
        <aside className="v3-e-aside" data-aos="v3-rise" style={{ '--d': '140ms' } as CSSProperties}>
          {e.results && (
            <dl className="v3-e-results">
              {e.results.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
            </dl>
          )}
          {e.art && <div className="v3-e-art" aria-hidden="true"><AsciiArt kind="radar" /></div>}
        </aside>
      )}
    </article>
  );
}

export function ShipLog() {
  return (
    <div className="v3-sl">
      <dl className="v3-profile">
        {PROFILE.map((p, i) => <div key={p.value} data-aos="v3-rise" style={{ '--d': `${i * 90}ms` } as CSSProperties}><dt>{p.label}</dt><dd>{p.value}</dd></div>)}
      </dl>
      <Timeline />
      <div className="v3-entries">
        <Minimap />
        {ENTRIES.map((e) => <EntryView key={e.id} e={e} />)}
      </div>
    </div>
  );
}
