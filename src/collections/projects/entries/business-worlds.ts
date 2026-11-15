import { ProjectEntry } from '../types';

export const businessWorlds: ProjectEntry = {
  id: 'proj-business-worlds',
  slug: 'business-worlds',
  title: 'Business Worlds',
  tagline: 'Interactive enterprise simulation environment for learning strategic decision-making.',
  summary:
    'An educational business simulation project designed to help students learn through interactive scenarios and practical decision-making. Players manage companies, face unexpected events, make trade-offs, and experience business consequences.',
  primaryCategory: 'Educational Technology',
  tags: ['Educational Simulation', 'Business Strategy', 'Decision Modeling', 'MVP GreenBasket', 'EdTech'],
  status: 'Concept Development',
  statusNuance: 'Progressively developed simulation concept & logic specification',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Project Creator & Conceptual Lead',
    personalContribution: [
      'Formulating the conceptual simulation design and turn-based decision structure',
      'Designing the initial MVP concept focusing on GreenBasket, a retail and home-delivery enterprise',
      'Drafting structural specifications for business variables: company management, dynamic scenarios, and unexpected events',
      'Iterating through simulation mechanics and rule sets with AI-assisted review and modeling',
    ],
  },
  problemAndContext: {
    summary:
      'In traditional business education, core strategic principles and management concepts are often taught through static textbook case studies. Students rarely experience how an operational decision or unexpected market event impacts business outcomes dynamically.',
    keyFrictions: [
      'Passive learning models disconnected from interactive business dynamics',
      'Limited opportunities to test strategic management decisions without real-world financial risk',
      'Abstract formulas without immediate feedback loops for students',
    ],
  },
  proposedSolution: {
    summary:
      'An evolving business simulation where students take on management roles in realistic enterprises, starting with an initial retail and home-delivery MVP named GreenBasket.',
    coreHypothesis:
      'Interactive scenarios and simulated consequences produce deeper understanding of business trade-offs than static reading alone.',
    keyMechanisms: [
      'Company management: overseeing operations, pricing, capacity, and resource allocation',
      'Multiple industries & dynamic business environments reflecting changing market forces',
      'Unexpected events: economic shifts, supply disruptions, and competitive moves',
      'Management roles & challenges: individual and shared decision-making with progression systems',
      'GreenBasket MVP focus: structured retail and home-delivery scenarios validating core mechanics',
    ],
  },
  developmentApproach: {
    methodology: 'Iterative Conceptual Prototyping & Logic Specification',
    activeStages: [
      'Stage 1: Core conceptual architecture and turn-based cycle rules (Current)',
      'Stage 2: GreenBasket MVP scenario specification (Active)',
      'Stage 3: Interactive web prototype implementation (Planned)',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Documented simulation rules and turn-based decision logic specifications',
      'GreenBasket retail and delivery business model blueprint',
      'Structured event tree for dynamic market challenges',
    ],
    currentWork: [
      'Refining GreenBasket inventory and delivery operational variables',
      'Specifying balancing mechanics between growth, costs, and customer satisfaction',
    ],
    plannedCapabilities: [
      'Interactive web interface for managing virtual companies',
      'Multiplayer team management roles and shared challenges',
      'Expansion into additional industries beyond retail and delivery',
      'Analytics dashboard tracking student decisions and financial progression',
    ],
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Focusing the initial MVP strictly on GreenBasket (retail & delivery)',
      rationale: 'Provides a tangible, relatable business model before introducing complex multi-industry mechanics.',
      tradeoff: 'Limits initial simulation scope to retail and delivery unit economics.',
    },
    {
      decision: 'Specifying turn-based decisions rather than real-time speed simulation',
      rationale: 'Encourages deliberate analytical reflection and strategic discussion among students.',
      tradeoff: 'Sacrifices arcade-style pacing in favor of deeper educational insight.',
    },
  ],
  challengesAndLessons: [
    'Translating abstract business concepts into balanced game mechanics requires precise trade-off rules.',
    'Designing an educational tool requires keeping rules accessible for beginners while retaining strategic depth.',
  ],
};
