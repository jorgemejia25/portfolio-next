import type { CSSProperties } from 'react';
import { AsciiArt } from '../atoms/AsciiArt';
import { TopBar } from './TopBar';
import { HeroCases } from './HeroCases';
import { Plate } from './Plate';
import { Overlap } from './Overlap';
import { CopyEmail } from './CopyEmail';
import { Scrub } from './Scrub';
import { Play } from './Play';
import { Portrait } from './Portrait';
import { CASES, TOOLKIT, type Case } from '@/lib/cases';
import { AXIS, ENTRIES, LANES } from '@/lib/log';
import { links } from '@/lib/data';
import { COLOPHON, NOTE, NOW, NOW_UPDATED, QUOTE, SHIP } from '@/lib/profile';

const EMAIL = 'devjorgemejia@gmail.com';
const pad = (n: number) => String(n).padStart(2, '0');
const caseName = (id: string) => CASES.find((c) => c.id === id)!.name;

function SectionHead({ n, title, id, meta }: { n: number; title: string; id: string; meta?: string }) {
  return (
    <header className="sh">
      <span className="mono sh-n">{pad(n)}</span>
      <h2 id={id}>{title}</h2>
      {meta && <span className="mono sh-meta">{meta}</span>}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-h">
      <div className="hero-copy">
        <p className="eyebrow">Jorge Mejía · Full stack engineer · Guatemala City</p>
        <h1 id="hero-h">Full-stack products used by millions, built from Guatemala City.</h1>
        <p className="hero-sub">Five years shipping web apps, APIs and microservices. Today, a legal-tech platform at ProfitSolv used across North America.</p>
        <dl className="proof">
          <div><dt>faster deploys at ProfitSolv</dt><dd>40%</dd></div>
          <div><dt>ILAN Innovation Awards, for Daury</dt><dd>1st</dd></div>
          <div><dt>in production</dt><dd>5 yrs</dd></div>
        </dl>
        <div className="actions">
          <a className="btn btn-primary" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="lnk" href="#work">Case files <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <HeroCases />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="wrap section" aria-labelledby="about-h">
      <SectionHead n={1} id="about-h" title="About" />
      <div className="about">
        <Portrait />
        <div className="about-text">
          <div className="note">{NOTE.map((p) => <p key={p}>{p}</p>)}</div>
          {QUOTE && (
            <figure className="quote">
              <blockquote><p>“{QUOTE.text}”</p></blockquote>
              <figcaption><strong>{QUOTE.who}</strong>{QUOTE.role && <span> {QUOTE.role}</span>}</figcaption>
            </figure>
          )}
          <div className="now">
            <p className="mono now-head"><span>Now</span><span>Updated {NOW_UPDATED}</span></p>
            <dl>{NOW.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.text}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="wrap section" aria-labelledby="process-h">
      <SectionHead n={3} id="process-h" title="How I ship with AI" meta="Claude Code" />
      <p className="process-intro">{SHIP.intro}</p>
      <Play className="ship">
        <ol>
          {SHIP.steps.map((s, i) => (
            <li key={s.name} style={{ '--i': i } as CSSProperties}>
              <span className="mono ship-n">{pad(i + 1)}</span>
              <strong>{s.name}</strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <span className="ship-dot" aria-hidden="true" />
      </Play>
      <dl className="stats stats-row ship-results">
        {SHIP.results.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
      </dl>
    </section>
  );
}

function CaseFile({ c, i }: { c: Case; i: number }) {
  return (
    <article id={`case-${c.id}`} className="case" aria-labelledby={`case-${c.id}-h`}>
      <div className="case-meta">
        <p className="mono case-n">{pad(i + 1)} / {pad(CASES.length)} · {c.sector}</p>
        <h3 id={`case-${c.id}-h`}>
          {c.href
            ? <a href={c.href} target="_blank" rel="noopener noreferrer">{c.name} <span aria-hidden="true">↗</span></a>
            : c.name}
        </h3>
        <p className="case-role">{c.role}</p>
        <p className="mono case-when">{c.when}{c.where && ` · ${c.where}`}</p>
        <dl className="stats">
          {c.results.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
        </dl>
        {c.tags && <p className="tags mono">{c.tags.join(' / ')}</p>}
      </div>
      <div className="case-body">
        <div className="case-plate band grain"><Plate kind={c.art} /></div>
        <p className="case-summary">{c.summary}</p>
        {c.groups?.map((g) => (
          <div key={g.label} className="case-group">
            <h4 className="mono">{g.label}</h4>
            <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
        {c.field && (
          <aside className="field" aria-label={`${c.name} field notes`}>
            <p className="field-stat"><b>{c.field.stat.value}</b> <span>{c.field.stat.label}</span> <cite className="mono">{c.field.stat.source}</cite></p>
            <h4 className="mono">Field notes</h4>
            <dl>{c.field.notes.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.text}</dd></div>)}</dl>
          </aside>
        )}
        {c.sites && (
          <ul className="sites">
            {c.sites.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.name} <span aria-hidden="true">↗</span></a>
                <p>{s.text}</p>
                <p className="tags mono">{s.role} / {s.tags.join(' / ')}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

// Where each timeline bar jumps to.
const TARGET: Record<string, string> = {
  profitsolv: '#role-profitsolv', orade: '#role-orade', freelance: '#role-freelance',
  daury: '#case-daury', sites: '#case-client-sites', pollo: '#case-pollo-brujo',
  ilan: '#recognition', usac: '#recognition',
};
// Bars draw in chronological order, so the stagger tells the story left to right.
const ORDER = [...ENTRIES].sort((a, b) => a.span.start - b.span.start).map((e) => e.id);
const x = (t: number) => `${((t - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;

function Timeline() {
  return (
    <Scrub>
      <Play className="tl">
        <nav aria-label="Career timeline, 2021 to present. Each bar jumps to its details.">
          <div className="tl-axis" aria-hidden="true">
            {AXIS.years.map((y) => <span key={y} style={{ left: x(y) }}><span className="mono">{y}</span></span>)}
          </div>
          {LANES.map(({ lane, rows }) => (
            <div key={lane} className="tl-lane" style={{ '--rows': rows } as CSSProperties}>
              <p className="tl-lane-name">{lane}</p>
              <div className="tl-plot">
                {AXIS.years.map((y) => <span key={y} className="tl-grid" style={{ left: x(y) }} aria-hidden="true" />)}
                {ENTRIES.filter((e) => e.span.lane === lane).map(({ id, when, current, span }) => (
                  <a
                    key={id}
                    href={TARGET[id]}
                    className="tl-bar"
                    data-precision={span.precision}
                    data-current={current || undefined}
                    style={{
                      left: x(span.start),
                      width: span.precision === 'point' ? undefined : `calc(${x(span.end)} - ${x(span.start)})`,
                      top: `calc(${span.row} * var(--row-h))`,
                      '--d': `${ORDER.indexOf(id) * 110 + 100}ms`,
                    } as CSSProperties}
                  >
                    <span className="tl-label">{span.label}</span>
                    <span className="sr">, {when}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          <p className="tl-key" aria-hidden="true">
            <span data-k="month">Exact dates</span>
            <span data-k="year">Year only</span>
            <span data-k="current">Current</span>
          </p>
        </nav>
      </Play>
    </Scrub>
  );
}

function Roles() {
  const roles = ENTRIES.filter((e) => e.kind === 'Role');
  return (
    <div className="roles">
      {roles.map((r) => (
        <details key={r.id} id={`role-${r.id}`} className="role" data-current={r.current || undefined}>
          <summary>
            <span className="mono role-when">{r.when}</span>
            <span className="role-title"><strong>{r.title}</strong><span>{r.role}</span></span>
            <span className="role-where">{r.where}</span>
            <span className="role-sign mono" aria-hidden="true" />
          </summary>
          <div className="role-body">
            <p>{r.summary}</p>
            {r.id === 'profitsolv'
              ? <p><a className="lnk" href="#case-profitsolv">Full details in case file 02 <span aria-hidden="true">↑</span></a></p>
              : r.groups?.map((g) => <ul key={g.label}>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>)}
            {r.id !== 'profitsolv' && r.results && (
              <dl className="stats stats-row">
                {r.results.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
              </dl>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export function Site() {
  return (
    <div className="site">
      <a className="skip" href="#about">Skip to content</a>
      <TopBar email={EMAIL} />

      <main id="top">
        <Hero />

        <About />

        <section id="work" className="wrap section" aria-labelledby="work-h">
          <SectionHead n={2} id="work-h" title="Case files" meta={`${CASES.length} projects`} />
          <div className="cases">
            {CASES.map((c, i) => <CaseFile key={c.id} c={c} i={i} />)}
          </div>
        </section>

        <Process />

        <section id="experience" className="wrap section" aria-labelledby="exp-h">
          <SectionHead n={4} id="exp-h" title="Experience" meta="2021 – now" />
          <Timeline />
          <Roles />
        </section>

        <section id="toolkit" className="wrap section" aria-labelledby="kit-h">
          <SectionHead n={5} id="kit-h" title="Toolkit" />
          <dl className="kit">
            {TOOLKIT.map((k) => (
              <div key={k.group}>
                <dt>{k.group}</dt>
                <dd>
                  <p>{k.items}</p>
                  {k.usedIn.length > 0 && (
                    <p className="kit-used mono">Used in {k.usedIn.map((id, i) => (
                      <span key={id}>{i > 0 && ' / '}<a href={`#case-${id}`}>{caseName(id)}</a></span>
                    ))}</p>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="recognition" className="wrap section" aria-labelledby="rec-h">
          <SectionHead n={6} id="rec-h" title="Recognition" />
          <div className="rec">
            <article>
              <p className="mono rec-when">Oct 26, 2026 · Israel Latin American Network (ILAN) Foundation</p>
              <h3><span className="rec-big">1st</span> place, ILAN Innovation Awards 2026</h3>
              <p>University Innovation category, awarded to <a href="#case-daury">Daury</a> for its innovation, social impact and growth potential.</p>
            </article>
            <article>
              <p className="mono rec-when">2023 – 2026 · Guatemala City</p>
              <h3>Universidad de San Carlos de Guatemala</h3>
              <p>B.S. Computer Science and Systems Engineering. Coursework completed; thesis submitted and pending approval.</p>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact band grain" aria-labelledby="contact-h">
        <div className="wrap contact-grid">
          <div className="contact-main">
            <h2 id="contact-h">Hiring remotely? I’m in your workday.</h2>
            <p className="contact-note">Open to remote work with international teams. Overlaps US Central time.</p>
            <a className="contact-email" href={`mailto:${EMAIL}`}>devjorgemejia@<wbr />gmail.com</a>
            <div className="actions"><CopyEmail email={EMAIL} /></div>
            <nav className="contact-links" aria-label="Elsewhere">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href={links.x} target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a>
              <a href="tel:+50231573100">+502 3157 3100 <span aria-hidden="true">→</span></a>
            </nav>
          </div>
          <Overlap />
        </div>
        <section className="wrap colophon" aria-labelledby="colophon-h">
          <h2 id="colophon-h" className="mono">Colophon</h2>
          <dl>{COLOPHON.map((c) => <div key={c.label}><dt>{c.label}</dt><dd>{c.text}</dd></div>)}</dl>
        </section>
        <div className="wrap contact-base">
          <span>© 2026 Jorge Mejía · Guatemala City</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className="contact-art" aria-hidden="true"><AsciiArt kind="footer" /></div>
      </footer>
    </div>
  );
}
