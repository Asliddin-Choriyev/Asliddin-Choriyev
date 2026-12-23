import { ProjectEntry } from '../types';

export const dayosMobileProject: ProjectEntry = {
  id: 'proj-dayos-mobile',
  slug: 'dayos-student-planner-mobile',
  title: 'DayOS Mobile — Student Daily Planner',
  tagline: 'Local-first React Native daily planner syncing university timetables, tasks, and local reminders.',
  summary:
    'A private, account-free iOS and Android daily planner built in React Native (developed across both Expo and bare React Native CLI with TypeScript). Combines daily priority tasks, university class schedules with commute buffers, regional timetable sync, and native device alarm notifications.',
  primaryCategory: 'Mobile · React Native',
  tags: ['React Native CLI', 'Expo', 'TypeScript', 'AsyncStorage', 'Native Notifications', 'REST API'],
  status: 'Local Build · Unpublished',
  statusNote: 'Personal mobile app used locally on device; source code kept local and not yet pushed to GitHub.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Independent Mobile Developer',
    personalContribution: [
      'Built a five-view mobile interface (Today, Week, Focus, Prayer, and Settings) across Expo and bare React Native CLI (TypeScript)',
      'Implemented university timetable parsing and sync (subjects, classrooms, instructors, and configurable 50–70 minute commute buffers)',
      'Integrated Namozvaqti.uz JSON endpoints across 12 Uzbekistan cities with offline fallback and manual time overrides persisted in AsyncStorage',
      'Scheduled multi-day exact Android/iOS local notifications for classes, commute departure times, routines, and daily timetables without paid push services',
    ],
  },
  technologies: {
    actuallyUsed: [
      'React Native CLI',
      'Expo',
      'TypeScript',
      'AsyncStorage',
      'Native Notifications',
      'WebView',
      'REST API',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Today, Week, Focus, Prayer, and Settings views with on-device AsyncStorage persistence',
      'University class schedule view with classroom/instructor metadata and commute buffer alerts',
      'Regional timetable sync across 12 Uzbekistan cities with offline caching',
      'Multi-day local device alarm and notification scheduling on Android and iOS',
    ],
    currentScope:
      'Personal local-first mobile build; unpublished on GitHub and app stores.',
  },
};
