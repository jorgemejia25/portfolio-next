import { Nav } from './Nav';
import { Availability } from './Availability';
import { Highlights } from './Highlights';
import { Projects } from './Projects';
import { Experience } from './Experience';
import { CopyEmail } from './CopyEmail';
import { Reveal } from './Reveal';
import { EMAIL, PHONE, links, nav, projects, specs } from '@/lib/content';

function Chevron() {
  return <svg className="chev" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="M1.5 1 6.5 6l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

// From the CV: owns requirements to nightly deployments, end to end.
const STATEMENT = 'I shape requirements with stakeholders, design the architecture, write the code, review it, and run the nightly deployments.';
const STATEMENT_END = 'End to end.';

/** Words light up one line at a time as they cross the middle of the screen (CSS scroll timeline, static fallback). */
function Statement() {
  return (
    <p className="statement">
      {STATEMENT.split(' ').map((w, i) => <span key={i} className="w">{w} </span>)}
      <span className="w w-grad"><span className="grad">{STATEMENT_END}</span></span>
    </p>
  );
}

export function Site() {
  return (
    <>
      <Reveal />
      <Nav />

      <main id="top">
        <section className="hero" aria-labelledby="hero-h">
          <div className="mesh" aria-hidden="true" />
          <div className="wrap hero-inner">
            <p className="hero-mark">Jorge Mejía</p>
            <h1 id="hero-h">Software that ships.<br />At the scale of millions.</h1>
            <p className="hero-sub">Full stack engineer in Guatemala City. Five years of web apps, APIs and microservices, now on a legal‑tech platform used across North America.</p>
            <div className="hero-cta">
              <a className="btn btn-lg" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="more" href="#work">See the work<Chevron /></a>
            </div>
            <Availability />
          </div>
        </section>

        <section id="highlights" className="section band-gray" aria-labelledby="hl-h">
          <div className="wrap">
            <h2 id="hl-h" className="title reveal">Get the highlights.</h2>
            <Highlights />
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-h">
          <div className="wrap">
            <h2 id="work-h" className="title reveal">Selected work.</h2>
            <Projects />
          </div>
        </section>

        <section id="experience" className="section band-dark" aria-labelledby="exp-h">
          <div className="wrap">
            <Statement />
            <h2 id="exp-h" className="title reveal">Five years. Three teams.</h2>
            <div className="reveal"><Experience /></div>
          </div>
        </section>

        <section id="toolkit" className="section band-gray" aria-labelledby="kit-h">
          <div className="wrap wrap-narrow">
            <h2 id="kit-h" className="title reveal">Tech specs.</h2>
            <dl className="specs reveal">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <section id="contact" className="contact" aria-labelledby="contact-h">
        <div className="mesh mesh-soft" aria-hidden="true" />
        <div className="wrap contact-inner">
          <h2 id="contact-h" className="contact-h reveal">Hiring remotely?<br /><span className="grad">I’m in your workday.</span></h2>
          <p className="contact-sub reveal">Open to remote roles with international teams. Daily English in meetings, docs and code review.</p>
          <div className="contact-cta reveal">
            <a className="btn btn-lg" href={`mailto:${EMAIL}`}>Email me</a>
            <CopyEmail email={EMAIL} />
          </div>
          <Availability />
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <p className="foot-note">Every figure on this page comes from my CV.</p>
          <div className="foot-cols">
            <nav aria-labelledby="f-sections">
              <h3 id="f-sections">Sections</h3>
              <ul>{nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
            </nav>
            <nav aria-labelledby="f-work">
              <h3 id="f-work">Work</h3>
              <ul>{projects.map((p) => <li key={p.name}><a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a></li>)}</ul>
            </nav>
            <nav aria-labelledby="f-else">
              <h3 id="f-else">Elsewhere</h3>
              <ul>{links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}</ul>
            </nav>
            <div>
              <h3>Contact</h3>
              <ul>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={PHONE.href}>{PHONE.label}</a></li>
                <li>Guatemala City · Remote</li>
              </ul>
            </div>
          </div>
          <div className="foot-base">
            <span>Copyright © 2026 Jorge Mejía. All rights reserved.</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
