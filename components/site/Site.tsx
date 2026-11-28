import { AsciiArt } from '../atoms/AsciiArt';
import { TopBar } from './TopBar';
import { CopyEmail } from './CopyEmail';
import { Overlap } from './Overlap';
import { projects, skills, links } from '@/lib/data';

const EMAIL = 'devjorgemejia@gmail.com';
const url = (name: string) => projects.find((p) => p.name === name)!.url;

type Row = {
  date: string;
  kind: 'Award' | 'Shipped' | 'Role';
  title: string;
  note: string;
  result?: string;
  href?: string;
  flagship?: boolean;
};

// Every line below is taken from lib/data.ts; results are the metrics stated there, nothing added.
const LOG: Row[] = [
  { date: '2026·10', kind: 'Award', title: 'ILAN Awards — University Innovation', note: 'Innovation Network Guatemala, for Daury', result: '1st place' },
  { date: '2026', kind: 'Shipped', title: 'Daury', href: url('Daury'), flagship: true, note: 'Medication management for older adults. Reads prescriptions with AI, sends reminders and keeps a history the doctor can review. Tech lead · React Native, Go.' },
  { date: '2026', kind: 'Shipped', title: 'IxchelNet, INSFIRE Guatemala, TABGT', href: url('INSFIRE Guatemala'), note: 'Client websites and a web app · Next.js' },
  { date: '2025·12', kind: 'Role', title: 'ProfitSolv — Full Stack Software Engineer', note: 'Legal-tech e-signature and document platform · Knoxville, TN · remote', result: 'Millions of users' },
  { date: '2025·12', kind: 'Shipped', title: 'Microservices on a legacy architecture', note: 'ProfitSolv', result: '40% faster deploys' },
  { date: '2025·12', kind: 'Shipped', title: 'Client portal, solo end to end', note: 'ProfitSolv · build, nightly deployments, DevOps coordination' },
  { date: '2024', kind: 'Shipped', title: 'Pollo Brujo', href: url('Pollo Brujo'), note: 'Website and online-ordering API · Angular, NestJS' },
  { date: '2022·10', kind: 'Role', title: 'Orade — Full Stack Developer', note: 'Real-time delivery platforms, chatbots and telephony APIs · Guatemala', result: '20% faster call-center responses' },
  { date: '2021·10', kind: 'Role', title: 'Freelance', note: 'E-commerce and admin tools for clients in Guatemala, El Salvador and the US', result: 'Load times cut nearly in half' },
];

export function Site() {
  return (
    <div className="v3">
      <TopBar email={EMAIL} />

      <main id="top">
        <section className="v3-hero v3-cobalt">
          <div className="v3-hero-art" aria-hidden="true"><AsciiArt kind="globe" /></div>
          <div className="v3-wrap v3-hero-copy">
            <h1>Jorge Mejía</h1>
            <p className="v3-hero-sub">Full stack engineer in Guatemala City, working remotely on a legal‑tech platform used by millions across North America.</p>
            <Overlap />
            <div className="v3-actions">
              <a className="v3-btn" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="v3-link" href="#log">Ship log ↓</a>
            </div>
          </div>
        </section>

        <section id="log" className="v3-wrap v3-log" aria-labelledby="log-h">
          <div className="v3-log-head">
            <h2 id="log-h" className="v3-section-title">Ship log</h2>
            <p className="v3-mute">What shipped, when, and what it changed.</p>
          </div>
          <ol className="v3-ledger">
            {LOG.map((r) => {
              const Title = r.href ? 'a' : 'span';
              return (
                <li key={r.title} className="v3-row" data-kind={r.kind} data-flagship={r.flagship || undefined}>
                  <span className="v3-row-date v3-mono">{r.date}</span>
                  <span className="v3-row-kind">{r.kind}</span>
                  <div className="v3-row-main">
                    <h3>
                      <Title {...(r.href ? { href: r.href, target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {r.title}{r.href && <span className="v3-out" aria-hidden="true"> ↗</span>}
                      </Title>
                    </h3>
                    <p>{r.note}</p>
                  </div>
                  {r.result && <span className="v3-row-result">{r.result}</span>}
                  {r.flagship && <div className="v3-row-art" aria-hidden="true"><AsciiArt kind="radar" /></div>}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="v3-wrap v3-toolkit" aria-labelledby="kit-h">
          <h2 id="kit-h" className="v3-section-title">Toolkit</h2>
          <dl>
            {skills.map(([k, v]) => <div key={k}><dt>{k === 'ai' ? 'AI' : k[0].toUpperCase() + k.slice(1)}</dt><dd>{v}</dd></div>)}
            <div><dt>Education</dt><dd>B.S. Computer Science &amp; Systems Engineering, Universidad de San Carlos · expected 2027</dd></div>
            <div><dt>Languages</dt><dd>Spanish (native), English (C1)</dd></div>
          </dl>
        </section>
      </main>

      <footer id="contact" className="v3-cobalt v3-foot">
        <div className="v3-wrap">
          <div className="v3-foot-grid">
            <div>
              <h2 className="v3-foot-q">Hiring remotely? I’m in your workday.</h2>
              <a className="v3-email" href={`mailto:${EMAIL}`}>devjorgemejia@<wbr />gmail.com</a>
              <div className="v3-actions"><CopyEmail email={EMAIL} /></div>
            </div>
            <nav className="v3-foot-links" aria-label="Elsewhere">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href={links.x} target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a>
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
