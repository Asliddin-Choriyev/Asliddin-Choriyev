import { ProjectEntry } from '../types';

export const quranMobileProject: ProjectEntry = {
  id: 'proj-quran-mobile-app',
  slug: 'quran-karim-mobile-app',
  title: "Qur'on Karim — Offline-First Mobile App",
  tagline: 'Modular React Native, Expo, and TypeScript mobile app with SQLite persistence and gapless audio.',
  summary:
    'An independently built cross-platform mobile application written in TypeScript with React Native and Expo. Combines a local SQLite database (WAL mode), Zustand state management, offline audio caching, spaced-repetition memorization tracking, prayer times, and a magnetometer Qibla compass.',
  primaryCategory: 'Mobile · React Native',
  tags: ['React Native', 'Expo', 'TypeScript', 'expo-sqlite', 'Zustand', 'React Navigation', 'expo-av'],
  status: 'Local Build · Unpublished',
  statusNote: 'Developed locally across 60+ TypeScript modules; repository not yet published to GitHub.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Independent Mobile Developer',
    personalContribution: [
      'Architected 60+ modular TypeScript files across 12 screens, custom hooks, services, React Navigation (bottom tabs + stack), and Zustand stores',
      'Designed an embedded expo-sqlite database (WAL mode) storing memorization (Hifz) progress, daily streaks, offline download metadata, and tasbih counters',
      'Implemented gapless ayah audio playback via expo-av with background audio, mini-player overlay, A-B verse looping, playback speed control, and batch offline file caching',
      'Integrated regional prayer time calculation (Adhan Hanafi/Karachi + Namozvaqti API), magnetometer Qibla compass (expo-sensors), and 7-day local prayer notifications',
    ],
  },
  technologies: {
    actuallyUsed: [
      'React Native',
      'Expo',
      'TypeScript',
      'expo-sqlite',
      'Zustand',
      'React Navigation',
      'expo-av',
      'expo-notifications',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Gapless audio playback (expo-av) with A-B verse loop, speed control, and persistent mini-player',
      'Offline batch audio downloader with file-size integrity verification and storage manager',
      'SQLite-backed Hifz memorization progress, SM-2 spaced repetition review, and streak tracking',
      'Location-based prayer times, 7-day local notification scheduling, and magnetometer Qibla compass',
    ],
    currentScope:
      'Local mobile codebase tested via Expo / Android builds; not yet pushed to a public GitHub repository or app store.',
  },
};
