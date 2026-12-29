import { ProjectEntry } from '../types';

export const algolandProject: ProjectEntry = {
  id: 'proj-algoland',
  slug: 'algoland-workspace-ui',
  tier: 'selected',
  title: 'AlgoLand — Multi-Module Admin UI Shell',
  tagline: 'Frontend admin and workspace navigation shell built with modular CSS and vanilla JavaScript.',
  cardSummary:
    'Frontend workspace and admin dashboard UI layout featuring a collapsible sidebar, expandable module menus, and top toolbar controls.',
  cardHighlights: [
    'Collapsible sidebar and expandable accordion navigation in vanilla JS',
    'Multi-module layout structure (E-commerce, CRM, Project Management)',
    'Modular CSS architecture with custom SVG iconography',
  ],
  summary:
    'A static frontend dashboard shell developed with semantic HTML5, modular CSS stylesheets, and vanilla JavaScript. Implements an interactive collapsible left navigation sidebar, expandable application menu sections, global search header, and theme/notification toolbar.',
  primaryCategory: 'Web & Full-Stack',
  architectureFlow: ['Semantic HTML5 Shell', 'Modular CSS Map', 'Vanilla JS Sidebar State'],
  tags: ['HTML5', 'CSS3', 'JavaScript'],
  status: 'Local / Unpublished',
  statusNote: 'Frontend UI layout prototype developed locally in a collaborative Git repository.',
  visibility: 'archived',
  ownership: {
    nature: 'Collaborative',
    role: 'Frontend Contributor',
    personalContribution: [
      'Authored the navbar, collapsible left sidebar, and expandable multi-level menu sections in HTML5 and JavaScript',
      'Organized modular CSS stylesheets (styleMap.css) and integrated SVG icon sets across navigation groups',
      'Implemented sidebar collapse/expand toggles and menu rotation states in script.js',
    ],
  },
  technologies: {
    actuallyUsed: ['HTML5', 'CSS3', 'JavaScript'],
  },
  capabilities: {
    workingCapabilities: [
      'Top navigation header with search input, theme toggle icon, and user bar',
      'Collapsible left sidebar navigation with compact/expanded states',
      'Expandable menu groups for E-commerce, Project Management, CRM, and Social modules',
    ],
    currentScope:
      'Static frontend navigation and layout prototype; does not include a backend server or database.',
  },
};
