import { ProjectEntry } from '../types';

export const taxiPlatformProject: ProjectEntry = {
  id: 'proj-taxi-platform',
  slug: 'andijan-taxi-marketplace-prototype',
  tier: 'selected',
  title: 'Taxi Platform — Ride-Booking Web Prototype',
  tagline: 'In-development ride-ordering web prototype exploring passenger, driver, and admin screens.',
  cardSummary:
    'Map-based multi-role ride-booking web prototype in development with React, Leaflet, Express, and local SQLite demo data.',
  cardHighlights: [
    'Implemented: React + Leaflet map views and Uzbek/Russian/English UI text',
    'Implemented: Basic fare calculation, service-area checks, and seeded demo API',
    'Planned / unfinished: Complete trip workflows, production auth, and live deployment',
  ],
  summary:
    'A personal web project currently in development to practice building multi-role interfaces (passenger, driver, and admin) with React, Tailwind CSS, Leaflet/OpenStreetMap, Node.js/Express, and SQLite. Implemented parts include map-based pickup and destination selection, basic fare and service-boundary rules, WebSocket status updates, and local demo data. Complete end-to-end trip workflows, security hardening, and deployment remain unfinished, and it is not an operational taxi service.',
  primaryCategory: 'Web & Full-Stack',
  architectureFlow: ['React + Leaflet UI', 'Express + WebSockets', 'SQLite Demo Data'],
  tags: ['React', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'Node.js', 'SQLite'],
  status: 'In development',
  statusNote:
    'In development on GitHub using local seeded demo data; not a completed application or operational taxi service.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'Built initial passenger, driver, and admin web views using React, Tailwind CSS, and Leaflet maps',
      'Set up Express/SQLite demo endpoints for basic ride requests, service-area validation, and fare estimates',
      'Added WebSocket status notifications and Uzbek, Russian, and English UI translations',
    ],
    disclaimer:
      'Personal project in development running only on local demo data — not a live or commercial taxi service.',
  },
  technologies: {
    actuallyUsed: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Leaflet / OpenStreetMap',
      'Node.js',
      'Express',
      'WebSockets',
      'SQLite',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Implemented: Passenger, driver, and admin UI prototypes with Leaflet map selection (UZ/RU/EN)',
      'Implemented: Seeded SQLite demo backend with basic fare estimation and service-area checks',
      'Planned / in progress: Full ride completion flows, production authentication, and deployment',
    ],
    currentScope:
      'Work-in-progress local prototype; several workflows are still incomplete and it is not deployed.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/Taxi-Platform',
      type: 'github',
    },
  ],
};
