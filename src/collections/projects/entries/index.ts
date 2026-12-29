import { ProjectEntry } from '../types';
import { businessWorldsProject } from './business-worlds';
import { quizbotProject } from './quizbot';
import { dayosMobileProject } from './dayos-mobile';
import { quranMobileProject } from './quran-mobile-app';
import { udeaEdulabTelegramBot } from './udea-edulab-telegram-bot';
import { uzexAiProject } from './uzex-ai';
import { linguaBuddyProject } from './lingua-buddy';
import { taxiPlatformProject } from './taxi-platform';
import { jarvisPersonalAiProject } from './jarvis-personal-ai';
import { multilevelSpeakingProject } from './multilevel-speaking';
import { algolandProject } from './algoland';
import { telegramGroupBotProject } from './telegram-group-bot';
import { quranHarflariDesktopProject } from './quran-harflari-desktop';

/**
 * Public Portfolio Project Collection — Eight Approved Projects:
 *   1. Business Worlds (Fully working)
 *   2. QuizBot (Fully working)
 *   3. DayOS Mobile (Fully working)
 *   4. Qur'on Karim (Fully working)
 *   5. UDEA Edulab Telegram Bot (Fully working)
 *   6. UZEX AI Agent (Partially working)
 *   7. Lingua Buddy (Partially working)
 *   8. Taxi Platform (In development)
 *
 * Archived entries remain excluded from public rendering and slug routing.
 */
export const allRawProjects: ProjectEntry[] = [
  businessWorldsProject,
  quizbotProject,
  dayosMobileProject,
  quranMobileProject,
  udeaEdulabTelegramBot,
  uzexAiProject,
  linguaBuddyProject,
  taxiPlatformProject,

  // Archived entries (excluded from public rendering & routing)
  jarvisPersonalAiProject,
  multilevelSpeakingProject,
  algolandProject,
  telegramGroupBotProject,
  quranHarflariDesktopProject,
];
