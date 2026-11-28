// Every fact and number here comes from the CV (Jorge-Mejia_CV_EN.pdf). Do not add claims that are not in it.

export const EMAIL = 'devjorgemejia@gmail.com';
export const PHONE = { label: '+502 3157 3100', href: 'tel:+50231573100' };

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jorge-andr%C3%A9s-mej%C3%ADa-621596219/' },
  { label: 'GitHub', href: 'https://github.com/jorgemejia25' },
  { label: 'X', href: 'https://x.com/jorge___mejia' },
  { label: 'Instagram', href: 'https://www.instagram.com/jorgemejia___/' },
];

export const nav = [
  { label: 'Highlights', href: '#highlights' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Highlight tiles. `lead` is the part painted with the spectrum gradient; `rest` follows in black.
 * `detail` opens behind the + button.
 */
export type Highlight = {
  id: string;
  lead: string;
  rest: string;
  source: string;
  detail: string;
  layout: 'tall' | 'band' | 'small';
  ring?: number;
};

export const highlights: Highlight[] = [
  {
    id: 'users', layout: 'tall', lead: 'Millions', rest: 'of people. One platform.', source: 'ProfitSolv · Dec 2025 – Present',
    detail: 'I ship and maintain a legal-tech platform for electronic signatures and document management that serves millions of users across North America.',
  },
  {
    id: 'deploys', layout: 'tall', ring: 40, lead: '40%', rest: 'faster deployments.', source: 'ProfitSolv',
    detail: 'Designed and integrated microservice-based solutions on top of a legacy architecture, improving deployment speed and efficiency by 40%.',
  },
  {
    id: 'ilan', layout: 'band', lead: '1st place.', rest: 'ILAN Awards 2026.', source: 'University Innovation · for Daury',
    detail: 'Daury took first place in the University Innovation category at the ILAN Awards 2026, Innovation Network Guatemala, on October 26, 2026.',
  },
  {
    id: 'calls', layout: 'small', lead: '20%', rest: 'faster call-center responses.', source: 'Orade',
    detail: 'Reduced call-center response times by 20% through chatbots and telephony API integrations.',
  },
  {
    id: 'speed', layout: 'small', lead: 'Nearly half', rest: 'the page load time.', source: 'Freelance',
    detail: 'Cut page load times by nearly half on delivered e-commerce platforms and administrative tools through targeted performance optimization.',
  },
  {
    id: 'years', layout: 'small', lead: '5 years', rest: 'in production.', source: 'Since Oct 2021',
    detail: 'Five years building web apps, REST APIs and microservices for legal-tech, delivery and corporate platforms, for clients in Guatemala, El Salvador and the United States.',
  },
];

/** Gradient stops for each project's cover. */
export type Cover = [string, string, string];

export type Project = {
  name: string;
  url: string;
  year: string;
  category: string;
  role: string;
  description: string;
  tags: string[];
  award?: string;
  cover: Cover;
};

export const projects: Project[] = [
  {
    name: 'Daury', url: 'https://daury-gt.vercel.app', year: '2026', category: 'Healthtech', role: 'Tech Lead',
    award: '1st place, ILAN Awards 2026',
    description: 'Helps families and care centers manage medication for older adults. It reads prescriptions with AI, organizes each treatment, sends reminders and keeps a history the doctor can review. Built in Spanish, with pricing designed for Guatemala.',
    tags: ['React Native', 'Go', 'AI', 'Product Design'],
    cover: ['#c9a7ff', '#f49ad8', '#ffbe8a'],
  },
  {
    name: 'Pollo Brujo', url: 'https://pollobrujo.com.gt', year: '2024', category: 'Foodtech', role: 'Full Stack Developer',
    description: 'The website and online-ordering API for a major fast-food chain in Guatemala, part of a real-time delivery platform serving thousands of monthly active users.',
    tags: ['Angular', 'NestJS', 'API'],
    cover: ['#ff9a5a', '#ffc14d', '#ffe38a'],
  },
  {
    name: 'INSFIRE Guatemala', url: 'https://www.insfiregt.com', year: '2026', category: 'Corporate', role: 'Web Developer',
    description: 'Corporate website for a fire protection engineering company, showcasing its services, certifications and projects.',
    tags: ['Next.js', 'UI', 'SEO'],
    cover: ['#ff6b6b', '#ff8f5a', '#ffc08a'],
  },
  {
    name: 'IxchelNet', url: 'https://ixchelnet.vercel.app', year: '2026', category: 'Web', role: 'Full Stack Developer',
    description: 'A website for IxchelNet focused on a clear presentation of its services and a modern web experience.',
    tags: ['Next.js', 'Frontend'],
    cover: ['#7aa7ff', '#a99bff', '#e3a6ff'],
  },
  {
    name: 'TABGT', url: 'https://tabgt.vercel.app', year: '2026', category: 'Web App', role: 'Full Stack Developer',
    description: 'A web app built for fast navigation and a clean, minimal experience.',
    tags: ['Next.js', 'React'],
    cover: ['#5fd3a6', '#6cc4f0', '#a7b8ff'],
  },
];

export type Role = {
  id: string;
  company: string;
  role: string;
  when: string;
  where: string;
  current?: boolean;
  results: { value: string; label: string }[];
  points: string[];
};

export const roles: Role[] = [
  {
    id: 'profitsolv', company: 'ProfitSolv', role: 'Full Stack Software Engineer', when: 'Dec 2025 – Present', where: 'Knoxville, TN · Remote', current: true,
    results: [
      { value: '40%', label: 'faster deployments' },
      { value: 'Millions', label: 'of users' },
      { value: 'Solo', label: 'client portal, end to end' },
    ],
    points: [
      'Improved deployment speed and efficiency by 40% by designing and integrating microservices on top of a legacy architecture.',
      'Cut delivery time on recurring feature work with an automated workflow built on Claude Code for code generation, review and documentation.',
      'Launched complete products AI-first, including a client portal delivered solo: development, nightly deployments, configuration and DevOps coordination.',
      'Ship and maintain a legal-tech platform for e-signatures and document management used by millions across North America.',
      'Recognized by Miami-based leadership for delivery speed and technical judgment on cross-team initiatives.',
    ],
  },
  {
    id: 'orade', company: 'Orade', role: 'Full Stack Developer', when: 'Oct 2022 – Dec 2025', where: 'Guatemala',
    results: [
      { value: '20%', label: 'faster response times' },
      { value: '1000s', label: 'of monthly active users' },
    ],
    points: [
      'Reduced call-center response times by 20% through chatbots and telephony API integrations.',
      'Built and scaled real-time delivery platforms serving thousands of monthly active users, including Pollo Brujo.',
      'Gave operations direct visibility into order flow with monitoring and traceability tooling.',
    ],
  },
  {
    id: 'freelance', company: 'Freelance', role: 'Full Stack Developer', when: 'Oct 2021 – Oct 2022', where: 'InsfireGT · Lab & Med El Salvador · Allies Bar Georgia',
    results: [
      { value: '≈½', label: 'the page load time' },
      { value: '3', label: 'countries served' },
    ],
    points: [
      'Cut page load times by nearly half on e-commerce platforms and admin tools through targeted performance work.',
      'Led the full development lifecycle of custom web apps for clients in Guatemala, El Salvador and the United States.',
      'Kept production apps available and scalable with ongoing maintenance and direct client support.',
    ],
  },
];

export const specs: { label: string; items: string[] }[] = [
  { label: 'Frontend', items: ['React, Next.js, Angular, TypeScript'] },
  { label: 'Backend', items: ['Node.js, NestJS, .NET', 'REST APIs, GraphQL, microservices'] },
  { label: 'Databases', items: ['PostgreSQL, MongoDB, MySQL, SQL Server'] },
  { label: 'Cloud & delivery', items: ['AWS (EC2, S3), Docker', 'CI/CD pipelines, Git'] },
  { label: 'AI workflow', items: ['Claude Code', 'Automated code generation, review and documentation'] },
  { label: 'Education', items: ['B.S. Computer Science & Systems Engineering', 'Universidad de San Carlos de Guatemala, 2023–2026', 'Thesis submitted, pending approval'] },
  { label: 'Languages', items: ['Spanish, native', 'English, professional working proficiency (C1 self-assessed, B2 certified by UVG)'] },
  { label: 'Interests', items: ['Scalable software architecture, microservices, cloud computing and API design'] },
];
