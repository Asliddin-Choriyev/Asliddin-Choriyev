import { ProjectEntry } from '../types';

export const uzexAiProject: ProjectEntry = {
  id: 'proj-uzex-ai',
  slug: 'uzex-ai-commodity-analytics',
  title: 'UZEX AI Agent — Commodity Exchange Analytics',
  tagline: 'FastAPI and DuckDB analytical assistant querying 500,000 commodity exchange deals.',
  summary:
    'Built for the UZEX AI Hackathon, this web application connects a FastAPI backend and a read-only DuckDB analytical database over 500,000 historical commodity exchange records (2022–2026) with OpenAI function calling and a bilingual web interface.',
  primaryCategory: 'Backend & Applied AI',
  tags: ['Python', 'FastAPI', 'DuckDB', 'Pandas', 'OpenAI API', 'Vercel'],
  status: 'Live Deployment',
  statusNote: 'Deployed serverlessly on Vercel with public source code on GitHub.',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Prepared a pre-indexed DuckDB database from 500,000 spot commodity exchange records spanning 14 regions, 120 brokers, and 697 products',
      'Built FastAPI endpoints (/ask, /status, /configure, /health) adapted for Vercel serverless execution',
      'Integrated OpenAI tool calling with read-only SQL execution and Pandas/NumPy data aggregation',
      'Created a clean bilingual (Uzbek/Russian) frontend client with sample analytical queries',
    ],
  },
  technologies: {
    actuallyUsed: ['Python', 'FastAPI', 'DuckDB', 'Pandas', 'NumPy', 'OpenAI API', 'HTML/CSS/JS', 'Vercel'],
  },
  capabilities: {
    workingCapabilities: [
      'Read-only DuckDB SQL analytics over 500,000 commodity transactions (2022–2026)',
      'FastAPI backend with OpenAI function-calling query execution',
      'Bilingual (Uzbek and Russian) web query interface with guided sample prompts',
      'Live serverless deployment on Vercel',
    ],
    currentScope:
      'Live hackathon build deployed on Vercel; AI query execution uses a user-configured or server-configured OpenAI API key.',
  },
  evidenceAndLinks: [
    {
      label: 'Live App',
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
