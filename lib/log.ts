// Ship log content. Every fact and number comes from the CV (Jorge-Mejia_CV_EN.pdf) or lib/data.ts.
import { projects } from './data';

const project = (name: string) => projects.find((p) => p.name === name)!;

export type Kind = 'Role' | 'Product' | 'Award' | 'Education';
export type Lane = 'Roles' | 'Products' | 'Recognition' | 'Education';

export type Entry = {
  id: string;
  kind: Kind;
  title: string;
  role?: string;
  when: string;
  where?: string;
  href?: string;
  summary: string;
  results?: { value: string; label: string }[];
  groups?: { label: string; items: string[] }[];
  sub?: { name: string; href: string; role: string; text: string; tags: readonly string[] }[];
  tags?: readonly string[];
  art?: boolean;
  current?: boolean;
  /** Timeline placement in fractional years; precision says how exact the dates are. */
  span: { lane: Lane; row: number; start: number; end: number; precision: 'month' | 'year' | 'point'; label: string };
};

const m = (year: number, month: number) => year + (month - 1) / 12;
export const AXIS = { from: 2021.5, to: 2027, years: [2022, 2023, 2024, 2025, 2026] };

const daury = project('Daury');
const pollo = project('Pollo Brujo');

// Ordered by most recent activity first.
export const ENTRIES: Entry[] = [
  {
    id: 'profitsolv', kind: 'Role', current: true,
    title: 'ProfitSolv', role: 'Full Stack Software Engineer', when: 'Dec 2025 – Present', where: 'Knoxville, TN · Remote',
    summary: 'Ship and maintain a legal-tech platform for electronic signatures and document management serving millions of users across North America.',
    results: [
      { value: '40%', label: 'faster, more efficient deployments' },
      { value: 'Millions', label: 'of users across North America' },
    ],
    groups: [
      {
        label: 'Engineering',
        items: [
          'Improved deployment speed and efficiency by 40% by designing and integrating microservice-based solutions on top of a legacy architecture.',
          'Cut delivery time on recurring feature work by introducing an automated development workflow built on Claude Code, covering code generation, review, and documentation.',
          'Launched complete products with an AI-first approach, including a client portal delivered solo from start to finish: development, nightly deployments, configuration, and coordination with DevOps.',
        ],
      },
      {
        label: 'Product & team',
        items: [
          'Named by Miami-based leadership for delivery speed and technical judgment on cross-team initiatives.',
          'Shape requirements with stakeholders, then own implementation end to end in English-first multicultural teams.',
        ],
      },
    ],
    span: { lane: 'Roles', row: 0, start: m(2025, 12), end: 2027, precision: 'month', label: 'ProfitSolv' },
  },
  {
    id: 'ilan', kind: 'Award',
    title: '1st place, ILAN Awards 2026', role: 'University Innovation', when: 'Oct 26, 2026', where: 'Innovation Network (ILAN) Guatemala',
    summary: 'First place in the University Innovation category, awarded for Daury.',
    results: [{ value: '1st', label: 'place, University Innovation' }],
    span: { lane: 'Recognition', row: 0, start: m(2026, 10), end: m(2026, 10), precision: 'point', label: '1st · ILAN' },
  },
  {
    id: 'daury', kind: 'Product', art: true, href: daury.url,
    title: 'Daury', role: 'Tech Lead', when: '2026', where: 'Healthtech',
    summary: daury.description,
    groups: [{
      label: 'What it does',
      items: [
        'Reads prescriptions with AI and organizes each treatment.',
        'Sends medication reminders and keeps a history the doctor can review.',
        'Built in Spanish, with pricing designed for Guatemala.',
        'Designed around surveys and conversations with caregivers.',
      ],
    }],
    results: [{ value: '1st', label: 'ILAN Awards 2026' }],
    tags: daury.tags,
    span: { lane: 'Products', row: 0, start: 2026, end: 2027, precision: 'year', label: 'Daury' },
  },
  {
    id: 'sites', kind: 'Product', href: project('INSFIRE Guatemala').url,
    title: 'Client websites & web app', when: '2026', where: 'Guatemala',
    summary: 'Three launches for clients, from a corporate site to a fast web app.',
    results: [{ value: '3', label: 'launched in 2026' }],
    sub: ['INSFIRE Guatemala', 'IxchelNet', 'TABGT'].map((n) => {
      const p = project(n);
      return { name: p.name, href: p.url, role: p.role.replace('Fullstack', 'Full Stack'), text: p.description, tags: p.tags };
    }),
    span: { lane: 'Products', row: 1, start: 2026, end: 2027, precision: 'year', label: '3 client sites' },
  },
  {
    id: 'usac', kind: 'Education',
    title: 'Universidad de San Carlos de Guatemala', role: 'B.S. Computer Science and Systems Engineering', when: '2023 – 2026', where: 'Guatemala City',
    summary: 'Coursework completed; thesis submitted and pending approval.',
    span: { lane: 'Education', row: 0, start: 2023, end: 2027, precision: 'year', label: 'USAC · B.S.' },
  },
  {
    id: 'orade', kind: 'Role',
    title: 'Orade', role: 'Full Stack Developer', when: 'Oct 2022 – Dec 2025', where: 'Guatemala',
    summary: 'Real-time delivery platforms, call-center automation and operations tooling.',
    results: [
      { value: '20%', label: 'faster call-center response times' },
      { value: '1000s', label: 'of monthly active users' },
    ],
    groups: [{
      label: 'Highlights',
      items: [
        'Reduced call-center response times by 20% through chatbots and telephony API integrations.',
        'Built and scaled real-time delivery platforms serving thousands of monthly active users, including Pollo Brujo.',
        'Gave operations direct visibility into order flow by designing monitoring and traceability tooling.',
      ],
    }],
    span: { lane: 'Roles', row: 0, start: m(2022, 10), end: m(2025, 12), precision: 'month', label: 'Orade' },
  },
  {
    id: 'pollo', kind: 'Product', href: pollo.url,
    title: 'Pollo Brujo', role: pollo.role.replace('Fullstack', 'Full Stack'), when: '2024', where: 'Foodtech · built at Orade',
    summary: 'Website and online-ordering API for a major fast-food chain in Guatemala, part of the real-time delivery platform serving thousands of monthly active users.',
    tags: pollo.tags,
    span: { lane: 'Products', row: 0, start: 2024, end: 2025, precision: 'year', label: 'Pollo Brujo' },
  },
  {
    id: 'freelance', kind: 'Role',
    title: 'Freelance', role: 'Full Stack Developer', when: 'Oct 2021 – Oct 2022', where: 'InsfireGT · Lab & Med El Salvador · Allies Bar Georgia',
    summary: 'Custom web applications, e-commerce platforms and admin tools for corporate clients.',
    results: [
      { value: '≈½', label: 'the page load time after optimization' },
      { value: '3', label: 'countries: Guatemala, El Salvador, US' },
    ],
    groups: [{
      label: 'Highlights',
      items: [
        'Cut page load times by nearly half on delivered e-commerce platforms and administrative tools through targeted performance optimization.',
        'Led the full software development lifecycle on custom web applications for corporate clients across Guatemala, El Salvador, and the United States.',
        'Kept production applications available and scalable through ongoing maintenance and direct client support.',
      ],
    }],
    span: { lane: 'Roles', row: 0, start: m(2021, 10), end: m(2022, 10), precision: 'month', label: 'Freelance' },
  },
];

export const LANES: { lane: Lane; rows: number }[] = [
  { lane: 'Roles', rows: 1 },
  { lane: 'Products', rows: 2 },
  { lane: 'Recognition', rows: 1 },
  { lane: 'Education', rows: 1 },
];

/** Profile facts from the CV summary and additional information. */
export const PROFILE = [
  { value: '5 yrs', label: 'building web apps, REST APIs and microservices in production' },
  { value: '3', label: 'sectors: legal-tech, delivery and corporate platforms' },
  { value: 'US Central', label: 'time overlap; daily English with remote teams' },
];
