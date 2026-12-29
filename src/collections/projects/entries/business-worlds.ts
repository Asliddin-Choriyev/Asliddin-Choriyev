import { ProjectEntry } from '../types';

export const businessWorldsProject: ProjectEntry = {
  id: 'proj-business-worlds',
  slug: 'business-worlds-turnaround-sim',
  tier: 'selected',
  title: 'Business Worlds — Retail Business Simulation',
  tagline: 'Interactive web-based retail management simulation built with React, TypeScript, and Vite.',
  cardSummary:
    'Interactive React web simulation where players manage retail pricing, inventory, operations, and financial outcomes across rounds.',
  cardHighlights: [
    'Multi-turn retail management scenarios covering demand, inventory, and finance',
    'Interactive React dashboards for operational choices and financial reports',
    'Local browser save and load support for resuming simulation sessions',
  ],
  summary:
    'An educational business simulation web application built with React, TypeScript, and Vite. Players step through retail turnaround scenarios — making decisions on pricing, inventory, operating expenses, and unexpected market events — and inspect how their choices affect company finances and performance across rounds.',
  primaryCategory: 'Web & Full-Stack',
  architectureFlow: ['React Dashboards', 'Simulation Rules', 'Browser Save State'],
  tags: ['React', 'TypeScript', 'Vite', 'Vitest'],
  status: 'Fully working',
  statusNote: 'Fully working web simulation project with public source code on GitHub.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'React player dashboards for reviewing company performance, market events, and financial statements',
      'Turn-based retail simulation logic modeling demand, competition, inventory, and operating costs',
      'Decision planning views, end-of-round feedback, and local save/load session support',
    ],
  },
  technologies: {
    actuallyUsed: ['React', 'TypeScript', 'Vite', 'Vitest'],
  },
  capabilities: {
    workingCapabilities: [
      'Interactive multi-round retail business simulation in the browser',
      'Operational and financial review dashboards built in React',
      'Local save and load support for simulation progress',
    ],
    currentScope: 'Standalone client-side educational simulation project on GitHub.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/Business-Worlds',
      type: 'github',
    },
  ],
};
