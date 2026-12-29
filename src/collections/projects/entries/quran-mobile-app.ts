import { ProjectEntry } from '../types';

export const quranMobileProject: ProjectEntry = {
  id: 'proj-quran-mobile-app',
  slug: 'quran-karim-mobile-app',
  tier: 'selected',
  title: "Qur'on Karim — Reading & Memorization App",
  tagline: 'React Native and Expo mobile app for Quran reading, audio recitation, memorization tracking, and prayer times.',
  cardSummary:
    'Mobile app for Quran reading with translations, offline verse audio downloads, memorization tracking, and daily prayer times.',
  cardHighlights: [
    'Quran chapters with transliteration, translations, and verse audio downloads',
    'Memorization (Hifz) progress tracking, difficult verses list, and Tasbih counter',
    'Daily prayer times, local reminders, and Qibla compass',
  ],
  summary:
    'A personal mobile application built with React Native, Expo, and TypeScript for everyday Quran reading and memorization practice. Users can read chapters with transliteration and translations, play or download verse audio for offline listening, track memorization progress and difficult verses on the device, and check daily prayer times and Qibla direction.',
  primaryCategory: 'Mobile · React Native',
  architectureFlow: ['React Native + Expo', 'Quran & Prayer APIs', 'Local SQLite Storage'],
  tags: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
  status: 'Fully working',
  statusNote: 'Fully working personal mobile application built with Expo; unpublished on public app stores.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'Multi-screen mobile navigation for Quran reading, transliteration, and translations',
      'Verse audio playback with local downloads for offline listening',
      'Local SQLite tracking for memorization progress, difficult verses, study streaks, and Tasbih',
      'Daily prayer times, local notifications, and a sensor-based Qibla compass',
    ],
  },
  technologies: {
    actuallyUsed: [
      'React Native',
      'Expo',
      'TypeScript',
      'SQLite (expo-sqlite)',
      'React Navigation',
      'expo-av',
      'expo-notifications',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Quran text, transliteration, and translations loaded from an external API',
      'Verse audio playback and offline audio download management',
      'Memorization progress, difficult verse bookmarks, streaks, and Tasbih stored in SQLite',
      'Prayer times (Namozvaqti with local calculation backup), reminders, and Qibla compass',
    ],
    currentScope: 'Personal mobile app working in local use; not published to app stores.',
  },
};
