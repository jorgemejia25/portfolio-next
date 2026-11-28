import { Nav } from './Nav';
import { Availability } from './Availability';
import { Highlights } from './Highlights';
import { Projects } from './Projects';
import { Experience } from './Experience';
import { CopyEmail } from './CopyEmail';
import { Reveal } from './Reveal';
import { EMAIL, PHONE, links, specs } from '@/lib/content';

function Chevron() {
  return <svg className="chev" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="M1.5 1 6.5 6l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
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

        <section id="highlights" className="section" aria-labelledby="hl-h">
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

        <section id="experience" className="section" aria-labelledby="exp-h">
          <div className="wrap">
            <h2 id="exp-h" className="title reveal">Five years. Three teams.</h2>
            <div className="reveal"><Experience /></div>
          </div>
        </section>

        <section id="toolkit" className="section" aria-labelledby="kit-h">
          <div className="wrap">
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
          <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Availability />
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <nav className="foot-links" aria-label="Elsewhere">
            {links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
            <a href={PHONE.href}>{PHONE.label}</a>
          </nav>
          <div className="foot-base">
            <span>Copyright © 2026 Jorge Mejía. Guatemala City.</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
