import type { CSSProperties } from 'react';
import { Clock } from '@/components/Clock';
import { CopyEmail } from '@/components/CopyEmail';
import { Icon } from '@/components/Icon';
import { NamePlate } from '@/components/NamePlate';
import { RunSheet } from '@/components/RunSheet';
import { Screen } from '@/components/Screen';
import { ScrollFx } from '@/components/ScrollFx';
import { ShipLoop } from '@/components/ShipLoop';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Workday } from '@/components/Workday';
import { Specs } from '@/components/Spec';
import {
  CASES, EDUCATION, HERO, NOTE, NOW, NOW_UPDATED, PROFILE, ROLES, SHEETS, SHIP, TOOLKIT, type Case,
} from '@/lib/content';

const MAILTO = `mailto:${PROFILE.email}`;
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="nav-name" href="#top">{PROFILE.name}</a>
        <nav aria-label="Sections" className="nav-links">
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

/** Section heading, with an optional one-line standfirst. */
function SheetHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <header className="sheet-head">
      <h2 id={id} data-reveal="wipe">{title}</h2>
      {note && <p className="sheet-note" data-reveal="up">{note}</p>}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <NamePlate
        variant="hero"
        preset="masthead"
        as="h1"
        id="hero-h"
        words={[HERO.first, HERO.last]}
        label={`${HERO.first} ${HERO.last}, printed in halftone dots`}
        band={
          <div className="hero-band">
            <p className="hero-intro">
              {HERO.intro.map((p) => (p.href ? <a key={p.text} href={p.href}>{p.text}</a> : p.text))}
            </p>
            <div className="hero-side">
              {HERO.facts.map((f) => <p key={f}>{f}</p>)}
              <a className="hero-email" href={MAILTO}>{PROFILE.email}</a>
              <CopyEmail email={PROFILE.email} />
            </div>
          </div>
        }
      />
    </section>
  );
}

function Project({ c }: { c: Case }) {
  return (
    <article id={`case-${c.id}`} className="project" data-stack aria-labelledby={`case-${c.id}-h`}>
      <div className="wrap">
        <NamePlate
          variant="project"
          preset={c.preset}
          id={`case-${c.id}-h`}
          words={c.name.split(' ')}
          label={`Halftone gradient behind the name ${c.name}`}
        />
      </div>
      <div className="wrap project-info" data-reveal="stagger">
        <div className="project-intro">
          <p className="project-sector">{c.sector}</p>
          <p className="project-lede">{c.summary}</p>
          {c.highlights.length > 0 && (
            <ul className="points" data-reveal="stagger">{c.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          )}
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
        </div>
        <div className="project-side">
          <p className="result"><strong data-count={c.result.figure}>{c.result.figure}</strong><span>{c.result.label}</span></p>
          <Specs items={c.specs} />
          {c.href && (
            <a className="btn btn-ghost project-live" href={c.href} {...ext}>Live site<Icon name="arrow-up-right" /></a>
          )}
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="sheet work" aria-labelledby="work-h">
      <div className="work-head">
        <Screen variant="bloom" className="tone-veil work-veil" />
        <div className="wrap">
          <SheetHead id="work-h" title="Selected work" note={SHEETS.work} />
        </div>
      </div>
      <div className="projects">
        {CASES.map((c) => <Project key={c.id} c={c} />)}
      </div>
    </section>
  );
}

/** A paragraph whose words print in one by one as it scrolls through (see ScrollFx). */
function Words({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <p data-words style={{ '--n': words.length } as CSSProperties}>
      {words.map((w, i) => <span key={i}><span className="w" style={{ '--w': i } as CSSProperties}>{w}</span>{' '}</span>)}
    </p>
  );
}

function About() {
  return (
    <section id="about" className="sheet paper about" aria-labelledby="about-h">
      <Screen variant="bloom" className="tone-ink about-screen" drift={120} />
      <div className="wrap">
        <SheetHead id="about-h" title="About" />
        <div className="about-body">
          <div className="note" data-reveal="stagger">
            {NOTE.map((p, i) => (i === 0 ? <Words key={p} text={p} /> : <p key={p}>{p}</p>))}
          </div>
          <aside className="ticket" data-reveal="up" aria-labelledby="now-h">
            <p className="ticket-head"><strong id="now-h">Now</strong><span>Updated {NOW_UPDATED}</span></p>
            <Specs items={NOW} />
          </aside>
        </div>
        <div data-reveal="up"><Workday /></div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="sheet process" data-pin aria-labelledby="process-h">
      <div className="process-pin">
        <div className="wrap">
          <SheetHead id="process-h" title="How I ship" note={SHIP.intro} />
          <ShipLoop steps={SHIP.steps} />
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="sheet" aria-labelledby="exp-h">
      <div className="wrap">
        <SheetHead id="exp-h" title="Experience" note={SHEETS.experience} />
        <RunSheet roles={ROLES} from={2021} to={2026.95} />
        <div className="kit">
          <div className="kit-tools" data-reveal="up">
            <h2>Toolkit</h2>
            <Specs items={TOOLKIT} className="specs-wide" />
          </div>
          <div className="kit-edu" data-reveal="up">
            <h2>Education</h2>
            <h3>{EDUCATION.title}</h3>
            <p>{EDUCATION.text}</p>
            <p>{EDUCATION.when}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="sheet paper contact" aria-labelledby="contact-h">
      <Screen variant="horizon" className="tone-ink contact-screen" />
      <div className="wrap contact-in">
        <div className="contact-main">
          <h2 id="contact-h" data-progress><span>Hiring remotely?</span> <span>I’m in your workday.</span></h2>
          <p className="contact-note" data-reveal="up">Open to remote roles with international teams. Guatemala City is on UTC−6 all year: the same clock as US Central in winter, one hour behind it in summer.</p>
          <a className="contact-email" href={MAILTO} data-reveal="up">devjorgemejia@<wbr />gmail.com</a>
          <div className="actions">
            <a className="btn btn-primary" href={MAILTO}><Icon name="mail" />Email me</a>
            <CopyEmail email={PROFILE.email} />
          </div>
          <ul className="contact-links" data-reveal="stagger">
            {PROFILE.links.map((l) => (
              <li key={l.label}><a className="lnk" href={l.href} {...ext}>{l.label}<Icon name="arrow-up-right" /></a></li>
            ))}
            <li><a className="lnk" href={PROFILE.phone.href}>{PROFILE.phone.label}</a></li>
          </ul>
        </div>
        <aside className="contact-side" aria-label="Working hours and languages">
          <dl className="slip" data-reveal="up">
            <div><dt>Local time</dt><dd><Clock /> (UTC−6)</dd></div>
            <div><dt>Overlap</dt><dd>Full day with US Central</dd></div>
            <div><dt>Languages</dt><dd>English and Spanish</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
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
        <Contact />
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}
