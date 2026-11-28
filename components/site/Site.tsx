import { AsciiArt } from '../atoms/AsciiArt';
import { TopBar } from './TopBar';
import { CopyEmail } from './CopyEmail';
import { ShipLog } from './ShipLog';
import { Motion } from './Motion';
import { skills, links } from '@/lib/data';

const EMAIL = 'devjorgemejia@gmail.com';
export function Site() {
  return (
    <div className="v3">
      <Motion />
      <TopBar email={EMAIL} />

      <main id="top">
        <section className="v3-hero v3-cobalt">
          <div className="v3-hero-art" aria-hidden="true"><AsciiArt kind="globe" /></div>
          <div className="v3-wrap v3-hero-copy">
            <h1>Jorge Mejía</h1>
            <p className="v3-hero-sub">Senior-level full stack engineer in Guatemala City. Five years shipping web apps, APIs and microservices — now a legal‑tech platform used by millions across North America.</p>
            <div className="v3-actions">
              <a className="v3-btn" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="v3-link" href="#log">Ship log ↓</a>
            </div>
          </div>
        </section>

        <section id="log" className="v3-wrap v3-log" aria-labelledby="log-h">
          <div className="v3-log-head">
            <h2 id="log-h" className="v3-section-title">Ship log</h2>
            <p className="v3-mute">Five years on one axis. Every bar jumps to its entry.</p>
          </div>
          <ShipLog />
        </section>

        <section className="v3-wrap v3-toolkit" aria-labelledby="kit-h">
          <h2 id="kit-h" className="v3-section-title">Toolkit</h2>
          <dl data-aos="v3-rise">
            {skills.map(([k, v]) => <div key={k}><dt>{k === 'ai' ? 'AI' : k[0].toUpperCase() + k.slice(1)}</dt><dd>{v}</dd></div>)}
            <div><dt>Education</dt><dd>B.S. Computer Science &amp; Systems Engineering, Universidad de San Carlos · 2023–2026, thesis pending approval</dd></div>
            <div><dt>Languages</dt><dd>Spanish (native); English, professional working proficiency (C1 self-assessed, B2 certified by UVG), used daily in meetings, docs and code review</dd></div>
            <div><dt>Interests</dt><dd>Scalable software architecture, microservices, cloud computing, API design</dd></div>
          </dl>
        </section>
      </main>

      <footer id="contact" className="v3-cobalt v3-foot">
        <div className="v3-wrap">
          <div className="v3-foot-grid" data-aos="v3-rise">
            <div>
              <h2 className="v3-foot-q">Hiring remotely? I’m in your workday.</h2>
              <p className="v3-foot-note">Open to remote work with international teams · overlaps US Central time</p>
              <a className="v3-email" href={`mailto:${EMAIL}`}>devjorgemejia@<wbr />gmail.com</a>
              <div className="v3-actions"><CopyEmail email={EMAIL} /></div>
            </div>
            <nav className="v3-foot-links" aria-label="Elsewhere">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href={links.x} target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a>
              <a href="tel:+50231573100">+502 3157 3100 <span aria-hidden="true">→</span></a>
            </nav>
          </div>
          <div className="v3-foot-base">
            <span>© 2026 Jorge Mejía · Guatemala City</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
        <div className="v3-foot-art" aria-hidden="true"><AsciiArt kind="footer" /></div>
      </footer>
    </div>
  );
}
