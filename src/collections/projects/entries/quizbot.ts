import { ProjectEntry } from '../types';

export const quizbotProject: ProjectEntry = {
  id: 'proj-quizbot',
  slug: 'quizbot-telegram-assessment-bot',
  tier: 'selected',
  title: 'QuizBot — Timed Telegram Quiz Bot',
  tagline: 'Telegram bot for running individual timed multiple-choice quizzes and exporting results.',
  cardSummary:
    'Telegram bot for running individual timed quizzes, importing question banks, and exporting results to Excel.',
  cardHighlights: [
    'Individual timed quiz sessions with automatic scoring',
    'Post-quiz mistake review showing incorrect answers',
    'Excel/CSV question import and admin Excel result export',
  ],
  summary:
    'A Telegram bot built with Python, aiogram, and SQLite for running individual timed quizzes directly in chat. Instructors can upload validated question banks from Excel or CSV files and export student results to Excel, while learners can review their mistakes after completing a test.',
  primaryCategory: 'Python & Telegram Bots',
  architectureFlow: ['Telegram Chat', 'Quiz Session Logic', 'SQLite Storage'],
  tags: ['Python', 'aiogram', 'SQLite', 'openpyxl'],
  status: 'Fully working',
  statusNote:
    'Fully working Telegram bot with public source code on GitHub. Supports individual timed quizzes (group quiz mode is not enabled).',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'Individual timed quiz sessions with automatic scoring and post-quiz mistake review',
      'Excel and CSV question bank import with format validation',
      'Admin controls for managing quiz content, user access, and Excel score exports',
      'SQLite storage for questions, users, and individual quiz attempts',
    ],
  },
  technologies: {
    actuallyUsed: ['Python', 'aiogram 3', 'SQLite', 'openpyxl'],
  },
  capabilities: {
    workingCapabilities: [
      'Individual timed quizzes and post-test mistake review in Telegram',
      'Validated Excel and CSV question imports',
      'Admin panel with access control and Excel result exports',
    ],
    currentScope: 'Individual quiz workflows work end to end; group quiz mode is disabled.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/quizbot',
      type: 'github',
    },
  ],
};
