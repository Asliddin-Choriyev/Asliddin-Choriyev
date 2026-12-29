import { ProjectEntry } from '../types';

export const telegramGroupBotProject: ProjectEntry = {
  id: 'proj-telegram-group-bot',
  slug: 'telegram-group-moderation-bot',
  tier: 'selected',
  title: 'Group Management Bot — Telegram Moderation System',
  tagline: 'Asynchronous Python, aiogram 3, and SQLite Telegram group moderation bot with inline admin settings.',
  cardSummary:
    'Multi-router Telegram group administration bot handling moderation commands, anti-flood limits, member captcha, content locks, and inline settings.',
  cardHighlights: [
    'Moderation commands (/ban, timed /mute, /kick, 3-warn auto-ban)',
    'Configurable anti-flood protection, join captcha, and media/link locks',
    'In-chat inline /settings panel backed by async SQLite (aiosqlite)',
  ],
  summary:
    'An independently built Telegram group administration bot written in Python with aiogram 3 and aiosqlite. Organizes ordered routers for moderation commands, anti-flood rate limiting, button-verification captcha for new members, configurable content locks, welcome/goodbye templates, and an inline /settings admin menu.',
  primaryCategory: 'Python & Telegram Bots',
  architectureFlow: ['Telegram Group Events', 'Ordered aiogram 3 Routers', 'SQLite (aiosqlite)'],
  tags: ['Python', 'aiogram 3', 'SQLite', 'aiosqlite'],
  status: 'Local / Unpublished',
  statusNote: 'Local Python/aiogram 3 codebase with Docker setup; not published to a public GitHub repository.',
  visibility: 'archived',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Structured ordered aiogram 3 routers separating moderation, settings panel, welcome/general handlers, Stars payment flow, and catch-all content locks',
      'Designed an async SQLite data layer (aiosqlite) storing per-group rules, warning counts, flood thresholds, and lock preferences',
      'Implemented timed mutes, 3-warning automatic bans, anti-flood enforcement, and new-member button captcha verification',
      'Built an inline /settings keyboard allowing group admins to toggle rules directly inside Telegram',
    ],
  },
  technologies: {
    actuallyUsed: ['Python', 'aiogram 3', 'SQLite (aiosqlite)', 'python-dotenv', 'Docker'],
  },
  capabilities: {
    workingCapabilities: [
      'User moderation commands (/ban, /unban, /kick, timed /mute, /warn, /unwarn)',
      'Configurable anti-flood message thresholds and new-member join captcha',
      'Per-group content locks for links, forwards, stickers, and media types',
      'Inline /settings admin panel and Telegram Stars premium toggle handler',
    ],
    currentScope:
      'Complete local bot codebase kept unpublished; requires a configured BOT_TOKEN to run in Telegram groups.',
  },
};
