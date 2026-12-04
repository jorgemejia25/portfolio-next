import type { CSSProperties } from 'react';
import { Clock } from '@/components/Clock';
import { CopyEmail } from '@/components/CopyEmail';
import { Icon } from '@/components/Icon';
import { Plate } from '@/components/Plate';
import { ShipLoop } from '@/components/ShipLoop';
import { Pill, Specs, Swatches } from '@/components/Spec';
import {
  AXIS, CASES, COLOPHON, HERO, NOTE, NOW, NOW_UPDATED, PROFILE, RECOGNITION, ROLES, SHIP, TOOLKIT, type Case,
} from '@/lib/content';
import { PRESETS, familyName } from '@/lib/presets';

const MAILTO = `mailto:${PROFILE.email}`;
const pad = (n: number) => String(n).padStart(2, '0');
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="nav-name" href="#top">{PROFILE.name}</a>
        <nav aria-label="Sections" className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-primary btn-sm" href={MAILTO}><Icon name="mail" />Email me</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-h">
      <div className="hero-id">
        <p className="status meta"><span className="status-dot" aria-hidden="true" />Open to remote roles · <Clock /> in Guatemala City</p>
        <h1 id="hero-h" className="hero-name"><span>Jorge</span> <span>Mejía</span></h1>
        <p className="hero-role">{PROFILE.role}</p>
      </div>
      <div className="hero-side">
        <p className="hero-lede">{HERO.lede}</p>
        <Specs items={HERO.specs} />
        <div className="actions">
          <a className="btn btn-primary" href={MAILTO}><Icon name="mail" />Email me</a>
          <CopyEmail email={PROFILE.email} />
        </div>
      </div>
    </section>
  );
}

function CaseCard({ c, i }: { c: Case; i: number }) {
  const p = PRESETS[c.preset];
  return (
    <article id={`case-${c.id}`} className="card" aria-labelledby={`case-${c.id}-h`}>
      <div className="card-head">
        <div className="card-top">
          <span className="meta">{pad(i + 1)}/{pad(CASES.length)}</span>
          <Pill>{c.sector}</Pill>
        </div>
        <h3 id={`case-${c.id}-h`} className="card-title">{c.name}</h3>
        <p className="meta card-tag">{c.tag}</p>
      </div>
      <Plate preset={c.preset} label={`${p.name}: a ${familyName(p.family).toLowerCase()} plate for ${c.name}`} className="card-plate">
        <Specs items={c.specs} className="card-specs" />
      </Plate>
      <div className="card-body">
        <p>{c.summary}</p>
        {c.sites && (
          <ul className="sites">
            {c.sites.map((s) => (
              <li key={s.name}>
                <a className="lnk" href={s.href} {...ext}>{s.name}<Icon name="arrow-up-right" /></a>
                <span>{s.text}</span>
              </li>
            ))}
          </ul>
        )}
        {c.highlights.length > 0 && (
          <details className="notes">
            <summary>Case notes<Icon name="plus" /></summary>
            <ul>{c.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </details>
        )}
        {c.href && <a className="lnk" href={c.href} {...ext}>Live site<Icon name="arrow-up-right" /></a>}
      </div>
      <div className="card-palette">
        <p className="sw-head meta"><span>{p.name}</span><span>{familyName(p.family)}</span></p>
        <Swatches palette={p.palette} name={p.name} />
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="wrap work" aria-labelledby="work-h">
      <header className="sec-head">
        <h2 id="work-h">Selected work</h2>
        <p className="meta">Each plate is a live 10s loop. Scrub it, or pause it.</p>
      </header>
      <div className="cards">
        {CASES.map((c, i) => <CaseCard key={c.id} c={c} i={i} />)}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="paper" aria-labelledby="about-h">
      <div className="wrap about">
        <div className="about-side">
          <h2 id="about-h">About</h2>
          <div className="now">
            <p className="meta now-head"><span>Now</span><span>Updated {NOW_UPDATED}</span></p>
            <Specs items={NOW} />
          </div>
        </div>
        <div className="note">{NOTE.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="wrap process" aria-labelledby="process-h">
      <header className="process-head">
        <h2 id="process-h">How I ship</h2>
        <p>{SHIP.intro}</p>
      </header>
      <ShipLoop steps={SHIP.steps} />
    </section>
  );
}

const x = (t: number) => `${((t - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;

function Experience() {
  return (
    <section id="experience" className="wrap exp" aria-labelledby="exp-h">
      <header className="sec-head">
        <h2 id="exp-h">Experience</h2>
        <p className="meta">Oct 2021 – now</p>
      </header>
      <div className="exp-axis meta" aria-hidden="true">
        <span />
        <span className="exp-years">{AXIS.years.map((y) => <span key={y} style={{ left: x(y) }}>{y}</span>)}</span>
      </div>
      {ROLES.map((r) => (
        <details key={r.id} className="role" open={r.current}>
          <summary>
            <span className="meta role-when">{r.when}</span>
            <span className="role-name"><strong>{r.company}</strong><span>{r.role}</span></span>
            <span className="role-where">{r.where}</span>
            <span className="role-span" aria-hidden="true">
              <i data-current={r.current || undefined} style={{ left: x(r.span[0]), width: `calc(${x(r.span[1])} - ${x(r.span[0])})` } as CSSProperties} />
            </span>
            <Icon name="plus" className="role-sign" />
          </summary>
          <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </details>
      ))}
    </section>
  );
}

function Kit() {
  return (
    <section className="wrap kit" aria-label="Toolkit and recognition">
      <div className="kit-tools">
        <h2>Toolkit</h2>
        <Specs items={TOOLKIT} className="specs-wide" />
      </div>
      <div id="recognition" className="kit-rec">
        <h2>Recognition</h2>
        {RECOGNITION.map((r) => (
          <article key={r.title} className="rec">
            <p className="rec-big" aria-hidden="true">{r.big}</p>
            <div>
              <p className="meta rec-when">{r.when}</p>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="paper contact" aria-labelledby="contact-h">
      <div className="wrap contact-in">
        <h2 id="contact-h"><span>Hiring remotely?</span> <span>I’m in your workday.</span></h2>
        <p className="contact-note">Open to remote roles with international teams. Guatemala City is on UTC−6 all year: the same clock as US Central in winter, one hour behind it in summer.</p>
        <a className="contact-email" href={MAILTO}>devjorgemejia@<wbr />gmail.com</a>
        <div className="actions">
          <a className="btn btn-primary" href={MAILTO}><Icon name="mail" />Email me</a>
          <CopyEmail email={PROFILE.email} />
        </div>
        <ul className="contact-links">
          {PROFILE.links.map((l) => (
            <li key={l.label}><a className="lnk" href={l.href} {...ext}>{l.label}<Icon name="arrow-up-right" /></a></li>
          ))}
          <li><a className="lnk" href={PROFILE.phone.href}>{PROFILE.phone.label}</a></li>
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  const night = PRESETS.night;
  return (
    <footer className="foot" aria-labelledby="colo-h">
      <div className="wrap colo">
        <div className="colo-text">
          <div className="card-top"><span className="meta">Colophon</span><Pill>Halftone</Pill></div>
          <h2 id="colo-h" className="card-title">{night.name}</h2>
          <p className="meta card-tag">{'<Portfolio year={2026} />'}</p>
          <Specs items={COLOPHON} />
        </div>
        <Plate preset="night" label="Night Signal, the dot-screen plate this site is set in" className="colo-plate" />
        <Swatches palette={night.palette} name={night.name} className="swatches-tall" />
      </div>
      <div className="wrap foot-base">
        <span>© 2026 {PROFILE.name} · {PROFILE.city}</span>
        <a className="lnk" href="#top">Back to top<Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Nav />
      <main id="top">
        <Hero />
        <Work />
        <About />
        <Process />
        <Experience />
        <Kit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
