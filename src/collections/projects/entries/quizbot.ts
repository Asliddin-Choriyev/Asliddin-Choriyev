import { ProjectEntry } from '../types';

export const quizbotProject: ProjectEntry = {
  id: 'proj-quizbot',
  slug: 'quizbot-telegram-assessment-bot',
  title: 'QuizBot — Telegram Assessment Platform',
  tagline: 'Asynchronous Python Telegram bot with SQLite persistence and bulk Excel question import.',
  summary:
    'An independently engineered asynchronous Telegram quiz and examination bot built with aiogram 3 and SQLite (WAL mode). Structured with modular handlers, custom authentication and database session middlewares, and admin tooling for importing and managing subject test banks.',
  primaryCategory: 'Python & Telegram Bots',
  tags: ['Python', 'aiogram 3', 'aiosqlite', 'SQLite', 'openpyxl', 'pytest'],
  status: 'Active Build',
  statusNote: 'Actively maintained open-source repository (60+ commits on GitHub).',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Designed normalized SQLite tables (WAL mode) with async data access via aiosqlite',
      'Structured modular aiogram 3 routers across admin, student, group, and common handlers with custom DB and auth middlewares',
      'Built an Excel/CSV bulk question importer using openpyxl alongside admin result export and live SQLite backup commands',
      'Implemented timed individual quiz sessions, mistake review workflows, and bilingual (Uzbek/English) interfaces',
    ],
  },
  technologies: {
    actuallyUsed: ['Python', 'aiogram 3', 'aiosqlite (SQLite)', 'openpyxl', 'pytest'],
  },
  capabilities: {
    workingCapabilities: [
      'Normalized async SQLite database running in WAL mode',
      'Bulk Excel and CSV quiz question import service',
      'Timed individual tests with post-exam mistake review',
      'Bilingual user interface (Uzbek and English) with whitelist access control',
      'Admin panel (/admin) supporting Excel score exports and live database backups',
    ],
    currentScope:
      'Public codebase on GitHub actively used and refined for structured subject assessments.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/quizbot',
      type: 'github',
    },
  ],
};
