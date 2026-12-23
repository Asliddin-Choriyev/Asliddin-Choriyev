import { ProjectEntry } from '../types';

export const bozorchiAiProject: ProjectEntry = {
  id: 'proj-bozorchi-ai',
  slug: 'bozorchi-ai-mini-app',
  title: 'Bozorchi AI — Wholesale Market Mini App',
  tagline: 'React + TypeScript Telegram Mini App prototype for wholesale market price tracking and group orders.',
  summary:
    'Competition prototype built for the Lumora IT Case Competition. Combines a trilingual React and TypeScript Telegram Mini App interface for Tashkent wholesale markets with a companion python-telegram-bot WebApp launcher.',
  primaryCategory: 'Web & Mini Apps',
  tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'python-telegram-bot'],
  status: 'Competition Prototype',
  statusNote: 'Hackathon / case competition UI and Telegram Mini App prototype using mock market datasets.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Built a mobile-first Telegram Mini App frontend in React 18, TypeScript, Tailwind CSS, and Vite',
      'Implemented Shop Owner and Supplier role switching with Uzbek, Russian, and English localization',
      'Created interactive wholesale price boards, custom 30-day SVG price trend charts, and neighborhood group order pooling flows',
      'Wrote a companion python-telegram-bot script launching the Mini App via Telegram WebAppInfo',
    ],
  },
  technologies: {
    actuallyUsed: ['React 18', 'TypeScript', 'Tailwind CSS', 'Vite', 'python-telegram-bot'],
  },
  capabilities: {
    workingCapabilities: [
      'Trilingual (Uzbek, Russian, English) mobile Mini App interface',
      'Role switching between Shop Owner and Supplier views',
      'Market price comparison board and 30-day SVG trend visualization',
      'Group order pooling UI flow and companion Telegram bot launcher',
    ],
    currentScope:
      'Competition prototype backed by structured client-side mock data rather than a live marketplace database.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/bozorchi_ai',
      type: 'github',
    },
  ],
};
