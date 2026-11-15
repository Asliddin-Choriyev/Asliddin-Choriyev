import { ProjectEntry } from '../types';

export const webDigitalExperiments: ProjectEntry = {
  id: 'proj-web-digital-experiments',
  slug: 'web-development-digital-experiments',
  title: 'Web Development & Digital Experiments',
  tagline: 'Practical explorations in modern web engineering, Telegram bots, and automation utilities.',
  summary:
    'An ongoing collection of digital experiments, Telegram bots, and web interfaces. Serves as a practical testbed to apply programming principles, understand full software lifecycles, and turn ideas into working prototypes.',
  primaryCategory: 'Web Development',
  tags: ['Web Development', 'Telegram Bots', 'Python', 'TypeScript', 'React', 'Ongoing'],
  status: 'Ongoing',
  statusNuance: 'Continuous exploration & iterative prototype development',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Creator & Developer',
    personalContribution: [
      'Building interactive web user interfaces using semantic HTML, modern CSS/Tailwind, and React',
      'Developing automated Telegram bots for quick information access, alerts, and workflow tasks',
      'Implementing Python automation scripts for routine desktop and local file management',
      'Deploying reproducible prototypes and managing source code with Git and GitHub',
    ],
  },
  problemAndContext: {
    summary:
      'Gaining authentic engineering competence requires continuous hands-on practice beyond university coursework. Building small, focused utilities provides immediate feedback on design, code structure, and usability.',
    keyFrictions: [
      'Abstract programming concepts fade quickly without regular application to concrete projects',
      'Modern web technologies require practical experience with bundlers, styling engines, and version control',
    ],
  },
  proposedSolution: {
    summary:
      'An active portfolio of modular experiments—spanning responsive web applications, Telegram bots, and local scripts—developed with clean version control and incremental improvements.',
    keyMechanisms: [
      'Interactive web interfaces built with modern component architectures',
      'Telegram bot endpoints providing automated responses and command processing',
      'Version-controlled Git repositories tracking commits and iterative enhancements',
    ],
  },
  technologies: {
    actuallyUsed: ['JavaScript / TypeScript', 'React', 'HTML5 & Modern CSS', 'Tailwind CSS', 'Python', 'Telegram Bot API', 'Git & GitHub'],
    plannedOrEvaluated: ['Next.js', 'PostgreSQL / SQLite', 'REST API backends', 'Cloudflare Pages / Workers'],
  },
  capabilities: {
    workingCapabilities: [
      'Responsive personal portfolio website with dynamic content collections and hash routing',
      'Telegram bot prototypes handling interactive commands and structured messages',
      'Utility Python scripts automating desktop files and local data tasks',
    ],
    currentWork: [
      'Documenting and publishing individual experiment repositories on GitHub',
      'Exploring clean component patterns and accessible user interfaces',
    ],
    plannedCapabilities: [
      'Adding dedicated screenshots and repository links for each discrete tool',
      'Developing full-stack prototypes with lightweight local databases',
    ],
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Building self-contained, lightweight experiments rather than monolithic applications',
      rationale: 'Allows rapid iteration and testing of distinct technologies without heavy overhead.',
      tradeoff: 'Requires maintaining separate repositories and modular documentation.',
    },
  ],
  challengesAndLessons: [
    'Building responsive interfaces requires strict attention to mobile viewports, touch targets, and typography hierarchy.',
    'Consistent commit discipline makes revisiting and expanding older experiment prototypes far easier.',
  ],
};
