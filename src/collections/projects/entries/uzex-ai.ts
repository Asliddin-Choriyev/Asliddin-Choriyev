import { ProjectEntry } from '../types';

export const uzexAiProject: ProjectEntry = {
  id: 'proj-uzex-ai',
  slug: 'uzex-ai-commodity-analytics',
  tier: 'selected',
  title: 'UZEX AI Agent — Sample Data Query Interface',
  tagline: 'Web interface using Flask, SQLite, and an LLM API to query a synthetic commodity sample dataset.',
  cardSummary:
    'Flask and SQLite web prototype for running natural-language lookups over a synthetic commodity sample dataset (not official UZEX data).',
  cardHighlights: [
    'Flask, SQLite, and Pandas query interface with web UI',
    'OpenAI-compatible LLM API connection for natural-language data lookups',
    'Uses synthetic sample data only; live queries require external dataset files and an API key',
  ],
  summary:
    'A web prototype built with Python, Flask, SQLite, and Pandas to explore natural-language querying over tabular commodity data. It connects a web UI to an OpenAI-compatible LLM API (configured for Gemini 2.5 Flash by default) to run lookups against a synthetic sample dataset. It is an independent project with no official UZEX affiliation, and running live queries requires providing the external CSV/SQLite dataset and an active API key.',
  primaryCategory: 'Backend & Applied AI',
  architectureFlow: ['Web Query UI', 'Flask + LLM API', 'SQLite Sample Data'],
  tags: ['Python', 'Flask', 'SQLite', 'Pandas', 'HTML/CSS/JS'],
  status: 'Partially working',
  statusNote:
    'Partially working demo hosted on Vercel; uses synthetic sample data (not official UZEX records) and requires external CSV/SQLite data files plus an LLM API key for live queries.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer',
    personalContribution: [
      'Flask web interface connecting user questions to SQLite lookups and Pandas summaries',
      'OpenAI-compatible LLM API request handling via Requests (Gemini 2.5 Flash default setting)',
      'Helper scripts for building a local SQLite database from a synthetic sample CSV file',
      'Bilingual web UI deployed as a demo on Vercel with source code on GitHub',
    ],
    disclaimer:
      'Independent prototype built around synthetic sample data — not affiliated with or endorsed by UZEX, and not connected to official exchange records.',
  },
  technologies: {
    actuallyUsed: [
      'Python',
      'Flask',
      'SQLite',
      'Pandas',
      'Requests',
      'OpenAI-compatible LLM API',
      'HTML/CSS/JS',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Web query UI and Flask endpoints backed by SQLite and Pandas',
      'Natural-language lookup flow using an OpenAI-compatible LLM API configuration',
      'Public demo deployment on Vercel and source repository on GitHub',
    ],
    currentScope:
      'Partially working: UI and query flow are implemented, while live queries depend on supplying the external synthetic CSV/SQLite dataset and a valid API key.',
  },
  evidenceAndLinks: [
    {
      label: 'Live Demo',
      url: 'https://ai-uzex.vercel.app',
      type: 'demo',
    },
    {
      label: 'GitHub Repository',
      url: 'https://github.com/Asliddin-Choriyev/uzex-ai',
      type: 'github',
    },
  ],
};
