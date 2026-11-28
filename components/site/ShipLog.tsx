'use client';

import { useState } from 'react';
import { AsciiArt } from '../atoms/AsciiArt';
import { projects } from '@/lib/data';

const url = (name: string) => projects.find((p) => p.name === name)!.url;

// Axis in fractional years. Month-precise items use (year + (month - 1) / 12).
const AXIS_FROM = 2021.5;
const AXIS_TO = 2027;
const YEARS = [2022, 2023, 2024, 2025, 2026];
const x = (t: number) => `${((t - AXIS_FROM) / (AXIS_TO - AXIS_FROM)) * 100}%`;
const m = (year: number, month: number) => year + (month - 1) / 12;

type Lane = 'Roles' | 'Products' | 'Recognition';
type Item = {
  id: string;
  lane: Lane;
  row: number;
  start: number;
  end: number;
  /** month: exact span · year: only the year is known · point: a single date */
  precision: 'month' | 'year' | 'point';
  label: string;
  title: string;
  when: string;
  where?: string;
  summary: string;
  results: { value: string; label: string }[];
  href?: string;
  current?: boolean;
  art?: boolean;
};

// Every fact and number below comes from lib/data.ts.
const ITEMS: Item[] = [
  {
    id: 'freelance', lane: 'Roles', row: 0, start: m(2021, 10), end: m(2022, 10), precision: 'month',
    label: 'Freelance', title: 'Freelance', when: 'Oct 2021 – Oct 2022', where: 'InsfireGT · Lab & Med El Salvador · Allies Bar Georgia',
    summary: 'Full lifecycle on custom web apps for corporate clients in Guatemala, El Salvador and the United States, plus ongoing maintenance and support.',
    results: [{ value: '≈½', label: 'page load time after performance work' }, { value: '3', label: 'countries served' }],
  },
  {
    id: 'orade', lane: 'Roles', row: 0, start: m(2022, 10), end: m(2025, 12), precision: 'month',
    label: 'Orade', title: 'Orade — Full Stack Developer', when: 'Oct 2022 – Dec 2025', where: 'Guatemala',
    summary: 'Built and scaled real-time delivery platforms, including Pollo Brujo; chatbots and telephony integrations; monitoring and traceability tooling for operations.',
    results: [{ value: '20%', label: 'faster call-center responses' }, { value: '1000s', label: 'monthly active users' }],
  },
  {
    id: 'profitsolv', lane: 'Roles', row: 0, start: m(2025, 12), end: AXIS_TO, precision: 'month', current: true,
    label: 'ProfitSolv', title: 'ProfitSolv — Full Stack Software Engineer', when: 'Dec 2025 – Present', where: 'Knoxville, TN · Remote',
    summary: 'Legal-tech platform for e-signatures and document management. Microservices on a legacy architecture, a Claude Code workflow for generation, review and docs, and a client portal shipped solo end to end.',
    results: [{ value: '40%', label: 'faster deployments' }, { value: 'Millions', label: 'of users across North America' }],
  },
  {
    id: 'pollo', lane: 'Products', row: 0, start: 2024, end: 2025, precision: 'year', href: url('Pollo Brujo'),
    label: 'Pollo Brujo', title: 'Pollo Brujo', when: '2024', where: 'Angular · NestJS',
    summary: 'Website and online-ordering API for a major fast-food chain in Guatemala.',
    results: [],
  },
  {
    id: 'daury', lane: 'Products', row: 0, start: 2026, end: 2027, precision: 'year', href: url('Daury'), art: true,
    label: 'Daury', title: 'Daury', when: '2026', where: 'Tech lead · React Native · Go · AI',
    summary: 'Medication management for older adults: reads prescriptions with AI, organizes treatments, sends reminders and keeps a history the doctor can review. Built in Spanish, priced for Guatemala.',
    results: [{ value: '1st', label: 'ILAN Awards 2026, University Innovation' }],
  },
  {
    id: 'sites', lane: 'Products', row: 1, start: 2026, end: 2027, precision: 'year', href: url('INSFIRE Guatemala'),
    label: '3 client sites', title: 'IxchelNet, INSFIRE Guatemala, TABGT', when: '2026', where: 'Next.js',
    summary: 'Two client websites and a web app.',
    results: [{ value: '3', label: 'launched' }],
  },
  {
    id: 'ilan', lane: 'Recognition', row: 0, start: m(2026, 10), end: m(2026, 10), precision: 'point',
    label: '1st · ILAN', title: '1st place, ILAN Awards', when: 'Oct 2026', where: 'Innovation Network Guatemala',
    summary: 'University Innovation category, awarded for Daury.',
    results: [{ value: '1st', label: 'place' }],
  },
];

const LANES: { lane: Lane; rows: number }[] = [
  { lane: 'Roles', rows: 1 },
  { lane: 'Products', rows: 2 },
  { lane: 'Recognition', rows: 1 },
];

export function ShipLog() {
  const [selected, setSelected] = useState('profitsolv');
  const item = ITEMS.find((i) => i.id === selected)!;

  return (
    <div className="v3-sl">
      <div className="v3-sl-chart" role="group" aria-label="Career timeline, 2021 to present. Choose an item to see details.">
        <div className="v3-sl-axis" aria-hidden="true">
          {YEARS.map((y) => (
            <span key={y} className="v3-sl-year" style={{ left: x(y) }}><span className="v3-mono">{y}</span></span>
          ))}
        </div>
        {LANES.map(({ lane, rows }) => (
          <div key={lane} className="v3-sl-lane" style={{ '--rows': rows } as React.CSSProperties}>
            <p className="v3-sl-lane-name">{lane}</p>
            <div className="v3-sl-plot">
              {YEARS.map((y) => <span key={y} className="v3-sl-grid" style={{ left: x(y) }} aria-hidden="true" />)}
              {ITEMS.filter((i) => i.lane === lane).map((i) => (
                <button
                  key={i.id}
                  type="button"
                  className="v3-sl-item"
                  data-precision={i.precision}
                  data-current={i.current || undefined}
                  aria-pressed={i.id === selected}
                  onClick={() => setSelected(i.id)}
                  style={{
                    left: x(i.start),
                    width: i.precision === 'point' ? undefined : `calc(${x(i.end)} - ${x(i.start)})`,
                    top: `calc(${i.row} * var(--row-h))`,
                  }}
                >
                  <span className="v3-sl-label">{i.label}</span>
                  <span className="v3-sr">, {i.when}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <p className="v3-sl-key" aria-hidden="true">
          <span data-k="month">Exact dates</span>
          <span data-k="year">Year only</span>
          <span data-k="current">Current</span>
        </p>
      </div>

      <article className="v3-sl-detail" aria-live="polite" data-art={item.art || undefined}>
        <header>
          <p className="v3-sl-when"><span className="v3-mono">{item.when}</span>{item.where && <> · {item.where}</>}</p>
          <h3>
            {item.href
              ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title} <span aria-hidden="true">↗</span></a>
              : item.title}
          </h3>
        </header>
        <p className="v3-sl-summary">{item.summary}</p>
        {item.results.length > 0 && (
          <dl className="v3-sl-results">
            {item.results.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
          </dl>
        )}
        {item.art && <div className="v3-sl-art" aria-hidden="true"><AsciiArt kind="radar" /></div>}
      </article>
    </div>
  );
}
