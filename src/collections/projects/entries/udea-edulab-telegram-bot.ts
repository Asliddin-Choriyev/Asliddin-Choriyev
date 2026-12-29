import { ProjectEntry } from '../types';

export const udeaEdulabTelegramBot: ProjectEntry = {
  id: 'proj-udea-edulab-bot',
  slug: 'udea-edulab-telegram-bot',
  tier: 'selected',
  title: 'UDEA Edulab Telegram Bot',
  tagline: 'Student-built Telegram bot for checking Edulab LMS schedules, grades, and study materials.',
  cardSummary:
    'Independent student-built Telegram tool for checking Edulab LMS schedules, grades, deadlines, and course PDFs.',
  cardHighlights: [
    'Quick Telegram access to timetable, subjects, grades, attendance, and deadlines',
    'Course material browser with direct PDF delivery and optional academic alerts',
    'Encrypted session tokens, /delete_my_data command, and UZ/EN/RU support',
  ],
  summary:
    'An independently built student Telegram bot that connects to the Edulab LMS so students can check everyday academic information directly in Telegram. It provides class timetables, subjects, grades, attendance, assignment deadlines, course PDFs, and opt-in reminders in Uzbek, English, and Russian, while storing session tokens in encrypted form and supporting instant data removal via /delete_my_data.',
  primaryCategory: 'Python & Telegram Bots',
  architectureFlow: ['Telegram Chat (UZ/EN/RU)', 'Edulab LMS Connection', 'Encrypted Sessions'],
  tags: ['Python', 'python-telegram-bot', 'httpx', 'REST API'],
  status: 'Fully working',
  statusNote:
    'Fully working student-developed tool in active personal use; public release to other students awaits university permission.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Student Developer',
    personalContribution: [
      'Edulab LMS sign-in flow with encrypted session token storage and /delete_my_data account removal',
      'Telegram menus for timetables, subjects, grades, attendance, assignments, and assessments',
      'Direct delivery of course PDF materials in chat across Uzbek, English, and Russian interfaces',
      'Opt-in reminders for upcoming deadlines, new learning materials, and grade updates',
    ],
    disclaimer:
      'Built independently as a student convenience tool — not an official UDEA product, not endorsed by the university, and not intended to replace the Edulab LMS.',
  },
  technologies: {
    actuallyUsed: ['Python', 'python-telegram-bot', 'httpx', 'cryptography', 'pypdf'],
  },
  capabilities: {
    workingCapabilities: [
      'LMS sign-in with encrypted session tokens and /delete_my_data removal',
      'Timetable, grades, attendance, assignments, and PDF study material access in Telegram',
      'Optional deadline, new-material, and grade-change notifications in Uzbek, English, and Russian',
    ],
    currentScope: 'Working student tool in personal use; broader release is pending university permission.',
  },
};
