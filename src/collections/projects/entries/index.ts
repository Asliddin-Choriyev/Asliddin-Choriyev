import { ProjectEntry } from '../types';
import { quizbotProject } from './quizbot';
import { uzexAiProject } from './uzex-ai';
import { quranMobileProject } from './quran-mobile-app';
import { dayosMobileProject } from './dayos-mobile';
import { udeaEdulabTelegramBot } from './udea-edulab-telegram-bot';
import { bozorchiAiProject } from './bozorchi-ai';

/**
 * Verified Independent Projects Collection
 *
 * 01. QuizBot — Telegram Assessment Platform (Python, aiogram 3, aiosqlite)
 * 02. UZEX AI Agent — Commodity Exchange Analytics (FastAPI, DuckDB, OpenAI, Vercel)
 * 03. Qur'on Karim — Offline-First Mobile App (React Native, Expo, TypeScript, expo-sqlite, Zustand)
 * 04. DayOS Mobile — Student Daily Planner (React Native CLI, Expo, TypeScript, AsyncStorage)
 * 05. UDEA Edulab Telegram Bot (Python, Edulab LMS API, Telegram Bot)
 * 06. Bozorchi AI — Wholesale Market Mini App (React, TypeScript, Tailwind, PTB)
 */
export const allRawProjects: ProjectEntry[] = [
  quizbotProject,
  uzexAiProject,
  quranMobileProject,
  dayosMobileProject,
  udeaEdulabTelegramBot,
  bozorchiAiProject,
];
