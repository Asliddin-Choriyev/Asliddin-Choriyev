import { ProjectEntry } from '../types';

export const multilevelSpeakingProject: ProjectEntry = {
  id: 'proj-multilevel-speaking',
  slug: 'ielts-multilevel-speaking-platform',
  tier: 'selected',
  title: 'Speaking Practice Platform — IELTS & Multilevel',
  tagline: 'Local Python/Flask and JavaScript speaking practice prototype with topic prompts and band-descriptor rubrics.',
  cardSummary:
    'Local Flask and JavaScript web prototype for practicing IELTS and Multilevel speaking topics with structured 9.0-band evaluation criteria.',
  cardHighlights: [
    'Interactive browser speaking prompt client and monitoring dashboard',
    'Flask backend API with 9.0-band IELTS speaking descriptor rubrics',
    'Structured Uzbek/English speaking topic banks and question sets',
  ],
  summary:
    'A local web prototype combining HTML/CSS/JavaScript practice and monitoring interfaces with a Python Flask server. Organizes structured speaking topics and models IELTS 9.0-band evaluation descriptors across Fluency & Coherence, Lexical Resource, Grammatical Range, and Pronunciation.',
  primaryCategory: 'Backend & Applied AI',
  architectureFlow: ['Speaking & Monitor UI', 'Flask REST Server', 'Band Rubric Evaluator'],
  tags: ['Python', 'Flask', 'JavaScript', 'HTML5', 'CSS3'],
  status: 'Local / Unpublished',
  statusNote: 'Local development prototype; not deployed publicly or pushed to GitHub.',
  visibility: 'archived',
  ownership: {
    nature: 'Individual',
    role: 'Independent Developer',
    personalContribution: [
      'Built browser interfaces for IELTS/Multilevel speaking topic practice (ielts-index.html) and session monitoring (monitoring.html)',
      'Structured speaking topic prompts and multi-part question sets in modular client JavaScript',
      'Created a Python Flask backend (server.py) implementing CORS endpoints and 9.0-band IELTS speaking rubric descriptors',
    ],
  },
  technologies: {
    actuallyUsed: ['Python', 'Flask', 'Flask-CORS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  capabilities: {
    workingCapabilities: [
      'Interactive speaking practice interface with categorized topic prompts',
      'Separate monitoring page for reviewing active practice sessions',
      'Flask API endpoints structured around official 4-criterion IELTS band descriptors',
    ],
    currentScope:
      'Unpublished local prototype requiring a local Python/Flask environment and external API configuration.',
  },
};
