import type { CSSProperties, ReactNode } from 'react';
import { AsciiArt } from '../atoms/AsciiArt';
import { DemoHeader } from './DemoHeader';
import { DemoCopyEmail } from './DemoCopyEmail';
import { projects, experience, skills, links } from '@/lib/data';

const EMAIL = 'devjorgemejia@gmail.com';

/** Pull metrics ("40%", "millions") forward so the proof is scannable. */
function emphasize(text: string): ReactNode[] {
  return text.split(/(\d+%|millions of users|thousands of monthly active users|nearly half)/g).map((part, i) =>
    i % 2 ? <strong key={i}>{part}</strong> : part,
  );
}

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

export function DemoPortfolio() {
  const [daury, pollo, ...rest] = projects;
  return (
    <div className="v3">
      <DemoHeader />

      <main id="top">
        {/* Hero: one claim, one proof, one action. The globe stays as the single signature visual. */}
        <section className="v3-hero">
          <div className="v3-hero-art" aria-hidden="true"><AsciiArt kind="globe" /></div>
          <div className="v3-wrap v3-hero-copy">
            <p className="v3-kicker v3-in" style={stagger(0)}>Full stack engineer · Guatemala City</p>
            <h1 className="v3-in" style={stagger(1)}>
              I build and ship products end to end — currently a legal‑tech platform used by millions across North America.
            </h1>
            <div className="v3-hero-row v3-in" style={stagger(2)}>
              <a className="v3-btn v3-btn-primary" href={`mailto:${EMAIL}`}>Get in touch</a>
              <a className="v3-link" href="#work">See work <span aria-hidden="true">↓</span></a>
              <span className="v3-status"><span className="v3-dot" aria-hidden="true" />Open to remote roles</span>
            </div>
          </div>
        </section>

        <div className="v3-wrap">
          {/* Proof strip replaces the generic facts grid. */}
          <dl className="v3-proof">
            <div><dt>Now</dt><dd>ProfitSolv <span className="v3-mute">· Remote, US</span></dd></div>
            <div><dt>Experience</dt><dd><span className="v3-num">5</span> years in production</dd></div>
            <div><dt>Recognition</dt><dd>1st place, ILAN Awards <span className="v3-num">2026</span></dd></div>
          </dl>

          <section id="work" className="v3-section" aria-labelledby="work-h">
            <header className="v3-section-head">
              <h2 id="work-h">Selected work</h2>
              <span className="v3-mute v3-num">{String(projects.length).padStart(2, '0')}</span>
            </header>

            <a className="v3-feature" href={daury.url} target="_blank" rel="noopener noreferrer">
              <div className="v3-feature-art" aria-hidden="true"><AsciiArt kind="radar" /></div>
              <div className="v3-feature-body">
                <p className="v3-meta">{daury.category} · {daury.role} · <span className="v3-num">{daury.year}</span></p>
                <h3>{daury.name} <span className="v3-arrow" aria-hidden="true">↗</span></h3>
                <p className="v3-lead">{daury.description}</p>
                <p className="v3-mute">{daury.detail}</p>
                <p className="v3-award"><strong>1st place</strong> — Innovation Network (ILAN) Guatemala, University Innovation, Oct <span className="v3-num">2026</span></p>
                <p className="v3-tags">{daury.tags.join(' · ')}</p>
              </div>
            </a>

            <a className="v3-row v3-row-lg" href={pollo.url} target="_blank" rel="noopener noreferrer">
              <span className="v3-num v3-mute">{pollo.year}</span>
              <span className="v3-row-main">
                <span className="v3-row-title">{pollo.name} <span className="v3-arrow" aria-hidden="true">↗</span></span>
                <span className="v3-row-desc">Website and online-ordering API for a major fast-food chain in Guatemala; part of a real-time delivery platform serving thousands of monthly users.</span>
              </span>
              <span className="v3-tags">{pollo.tags.join(' · ')}</span>
            </a>

            <ul className="v3-list" aria-label="More projects">
              {rest.map((p) => (
                <li key={p.number}>
                  <a className="v3-row" href={p.url} target="_blank" rel="noopener noreferrer">
                    <span className="v3-num v3-mute">{p.year}</span>
                    <span className="v3-row-main">
                      <span className="v3-row-title">{p.name} <span className="v3-arrow" aria-hidden="true">↗</span></span>
                      <span className="v3-row-desc">{p.category} · {p.role}</span>
                    </span>
                    <span className="v3-tags">{p.tags.join(' · ')}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="experience" className="v3-section" aria-labelledby="exp-h">
            <header className="v3-section-head"><h2 id="exp-h">Experience</h2></header>
            <ol className="v3-jobs">
              {experience.map((job) => (
                <li key={job.company} className="v3-job">
                  <p className="v3-job-date v3-num v3-mute">{job.date}</p>
                  <div>
                    <h3>{job.company} <span className="v3-mute">— {job.role}</span></h3>
                    <p className="v3-mute v3-job-place">{job.place}</p>
                    <ul>{job.points.map((pt) => <li key={pt}>{emphasize(pt)}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="v3-section v3-split" aria-labelledby="stack-h">
            <div>
              <header className="v3-section-head"><h2 id="stack-h">Stack</h2></header>
              <dl className="v3-defs">
                {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
            <div>
              <header className="v3-section-head"><h2>Background</h2></header>
              <dl className="v3-defs">
                <div><dt>Education</dt><dd>B.S. Computer Science &amp; Systems Engineering, Universidad de San Carlos de Guatemala <span className="v3-mute">· expected <span className="v3-num">2027</span></span></dd></div>
                <div><dt>Languages</dt><dd>Spanish (native), English (C1; B2 certified, UVG)</dd></div>
                <div><dt>Interests</dt><dd>Software architecture, microservices, cloud, API design</dd></div>
              </dl>
            </div>
          </section>

          <section id="contact" className="v3-section v3-contact" aria-labelledby="contact-h">
            <h2 id="contact-h" className="v3-kicker">Hiring for a remote role, or have a product to build?</h2>
            <a className="v3-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="v3-contact-row">
              <DemoCopyEmail email={EMAIL} />
              <a className="v3-link" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a className="v3-link" href={links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a className="v3-link" href={links.x} target="_blank" rel="noopener noreferrer">X ↗</a>
            </div>
          </section>
        </div>
      </main>

      <footer className="v3-wrap v3-footer">
        <span>© <span className="v3-num">2026</span> Jorge Mejía</span>
        <a className="v3-link" href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
