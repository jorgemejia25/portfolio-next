import { Nav } from './Nav';
import { WorldClock } from './WorldClock';
import { Highlights } from './Highlights';
import { Projects } from './Projects';
import { Experience } from './Experience';
import { CopyEmail } from './CopyEmail';
import { Reveal } from './Reveal';
import { Parallax } from './Parallax';
import { Mesh } from './Mesh';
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

// Facts from the CV's additional information.
const PERKS = [
  {
    title: 'Remote, English-first teams.',
    text: 'Shipping with a US team from Guatemala City since 2025, owning work end to end.',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></>,
  },
  {
    title: 'Within an hour of US Central.',
    text: 'Guatemala keeps Central Standard Time all year, so most of the US workday overlaps mine.',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  },
  {
    title: 'English every day.',
    text: 'Meetings, docs and code review. C1 self-assessed, B2 certified by UVG.',
    icon: <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12Z" />,
  },
];

export function Site() {
  return (
    <>
      <Reveal />
      <Parallax />
      <Nav />

      <main id="top">
        <section className="hero" aria-labelledby="hero-h">
          <Mesh />
          <div className="wrap hero-inner">
            <p className="hero-eyebrow" data-speed="0.04">Full stack engineer</p>
            <h1 id="hero-h" data-speed="0.14">Jorge Mejía</h1>
            <p className="hero-tag" data-speed="0.26"><span className="grad">Software that ships.</span></p>
            <div className="hero-cta" data-speed="0.38">
              <a className="btn btn-lg" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="more" href="#work">See the work<Chevron /></a>
            </div>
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
            <div data-speed="0.12"><Statement /></div>
            <h2 id="exp-h" className="title reveal">Five years. Three teams.</h2>
            <div className="reveal"><Experience /></div>
          </div>
        </section>

        <section id="toolkit" className="section band-gray" aria-labelledby="kit-h">
          <div className="wrap wrap-narrow">
            <h2 id="kit-h" className="title reveal">Tech specs.</h2>
            <dl className="specs">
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

      <section id="contact" className="contact section" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="contact-card reveal">
            <Mesh className="mesh-card" />
            <div className="contact-copy" data-speed="0.05">
              <p className="contact-eyebrow">Open to remote roles</p>
              <h2 id="contact-h" className="contact-h">Hiring remotely? <span className="grad">I’m in your workday.</span></h2>
              <div className="contact-cta">
                <a className="btn btn-lg" href={`mailto:${EMAIL}`}>Email me</a>
                <CopyEmail email={EMAIL} />
              </div>
            </div>
            <div className="clock-wrap" data-speed="-0.07"><WorldClock /></div>
          </div>

          <ul className="perks">
            {PERKS.map((p) => (
              <li key={p.title} className="reveal">
                <svg className="perk-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p.icon}</svg>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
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
