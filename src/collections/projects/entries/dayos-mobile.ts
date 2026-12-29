import { ProjectEntry } from '../types';

export const dayosMobileProject: ProjectEntry = {
  id: 'proj-dayos-mobile',
  slug: 'dayos-student-planner-mobile',
  tier: 'selected',
  title: 'DayOS Mobile — Personal Daily Planner',
  tagline: 'Personal React Native and Expo planner installed and used daily on my Android phone.',
  cardSummary:
    'Personal daily planner installed and used on my Android phone for tasks, weekly goals, class schedules, and prayer times.',
  cardHighlights: [
    'Today, Week, Focus, Prayer, and Settings tabs saved locally on the device',
    'Daily tasks, weekly goals, daily check-ins, and university class schedule',
    '12-city prayer times via Namozvaqti.uz with local class and prayer reminders',
  ],
  summary:
    'A personal mobile planner built with React Native and Expo that is installed and used daily on my Android phone. It keeps my class timetable, daily tasks and projects, weekly goals, daily check-ins, focus timer, and 12-city Uzbekistan prayer times (via Namozvaqti.uz) in one place with local device notifications.',
  primaryCategory: 'Mobile · React Native',
  architectureFlow: ['React Native + Expo', 'Namozvaqti.uz Lookup', 'Local Device Storage'],
  tags: ['React Native', 'Expo', 'JavaScript', 'AsyncStorage'],
  status: 'Fully working',
  statusNote:
    'Fully working personal application installed and actively used on my Android phone; kept unpublished.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'Today, Week, Focus, Prayer, and Settings views in React Native and Expo with AsyncStorage persistence',
      'Daily task and project lists, weekly goals, daily check-in prompts, and university class timetable',
      'Prayer-time lookup for 12 Uzbekistan cities through Namozvaqti.uz',
      'Local phone notifications for upcoming classes and prayer times',
    ],
  },
  technologies: {
    actuallyUsed: [
      'React Native',
      'Expo',
      'JavaScript',
      'AsyncStorage',
      'expo-notifications',
      'Namozvaqti.uz API',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Today, Week, Focus, Prayer, and Settings screens stored locally on the phone',
      'Tasks, projects, weekly goals, daily check-ins, and university timetable view',
      '12-city Uzbekistan prayer-time lookup and local class/prayer notifications',
    ],
    currentScope: 'Personal phone app in everyday use; source code is kept local and unpublished.',
  },
};
