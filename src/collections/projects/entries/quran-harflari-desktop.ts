import { ProjectEntry } from '../types';

export const quranHarflariDesktopProject: ProjectEntry = {
  id: 'proj-quran-harflari-desktop',
  slug: 'quran-harflari-arabic-desktop-app',
  tier: 'selected',
  title: "Qur'on Harflari — Arabic Vocabulary Desktop App",
  tagline: 'Python, PySide6 (Qt), and SQLite Windows desktop tool for practicing Arabic letters with real Quranic words.',
  cardSummary:
    'Offline-capable Python and PySide6 desktop application matching learned Arabic letters to Quranic words, translations, and flashcard quizzes.',
  cardHighlights: [
    'Virtual Arabic keyboard filtering words composed only of learned letters',
    'Local quran.json cache + on-demand word-by-word transliteration & audio links',
    'SQLite personal vocabulary dictionary with notes, mastery filter, and flashcards',
  ],
  summary:
    'A Windows desktop learning application built in Python using PySide6 (QtWidgets) and SQLite. Lets learners select the Arabic letters they have studied via a virtual keyboard, finds diacritic-normalized Quranic words formed exclusively from those letters, caches core Quran text and Uzbek translations locally, and provides a SQLite personal dictionary with flashcard quizzes.',
  primaryCategory: 'Backend & Applied AI',
  architectureFlow: ['PySide6 Qt Desktop UI', 'Diacritic Matcher & API Cache', 'SQLite Dictionary DB'],
  tags: ['Python', 'PySide6 (Qt)', 'SQLite', 'REST API'],
  status: 'Local / Unpublished',
  statusNote: 'Local Windows desktop application with Inno Setup installer script; unpublished on GitHub.',
  visibility: 'archived',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Built a multi-tab PySide6 desktop interface including a virtual Arabic keyboard, word search view, dictionary manager, and flashcard quiz dialog',
      'Implemented Unicode/diacritic normalization in Python to filter Quranic words constructed strictly from a user-selected subset of Arabic letters',
      'Added first-run local caching (quran.json via Al Quran Cloud API) plus on-demand word-by-word meaning/audio lookups (Islamic.app API)',
      'Persisted saved vocabulary, personal study notes, and learned/review states in a local SQLite database (dictionary.db)',
    ],
  },
  technologies: {
    actuallyUsed: ['Python', 'PySide6 (QtWidgets)', 'SQLite', 'Requests', 'Inno Setup'],
  },
  capabilities: {
    workingCapabilities: [
      'Virtual Arabic keyboard and learned-letter Quranic word search',
      'Offline-cached Arabic text and Uzbek verse translations after initial sync',
      'On-demand word-by-word transliteration, English glosses, and audio links',
      'SQLite personal dictionary with search, mastery status, notes, and random flashcard quiz',
    ],
    currentScope:
      'Local Windows desktop build; core search and SQLite dictionary work offline after initial dataset download.',
  },
};
