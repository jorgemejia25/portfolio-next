// Personal sections. Facts come from the CV (Jorge-Mejia_CV_EN.pdf) and daury.cloud.
// The note is a first-person draft built from those facts: edit it freely.

export const NOTE = [
  'I’m Jorge, a full stack engineer in Guatemala City. I like owning the whole loop: talking with the people who will use the product, shaping what to build, then shipping it and keeping it running.',
  'For five years that has meant web apps, APIs and microservices in production, from a fast-food chain’s online ordering to a legal-tech platform used by millions. Today I work remotely with a US team, in English, on Central time.',
  'Outside the day job I lead the tech side of Daury, a caregiving app that started among friends who had all cared for someone at home, or watched someone do it.',
];

/** A "now" page in miniature. Update `NOW_UPDATED` whenever the lines change. */
export const NOW_UPDATED = 'Nov 2026';
export const NOW = [
  { label: 'Shipping', text: 'The legal-tech platform at ProfitSolv.' },
  { label: 'Building', text: 'Daury, opening early access in stages across Guatemala and Latin America.' },
  { label: 'Finishing', text: 'My B.S. thesis at USAC, submitted and pending approval.' },
  { label: 'Open to', text: 'Remote roles with international teams, on US Central time.' },
];

/** The automated development workflow introduced at ProfitSolv, step by step. */
export const SHIP = {
  intro: 'At ProfitSolv I introduced an automated development workflow built on Claude Code. This is how a change moves through it.',
  steps: [
    { name: 'Shape', text: 'Agree on the requirements with stakeholders before any code.' },
    { name: 'Generate', text: 'Claude Code drafts the recurring feature work.' },
    { name: 'Review', text: 'Every change goes through review inside the same workflow.' },
    { name: 'Document', text: 'Documentation is written with the change, so it stays current.' },
    { name: 'Ship', text: 'Nightly deployments, configuration and coordination with DevOps.' },
  ],
  results: [
    { value: 'Solo', label: 'a client portal delivered start to finish' },
    { value: 'Faster', label: 'delivery on recurring feature work' },
  ],
};

/**
 * One real quote, used with permission. Leave as null until you have one:
 * the Recognition section only shows it when it is set.
 */
export const QUOTE: { text: string; who: string; role: string } | null = null;

export const COLOPHON = [
  { label: 'Color', text: 'Añil and grana: the indigo and cochineal-red dyes Guatemala once exported.' },
  { label: 'Type', text: 'Schibsted Grotesk for words, Fragment Mono for data.' },
  { label: 'Plates', text: 'ASCII drawn live from small frame equations. They pause when off screen.' },
  { label: 'Stack', text: 'Next.js and React, built with Claude Code. No animation libraries.' },
];
