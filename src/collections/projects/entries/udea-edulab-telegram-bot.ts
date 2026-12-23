import { ProjectEntry } from '../types';

export const udeaEdulabTelegramBot: ProjectEntry = {
  id: 'proj-udea-edulab-bot',
  slug: 'udea-edulab-telegram-bot',
  title: 'UDEA Edulab Telegram Bot',
  tagline: 'Privacy-first Python Telegram bot integrated with the Edulab LMS API.',
  summary:
    'An independently developed, functioning Telegram bot companion integrated with the Edulab LMS API. Provides trilingual access to timetables, modules, grades, attendance, study materials, and opt-in deadline alerts inside Telegram—built to make daily academic checks faster rather than replacing the official LMS.',
  primaryCategory: 'Python & Telegram Bots',
  tags: ['Python', 'python-telegram-bot 22', 'httpx', 'Fernet AES-128', 'Docker', 'pytest'],
  status: 'Functional · Pending Approval',
  statusNote:
    'Working containerized build with test suite; not publicly released while university permission is pending.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Integrated asynchronously with the Edulab LMS API using python-telegram-bot v22 and httpx without exposing private endpoints or credentials',
      'Implemented privacy-first session handling: zero password persistence, AES-128 Fernet encryption for active session tokens, login rate-limiting, and /delete_my_data hard erasure',
      'Built trilingual (English, Uzbek, Russian) inline navigation for daily/weekly timetables, courses, assessments, grades, attendance, and direct PDF/slide downloads',
      'Added opt-in morning deadline reminders, new lecture file alerts, grade update notifications, Docker configuration, and automated pytest checks',
    ],
    disclaimer:
      'This is an independent student-developed tool designed to make academic information easier to access alongside the official platform. UDEA does not officially endorse, own, or publicly adopt this project.',
  },
  technologies: {
    actuallyUsed: [
      'Python',
      'python-telegram-bot 22',
      'httpx',
      'cryptography (Fernet)',
      'pypdf / python-docx',
      'Docker',
      'pytest',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Daily (/today, /tomorrow, /next) and consolidated weekly (/timetable) class schedules',
      'Enrolled courses, assessment weightings, grades, and attendance summaries',
      'Interactive study folder browser with direct PDF and lecture slide access in Telegram',
      'Opt-in deadline reminders plus new material and grade-change notifications',
      'Zero password storage, AES-128 Fernet encrypted sessions, and trilingual (EN/UZ/RU) UI',
    ],
    currentScope:
      'Functioning build awaiting formal university permission before any public release.',
  },
};
