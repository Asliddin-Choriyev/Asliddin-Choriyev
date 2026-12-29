import { ProjectEntry } from '../types';

export const linguaBuddyProject: ProjectEntry = {
  id: 'proj-lingua-buddy',
  slug: 'lingua-buddy-webrtc-mvp',
  tier: 'selected',
  title: 'Lingua Buddy — 1:1 Video Exchange MVP',
  tagline: 'Early-stage React and WebRTC language-exchange MVP with basic partner matching.',
  cardSummary:
    'Early-stage 1:1 language-exchange MVP matching two active browser sessions in memory for basic WebRTC video call testing.',
  cardHighlights: [
    'Native and target language setup screen in React',
    'Basic in-memory partner matching and WebRTC signaling via Socket.IO',
    'In-call mute, camera toggle, partner skip, and report modal controls',
  ],
  summary:
    'An early-stage MVP exploring 1:1 video practice between language learners using a React and Vite frontend with a Node.js, Express, and Socket.IO signaling server. Users pick their native and target languages, wait in an in-memory queue for a matching partner, and connect over browser WebRTC with basic call controls. It is a partially implemented prototype for local testing rather than a complete language-exchange platform.',
  primaryCategory: 'Web & Full-Stack',
  architectureFlow: ['React + WebRTC UI', 'Socket.IO Signaling', 'In-Memory Queue'],
  tags: ['React', 'JavaScript', 'WebRTC', 'Node.js', 'Socket.IO', 'Vite'],
  status: 'Partially working',
  statusNote:
    'Partially working MVP on GitHub intended for local testing; does not include user accounts, database persistence, or production TURN video relay servers.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'React screens for language selection, matchmaking queue state, and the video call view',
      'Browser WebRTC connection hook communicating through an Express and Socket.IO signaling server',
      'Simple in-memory language-pair matching queue and basic in-call controls (mute, camera, skip, report UI)',
    ],
  },
  technologies: {
    actuallyUsed: ['React', 'JavaScript', 'Vite', 'WebRTC', 'Node.js', 'Express', 'Socket.IO'],
  },
  capabilities: {
    workingCapabilities: [
      'Native and target language picker and waiting room UI',
      'In-memory partner matching and Socket.IO signaling between two connected browsers',
      'Basic 1:1 WebRTC call controls (mute, camera toggle, skip partner, report dialog)',
    ],
    currentScope:
      'Early MVP without user authentication, persistent database storage, or TURN relay infrastructure for cross-network production calls.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/Lingua-Buddy',
      type: 'github',
    },
  ],
};
