// Every fact and number comes from the CV (Jorge-Mejia_CV_EN.pdf) and daury.cloud.
import type { PresetId } from './presets';

export const PROFILE = {
  name: 'Jorge Mejía',
  role: 'Full Stack Software Engineer',
  email: 'devjorgemejia@gmail.com',
  phone: { label: '+502 3157 3100', href: 'tel:+50231573100' },
  city: 'Guatemala City',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jorge-andr%C3%A9s-mej%C3%ADa-621596219/' },
    { label: 'GitHub', href: 'https://github.com/jorgemejia25' },
    { label: 'X', href: 'https://x.com/jorge___mejia' },
    { label: 'Instagram', href: 'https://www.instagram.com/jorgemejia___/' },
  ],
};

export type Spec = { label: string; value: string };

export const HERO = {
  first: 'Jorge',
  last: 'Mejía',
  lede: 'I own the whole loop: talk with the people who use the product, shape what to build, ship it and keep it running.',
  proof: 'Five years of web apps, APIs and microservices in production. Today, a legal-tech platform at ProfitSolv used by millions across North America.',
  specs: [
    { label: 'Based in', value: 'Guatemala City · UTC−6' },
    { label: 'Focus', value: 'Web apps · APIs · Microservices' },
    { label: 'Ships as', value: 'React · Next.js · NestJS · Go' },
    { label: 'Now', value: 'ProfitSolv · Remote' },
  ] satisfies Spec[],
};

/** One-line standfirsts under each sheet's heading. */
export const SHEETS = {
  work: 'Four plates from five years in production. Each is a live 10-second loop: scrub it or pause it.',
  about: 'Full stack, from the first conversation to the nightly deploy.',
  experience: 'From freelance clients in three countries to a US legal-tech team.',
};

export const STATS = [
  { value: '40%', label: 'faster deployments at ProfitSolv' },
  { value: '1st', label: 'place, ILAN Innovation Awards 2026' },
  { value: '5 yrs', label: 'shipping software in production' },
  { value: 'Millions', label: 'of users across North America' },
];

export type Case = {
  id: string;
  preset: PresetId;
  sector: string;
  name: string;
  tag: string;
  href?: string;
  summary: string;
  /** The one number worth reading first. */
  result: { figure: string; label: string };
  specs: Spec[];
  highlights: string[];
  sites?: { name: string; href: string; text: string }[];
};

export const CASES: Case[] = [
  {
    id: 'profitsolv', preset: 'ledger', sector: 'Legal-tech', name: 'ProfitSolv', tag: '<SignaturePlatform />',
    summary: 'Ship and maintain a legal-tech platform for electronic signatures and document management, serving millions of users across North America.',
    specs: [
      { label: 'Role', value: 'Full Stack Software Engineer' },
      { label: 'When', value: 'Dec 2025 – Present' },
      { label: 'Ships as', value: 'Microservices · Claude Code' },
    ],
    result: { figure: '40%', label: 'faster deployments' },
    highlights: [
      'Improved deployment speed and efficiency by 40% with microservice-based solutions on top of a legacy architecture.',
      'Cut delivery time on recurring feature work with an automated workflow built on Claude Code: generation, review and documentation.',
      'Delivered a client portal solo, start to finish: development, nightly deployments, configuration and coordination with DevOps.',
      'Named by Miami-based leadership for delivery speed and technical judgment on cross-team initiatives.',
    ],
  },
  {
    id: 'daury', preset: 'pulse', sector: 'Healthtech', name: 'Daury', tag: '<CaregivingApp />', href: 'https://daury.cloud',
    summary: 'A family caregiving app: medication reminders with voice alerts, AI prescription reading, shift handoffs between caregivers and reports for the doctor. Made in Guatemala.',
    specs: [
      { label: 'Role', value: 'Tech Lead' },
      { label: 'When', value: '2026' },
      { label: 'Ships as', value: 'React Native · Go · AI' },
    ],
    result: { figure: '1st', label: 'place, ILAN Innovation Awards 2026' },
    highlights: [
      'Snap a prescription: AI reads the medications and builds the day’s activities.',
      'A care circle where the family hands off shifts with voice notes.',
      'A report for the doctor with adherence, mood and incidents, exportable to PDF.',
      'Designed around surveys with caregivers: 57% keep track of everything from memory alone.',
    ],
  },
  {
    id: 'pollo-brujo', preset: 'grid', sector: 'Foodtech', name: 'Pollo Brujo', tag: '<OnlineOrdering />', href: 'https://pollobrujo.com.gt',
    summary: 'Website and online-ordering API for a major fast-food chain in Guatemala, part of a real-time delivery platform serving thousands of monthly active users.',
    specs: [
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'When', value: '2024 · at Orade' },
      { label: 'Ships as', value: 'Angular · NestJS · API' },
    ],
    result: { figure: '1000s', label: 'of monthly active users' },
    highlights: [
      'Built the ordering API and the storefront that feeds it.',
      'Part of the real-time delivery platform built and scaled at Orade.',
      'Monitoring and traceability tooling gave operations direct visibility into order flow.',
    ],
  },
  {
    id: 'client-sites', preset: 'tide', sector: 'Web', name: 'Client sites', tag: '<Launches count={3} />',
    summary: 'Three launches for clients in 2026, from a corporate site for a fire-protection engineering firm to a fast, minimal web app.',
    specs: [
      { label: 'Role', value: 'Full Stack · Web' },
      { label: 'When', value: '2026' },
      { label: 'Ships as', value: 'Next.js · React · SEO' },
    ],
    result: { figure: '3', label: 'sites launched in 2026' },
    highlights: [],
    sites: [
      { name: 'INSFIRE Guatemala', href: 'https://www.insfiregt.com', text: 'Corporate site: services, certifications and projects.' },
      { name: 'IxchelNet', href: 'https://ixchelnet.vercel.app', text: 'Clear service presentation, modern web experience.' },
      { name: 'TABGT', href: 'https://tabgt.vercel.app', text: 'Web app built for fast navigation.' },
    ],
  },
];

export const SHIP = {
  intro: 'At ProfitSolv I introduced an automated development workflow built on Claude Code. One loop, five steps, every change.',
  steps: [
    { name: 'Shape', text: 'Agree on requirements with stakeholders before any code.' },
    { name: 'Generate', text: 'Claude Code drafts the recurring feature work.' },
    { name: 'Review', text: 'Every change is reviewed inside the same workflow.' },
    { name: 'Document', text: 'Docs are written with the change, so they stay current.' },
    { name: 'Ship', text: 'Nightly deployments and coordination with DevOps.' },
  ],
};

export const NOTE = [
  'I’m Jorge, a full stack engineer in Guatemala City. I like owning the whole loop: talking with the people who will use the product, shaping what to build, then shipping it and keeping it running.',
  'For five years that has meant web apps, APIs and microservices in production, from a fast-food chain’s online ordering to a legal-tech platform used by millions. Today I work remotely with a US team, in English, on Central time.',
  'Outside the day job I lead the tech side of Daury, a caregiving app that started among friends who had all cared for someone at home.',
];

export const NOW_UPDATED = 'Nov 2026';
export const NOW: Spec[] = [
  { label: 'Shipping', value: 'The legal-tech platform at ProfitSolv' },
  { label: 'Building', value: 'Daury, early access across Latin America' },
  { label: 'Finishing', value: 'B.S. thesis at USAC, pending approval' },
  { label: 'Open to', value: 'Remote roles on US Central time' },
];

/** Career on a 2021.5 → 2027 axis, in fractional years. */
export const AXIS = { from: 2021.5, to: 2027, years: [2022, 2023, 2024, 2025, 2026] };
const m = (year: number, month: number) => year + (month - 1) / 12;

export const ROLES = [
  {
    id: 'profitsolv', company: 'ProfitSolv', role: 'Full Stack Software Engineer', when: 'Dec 2025 – Now', where: 'Knoxville, TN · Remote',
    span: [m(2025, 12), 2027], current: true,
    points: [
      'Improved deployment speed and efficiency by 40% by integrating microservices on top of a legacy architecture.',
      'Introduced an AI-first development workflow on Claude Code covering generation, review and documentation.',
      'Shape requirements with stakeholders, then own implementation end to end in English-first teams.',
    ],
  },
  {
    id: 'orade', company: 'Orade', role: 'Full Stack Developer', when: 'Oct 2022 – Dec 2025', where: 'Guatemala',
    span: [m(2022, 10), m(2025, 12)], current: false,
    points: [
      'Reduced call-center response times by 20% through chatbots and telephony API integrations.',
      'Built and scaled real-time delivery platforms serving thousands of monthly active users, including Pollo Brujo.',
      'Designed monitoring and traceability tooling that gave operations direct visibility into order flow.',
    ],
  },
  {
    id: 'freelance', company: 'Freelance', role: 'Full Stack Developer', when: 'Oct 2021 – Oct 2022', where: 'Guatemala · El Salvador · US',
    span: [m(2021, 10), m(2022, 10)], current: false,
    points: [
      'Cut page load times by nearly half on e-commerce platforms and admin tools through targeted optimization.',
      'Led the full lifecycle of custom web applications for corporate clients in three countries.',
      'Kept production applications available and scalable with ongoing maintenance and direct client support.',
    ],
  },
] as const;

export const TOOLKIT: Spec[] = [
  { label: 'Frontend', value: 'React, Next.js, Angular, TypeScript' },
  { label: 'Backend', value: 'Node.js, NestJS, .NET, Go, REST, GraphQL, Microservices' },
  { label: 'Data', value: 'PostgreSQL, MongoDB, MySQL, SQL Server' },
  { label: 'Cloud', value: 'AWS (EC2, S3), Docker, CI/CD, Git' },
  { label: 'AI', value: 'Claude Code: generation, review and documentation workflows' },
  { label: 'Languages', value: 'Spanish (native) · English (professional)' },
];

export const RECOGNITION = [
  {
    when: 'Oct 26, 2026', big: '1st', title: 'ILAN Innovation Awards 2026',
    text: 'University Innovation category, awarded to Daury by the Israel Latin American Network Foundation for innovation, social impact and growth potential.',
  },
  {
    when: '2023 – 2026', big: 'B.S.', title: 'Universidad de San Carlos de Guatemala',
    text: 'Computer Science and Systems Engineering. Coursework completed; thesis submitted and pending approval.',
  },
];

export const COLOPHON: Spec[] = [
  { label: 'Type', value: 'Geist, one family for everything' },
  { label: 'Numerals', value: 'Maya dot-and-bar beside each sheet number' },
  { label: 'Plates', value: 'WebGL dot, line, square and diamond screens; every name is printed in one' },
  { label: 'Loop', value: '10s · seamless · paused off screen' },
  { label: 'Stack', value: 'Next.js · React · no animation libraries' },
];
