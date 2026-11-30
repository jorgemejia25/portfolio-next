// Case files. Every fact and number comes from the CV (Jorge-Mejia_CV_EN.pdf), daury.cloud or lib/data.ts.
import { projects, skills } from './data';
import type { PlateKind } from './ascii';

const project = (name: string) => projects.find((p) => p.name === name)!;
const daury = project('Daury');
const pollo = project('Pollo Brujo');

export type Case = {
  id: string;
  sector: string;
  name: string;
  href?: string;
  role: string;
  when: string;
  where?: string;
  art: PlateKind;
  summary: string;
  results: { value: string; label: string }[];
  groups?: { label: string; items: string[] }[];
  sites?: { name: string; href: string; role: string; text: string; tags: readonly string[] }[];
  tags?: readonly string[];
  /** Field notes: what the research found and what it changed. */
  field?: { stat: { value: string; label: string; source: string }; notes: { label: string; text: string }[] };
};

export const CASES: Case[] = [
  {
    id: 'daury', sector: 'Healthtech', name: 'Daury', href: daury.url,
    role: 'Tech Lead', when: '2026', where: 'Made in Guatemala', art: 'ecg',
    summary: daury.description,
    results: [
      { value: '1st', label: 'place, ILAN Innovation Awards 2026' },
      { value: '6', label: 'languages, built for Latin America' },
    ],
    groups: [
      {
        label: 'What it does',
        items: [
          'Reminders with voice alerts and a step-by-step guide for every activity of the day.',
          'Snap a prescription: AI reads the medications and builds the activities.',
          'A care circle where the family hands off shifts with voice notes.',
          'A report for the doctor with adherence, mood and incidents, exportable to PDF.',
        ],
      },
      {
        label: 'Model',
        items: [
          'Free for any family. Plus at $7.99/mo for several caregivers. Business at $116/mo for clinics and care centers.',
          'Early access is opening in stages across Guatemala and Latin America.',
        ],
      },
    ],
    field: {
      stat: { value: '57%', label: 'of caregivers keep track of everything from memory alone.', source: 'daury.cloud' },
      notes: [
        { label: 'Where it started', text: 'Pills at odd hours, shifts nobody writes down, appointments where the important things get forgotten. We lived it with our own families before writing a line of code.' },
        { label: 'What we found', text: 'Care runs on memory, scattered notes and messages lost in the family chat. The caregiver carries everything, almost always in silence.' },
        { label: 'What it changed', text: 'One activity at a time, read out loud, with large text and no medical jargon. It works offline, and you can start as a guest without an account.' },
        { label: 'The name', text: 'Daury comes from “Daughter” by Pearl Jam: a reminder of who it is for, the daughters, sons and families who care.' },
      ],
    },
    tags: daury.tags,
  },
  {
    id: 'profitsolv', sector: 'Legal-tech', name: 'ProfitSolv',
    role: 'Full Stack Software Engineer', when: 'Dec 2025 – Present', where: 'Knoxville, TN · Remote', art: 'grid',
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
  },
  {
    id: 'pollo-brujo', sector: 'Foodtech', name: 'Pollo Brujo', href: pollo.url,
    role: 'Full Stack Developer', when: '2024', where: 'Built at Orade', art: 'contours',
    summary: 'Website and online-ordering API for a major fast-food chain in Guatemala, part of the real-time delivery platform serving thousands of monthly active users.',
    results: [{ value: '1000s', label: 'of monthly active users on the delivery platform' }],
    tags: pollo.tags,
  },
  {
    id: 'client-sites', sector: 'Web', name: 'Client sites',
    role: 'Full Stack and web development', when: '2026', where: 'Guatemala', art: 'ripple',
    summary: 'Three launches for clients, from a corporate site to a fast web app.',
    results: [{ value: '3', label: 'launched in 2026' }],
    sites: ['INSFIRE Guatemala', 'IxchelNet', 'TABGT'].map((n) => {
      const p = project(n);
      return { name: p.name, href: p.url, role: p.role.replace('Fullstack', 'Full Stack'), text: p.description, tags: p.tags };
    }),
  },
];

/** Skills from lib/data.ts, each with the cases that put it to work (matched from case tags and the CV). */
const USED_IN: Record<string, string[]> = {
  frontend: ['daury', 'pollo-brujo', 'client-sites'],
  backend: ['profitsolv', 'pollo-brujo'],
  ai: ['profitsolv', 'daury'],
};
const LABEL: Record<string, string> = { ai: 'AI' };

export const TOOLKIT: { group: string; items: string; usedIn: string[] }[] = [
  ...skills.map(([key, items]) => ({ group: LABEL[key] ?? key[0].toUpperCase() + key.slice(1), items, usedIn: USED_IN[key] ?? [] })),
  { group: 'Languages', items: 'Spanish (native); English, professional working proficiency (C1 self-assessed, B2 certified by UVG), used daily in meetings, docs and code review', usedIn: [] },
];
