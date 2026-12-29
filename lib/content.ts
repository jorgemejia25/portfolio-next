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
  /** The opening sentence. Parts with an `href` link to that project further down. */
  intro: [
    { text: 'I’m a full stack engineer in Guatemala City. I\u00a0work on the electronic signature platform at ' },
    { text: 'ProfitSolv', href: '#case-profitsolv' },
    { text: ' and lead the tech behind ' },
    { text: 'Daury', href: '#case-daury' },
    { text: ', an app for families caring for someone at home.' },
  ] as { text: string; href?: string }[],
  facts: [
    'React, Next.js, NestJS and Go. Five years in production.',
    'Open to remote roles on US Central time.',
  ],
};

/** One-line standfirsts under each sheet's heading. */
export const SHEETS = {
  work: 'Two products I work on now, and client work from 2024 to 2026.',
  experience: 'From freelance clients in three countries to a US legal-tech team.',
};

export type Case = {
  id: string;
  preset: PresetId;
  sector: string;
  name: string;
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
    id: 'profitsolv', preset: 'ledger', sector: 'Legal-tech', name: 'ProfitSolv',
    summary: 'Ship and maintain a legal-tech platform for electronic signatures and document management, serving millions of users across North America.',
    specs: [
      { label: 'Role', value: 'Full Stack Software Engineer' },
      { label: 'When', value: 'Dec 2025 – Present' },
      { label: 'Built with', value: 'Microservices · Claude Code' },
    ],
    result: { figure: '40%', label: 'faster deployments, after adding microservices on top of a legacy architecture' },
    highlights: [
      'Cut delivery time on recurring feature work with an automated workflow built on Claude Code: generation, review and documentation.',
      'Delivered a client portal solo, start to finish: development, nightly deployments, configuration and coordination with DevOps.',
      'Named by Miami-based leadership for delivery speed and technical judgment on cross-team initiatives.',
    ],
  },
  {
    id: 'daury', preset: 'pulse', sector: 'Healthtech', name: 'Daury', href: 'https://daury.cloud',
    summary: 'A family caregiving app: medication reminders with voice alerts, AI prescription reading, shift handoffs between caregivers and reports for the doctor. Made in Guatemala.',
    specs: [
      { label: 'Role', value: 'Tech Lead' },
      { label: 'When', value: '2026' },
      { label: 'Built with', value: 'React Native · Go · AI' },
    ],
    result: { figure: '1st', label: 'place in University Innovation at the ILAN Innovation Awards 2026, from the Israel Latin American Network Foundation' },
    highlights: [
      'Snap a prescription: AI reads the medications and builds the day’s activities.',
      'A care circle where the family hands off shifts with voice notes.',
      'A report for the doctor with adherence, mood and incidents, exportable to PDF.',
      'Designed around surveys with caregivers: 57% keep track of everything from memory alone.',
    ],
  },
  {
    id: 'pollo-brujo', preset: 'grid', sector: 'Foodtech', name: 'Pollo Brujo', href: 'https://pollobrujo.com.gt',
    summary: 'Website and online-ordering API for a major fast-food chain in Guatemala, part of a real-time delivery platform serving thousands of monthly active users.',
    specs: [
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'When', value: '2024 · at Orade' },
      { label: 'Built with', value: 'Angular · NestJS · API' },
    ],
    result: { figure: '1000s', label: 'of monthly active users' },
    highlights: [
      'Built the ordering API and the storefront that feeds it.',
      'Part of the real-time delivery platform built and scaled at Orade.',
      'Monitoring and traceability tooling gave operations direct visibility into order flow.',
    ],
  },
  {
    id: 'client-sites', preset: 'tide', sector: 'Web', name: 'Client sites',
    summary: 'Three launches for clients in 2026, from a corporate site for a fire-protection engineering firm to a fast, minimal web app.',
    specs: [
      { label: 'Role', value: 'Full Stack · Web' },
      { label: 'When', value: '2026' },
      { label: 'Built with', value: 'Next.js · React · SEO' },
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
  'I like talking with the people who will use the product, shaping what to build, then shipping it and keeping it running.',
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

/** Career on the timeline, in fractional years. */
const m = (year: number, month: number) => year + (month - 1) / 12;

export const ROLES = [
  {
    id: 'profitsolv', company: 'ProfitSolv', role: 'Full Stack Software Engineer', when: 'Dec 2025 – Now', where: 'Knoxville, TN · Remote',
    span: [m(2025, 12), 2027],
    points: [
      'Introduced an AI-first development workflow on Claude Code covering generation, review and documentation.',
      'Shape requirements with stakeholders, then own implementation end to end in English-first teams.',
    ],
  },
  {
    id: 'orade', company: 'Orade', role: 'Full Stack Developer', when: 'Oct 2022 – Dec 2025', where: 'Guatemala',
    span: [m(2022, 10), m(2025, 12)],
    points: [
      'Reduced call-center response times by 20% through chatbots and telephony API integrations.',
      'Built and scaled real-time delivery platforms serving thousands of monthly active users, including Pollo Brujo.',
      'Designed monitoring and traceability tooling that gave operations direct visibility into order flow.',
    ],
  },
  {
    id: 'freelance', company: 'Freelance', role: 'Full Stack Developer', when: 'Oct 2021 – Oct 2022', where: 'Guatemala · El Salvador · US',
    span: [m(2021, 10), m(2022, 10)],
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

export const EDUCATION = {
  when: '2023 – 2026', title: 'Universidad de San Carlos de Guatemala',
  text: 'B.S. in Computer Science and Systems Engineering. Coursework completed; thesis submitted and pending approval.',
};
