import { Fragment, type CSSProperties } from 'react';
import { Clock } from '@/components/Clock';
import { CopyEmail } from '@/components/CopyEmail';
import { Icon } from '@/components/Icon';
import { Maya, MayaNumber, Reg } from '@/components/Marks';
import { NamePlate } from '@/components/NamePlate';
import { Plate } from '@/components/Plate';
import { Screen } from '@/components/Screen';
import { ScrollFx } from '@/components/ScrollFx';
import { ShipLoop } from '@/components/ShipLoop';
import { Pill, Specs } from '@/components/Spec';
import {
  AXIS, CASES, COLOPHON, HERO, NOTE, NOW, NOW_UPDATED, PROFILE, RECOGNITION, ROLES, SHEETS, SHIP, TOOLKIT, type Case,
} from '@/lib/content';
import { LOOP_SECONDS, PRESETS, familyName, type PresetId } from '@/lib/presets';

const MAILTO = `mailto:${PROFILE.email}`;
const pad = (n: number) => String(n).padStart(2, '0');
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** Screen family, angle, cell and loop, as the plate's slug line prints them. */
const plateSpec = (id: PresetId) => {
  const p = PRESETS[id];
  return `${familyName(p.family)} ${p.angle}° · ${p.cell} px · ${LOOP_SECONDS} s loop`;
};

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
          {SECTIONS.map((s, i) => (
            <a key={s.id} href={`#${s.id}`}><span className="meta" aria-hidden="true">{pad(i + 1)}</span>{s.label}</a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm" href={MAILTO}><Icon name="mail" />Email me</a>
      </div>
    </header>
  );
}

/** Sheet number (with its Maya numeral), heading and a one-line standfirst. */
function SheetHead({ n, id, title, note, tone }: { n: number; id: string; title: string; note?: string; tone?: 'paper' }) {
  return (
    <header className={`sheet-head${tone ? ` sheet-head-${tone}` : ''}`}>
      <p className="sheet-no meta" data-reveal="up"><Maya n={n} />Sheet {pad(n)}</p>
      <h2 id={id} data-reveal="wipe">{title}</h2>
      {note && <p className="sheet-note" data-reveal="up">{note}</p>}
    </header>
  );
}

function Hero() {
  const p = PRESETS.masthead;
  return (
    <section className="hero" aria-labelledby="hero-h">
      <NamePlate
        variant="hero"
        preset="masthead"
        as="h1"
        id="hero-h"
        words={[HERO.first, HERO.last]}
        label={`${HERO.first} ${HERO.last}, printed as a ${familyName(p.family).toLowerCase()}`}
        slug={[
          `Plate 00 · ${p.name}`,
          <Fragment key="y"><MayaNumber n={2026} />Proof 2026</Fragment>,
          plateSpec('masthead'),
        ]}
        edge={`${PROFILE.name} · ${PROFILE.role} · ${PROFILE.city} · UTC−6`}
        band={
          <div className="hero-band">
            <div className="hero-band-l">
              <p className="status meta"><span className="status-dot" aria-hidden="true" />Open to remote roles · <Clock /> in {PROFILE.city}</p>
              <p className="hero-lede">{HERO.lede}</p>
            </div>
            <div className="hero-band-r">
              <p className="hero-role">{PROFILE.role}</p>
              <div className="actions">
                <a className="btn btn-primary" href={MAILTO}><Icon name="mail" />Email me</a>
                <CopyEmail email={PROFILE.email} />
              </div>
            </div>
          </div>
        }
      />
      <div className="wrap hero-info" data-reveal="stagger">
        <p className="hero-proof">{HERO.proof}</p>
        <Specs items={HERO.specs} className="hero-specs" />
      </div>
    </section>
  );
}

function Project({ c, i }: { c: Case; i: number }) {
  const p = PRESETS[c.preset];
  return (
    <article id={`case-${c.id}`} className="project" data-stack aria-labelledby={`case-${c.id}-h`}>
      <div className="wrap">
        <NamePlate
          variant="project"
          preset={c.preset}
          id={`case-${c.id}-h`}
          words={c.name.split(' ')}
          slug={[`Plate ${pad(i + 1)} · ${p.name}`, plateSpec(c.preset)]}
          label={`${c.name}, printed as a ${familyName(p.family).toLowerCase()} in ${p.name}`}
        />
      </div>
      <div className="wrap project-info" data-reveal="stagger">
        <div className="project-intro">
          <p className="project-meta">
            <span className="meta">{pad(i + 1)} / {pad(CASES.length)}</span>
            <Pill>{c.sector}</Pill>
            <span className="meta project-tag">{c.tag}</span>
          </p>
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
          <SheetHead n={1} id="work-h" title="Selected work" note={SHEETS.work} />
        </div>
      </div>
      <div className="projects">
        {CASES.map((c, i) => <Project key={c.id} c={c} i={i} />)}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="sheet paper about" aria-labelledby="about-h">
      <Screen variant="bloom" className="tone-ink about-screen" />
      <div className="wrap">
        <SheetHead n={2} id="about-h" title="About" note={SHEETS.about} tone="paper" />
        <div className="about-body">
          <div className="note" data-reveal="stagger">{NOTE.map((p) => <p key={p}>{p}</p>)}</div>
          <aside className="ticket" data-reveal="up" aria-labelledby="now-h">
            <p className="ticket-head meta"><span id="now-h">Now</span><span>Updated {NOW_UPDATED}</span></p>
            <Specs items={NOW} />
            <Reg className="ticket-reg" />
          </aside>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="sheet process" aria-labelledby="process-h">
      <Screen variant="horizon" className="tone-veil process-veil" />
      <div className="wrap">
        <SheetHead n={3} id="process-h" title="How I ship" note={SHIP.intro} />
        <div data-reveal="up"><ShipLoop steps={SHIP.steps} /></div>
      </div>
    </section>
  );
}

const x = (t: number) => `${((t - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;

function Experience() {
  return (
    <section id="experience" className="sheet exp" aria-labelledby="exp-h">
      <div className="wrap">
        <SheetHead n={4} id="exp-h" title="Experience" note={SHEETS.experience} />
        <div className="exp-axis meta" aria-hidden="true">
          <span>Oct 2021 – now</span>
          <span className="exp-years">{AXIS.years.map((y) => <span key={y} style={{ left: x(y) }}>{y}</span>)}</span>
        </div>
        {ROLES.map((r, i) => (
          <details key={r.id} className="role" open={r.current} data-reveal="up" style={{ '--i': i } as CSSProperties}>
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
        <div className="kit">
          <div className="kit-tools" data-reveal="up">
            <h2>Toolkit</h2>
            <Specs items={TOOLKIT} className="specs-wide" />
          </div>
          <div id="recognition" className="kit-rec" data-reveal="stagger">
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
        <p className="sheet-no meta"><Maya n={5} />Sheet 05</p>
        <h2 id="contact-h" data-reveal="wipe"><span>Hiring remotely?</span> <span>I’m in your workday.</span></h2>
        <p className="contact-note">Open to remote roles with international teams. Guatemala City is on UTC−6 all year: the same clock as US Central in winter, one hour behind it in summer.</p>
        <a className="contact-email" href={MAILTO} data-reveal="up">devjorgemejia@<wbr />gmail.com</a>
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
      <div className="wrap colo" data-reveal="up">
        <div className="colo-text">
          <div className="colo-top"><span className="meta">Colophon</span><Pill>Halftone</Pill></div>
          <h2 id="colo-h" className="colo-name">{night.name}</h2>
          <p className="meta colo-tag">{'<Portfolio year={2026} />'}</p>
          <Specs items={COLOPHON} />
        </div>
        <Plate preset="night" label="Night Signal, the dot-screen plate this site is set in" className="colo-plate" />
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
        <Contact />
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}
