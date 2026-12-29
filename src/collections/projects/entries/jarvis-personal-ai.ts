import { ProjectEntry } from '../types';

export const jarvisPersonalAiProject: ProjectEntry = {
  id: 'proj-jarvis-personal-ai',
  slug: 'jarvis-personal-ai-assistant',
  tier: 'selected',
  title: 'Jarvis — Personal AI Assistant Prototype',
  tagline: 'Local-first Python/FastAPI and React/TypeScript assistant exploring permissioned tools and reviewed memory.',
  cardSummary:
    'Local-first personal assistant prototype combining a FastAPI + SQLite backend, reviewed persistent memory, budget controls, and a React/TypeScript UI.',
  cardHighlights: [
    'SQLite-backed conversations, reviewed memory proposals, and lexical search',
    'Budget estimation/reservation controls and local session authentication',
    'Permission-managed local tool interfaces (filesystem, terminal, Windows)',
  ],
  summary:
    'An incrementally developed local-first personal AI assistant built with a Python and FastAPI backend, SQLite persistence, and a React/TypeScript frontend. Focuses on local session authentication, explicit approval/rejection of persistent memory proposals with version history, budget reservation controls, and permission-gated local tool interfaces.',
  primaryCategory: 'Backend & Applied AI',
  architectureFlow: ['React + TS Frontend', 'FastAPI + Permission Gate', 'SQLite Memory & Budget'],
  tags: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Vite'],
  status: 'Active Development',
  statusNote: 'Personal development prototype on GitHub; not a production-ready autonomous agent.',
  visibility: 'archived',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Built a local FastAPI backend and SQLite schema storing conversations, usage metrics, budget reservations, and structured projects/tasks',
      'Implemented a reviewed persistent-memory workflow supporting proposal approval/rejection, lexical search, provenance, and version history',
      'Designed provider-independent AI adapter interfaces (tested via mocked transport) alongside cost estimation and budget controls',
      'Created permission-managed tool registries for filesystem, terminal, and in-progress Windows automation paired with a React/Vite UI',
    ],
    disclaimer:
      'Personal development project under active iteration — not a production-ready autonomous agent. Windows UI/browser automation, semantic retrieval, and remote access remain incomplete.',
  },
  technologies: {
    actuallyUsed: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Vite', 'pytest'],
  },
  capabilities: {
    workingCapabilities: [
      'Local FastAPI backend, React/TypeScript UI, and local password/session auth',
      'Reviewed persistent memory proposals with lexical search, provenance, and conflict handling',
      'Usage cost estimation and budget reservation management in SQLite',
      'Permission-gated tool interfaces for local filesystem and terminal operations',
    ],
    currentScope:
      'Active development prototype; automated tests run against mocked AI provider transport, and full Windows/browser automation is still being built.',
  },
  evidenceAndLinks: [
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/Jarvis-Personal-AI-Agent',
      type: 'github',
    },
  ],
};
