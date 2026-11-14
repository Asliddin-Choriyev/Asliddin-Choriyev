import { ProjectEntry } from '../types';

export const businessWorldsEntry: ProjectEntry = {
  id: 'proj-business-worlds',
  slug: 'business-worlds',
  title: 'Business Worlds',
  tagline: 'Interactive enterprise simulation concept for learning strategic decision-making.',
  summary: 'A progressively developed educational simulation concept designed to help university students explore cause-and-effect relationships between strategic decisions, economic trade-offs, and business outcomes.',
  primaryCategory: 'Business Analysis & Simulation',
  tags: ['Simulation Design', 'Business Strategy', 'Decision Modeling', 'AI-Assisted Development'],
  status: 'In Progress',
  statusNuance: 'Progressively developed simulation concept & logic specification',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Project Creator & Conceptual Lead',
    personalContribution: [
      'Formulating the conceptual simulation design and turn-based decision structure',
      'Drafting structural specifications for business variable relationships (pricing elasticity tendencies, capacity, and marketing allocation)',
      'Personally leading the project while leveraging AI tools for iterative logic modeling, parameter brainstorming, and specification review'
    ],
    teamNote: 'Personally led project with AI-assisted development and review.'
  },
  timeline: {
    startDate: '2024',
    lastUpdated: 'October 2024'
  },
  problemAndContext: {
    summary: 'In business education, core analytical models (such as Porter’s Five Forces, SWOT, and unit economics) are predominantly delivered through static textbook case studies. Students rarely experience how an incremental price increase or production delay directly impacts a company balance sheet in a dynamic environment.',
    keyFrictions: [
      'Passive learning models disconnected from dynamic market cause-and-effect',
      'Limited opportunities to test strategic trade-offs without real-world financial risk',
      'Abstract formulas without immediate feedback mechanisms for students'
    ]
  },
  proposedSolution: {
    summary: 'A turn-based business simulation concept where participants manage a virtual enterprise through shifting quarterly economic conditions, receiving immediate analytical feedback based on their decisions.',
    keyMechanisms: [
      'Quarterly decision loop balancing production capacity, pricing elasticity, and marketing spend',
      'Deterministic rule structure allowing learners to trace outcomes directly to their choices',
      'Modular complexity designed to align with foundational university business topics'
    ]
  },
  researchAndReasoning: {
    frameworksExplored: [
      'Microeconomic Pricing Elasticity Concepts',
      'Porter’s Five Forces & Competitive Dynamics',
      'Unit Economics (CAC vs. Customer Retention)'
    ],
    observations: [
      'Students learn strategic tradeoffs far more effectively when consequences are immediately visible.',
      'Deterministic rule sets are preferable to purely random events for pedagogical clarity.'
    ]
  },
  developmentApproach: {
    methodology: 'Progressive specification-first design with AI-assisted review.',
    activeStages: [
      'Stage 1: Core conceptual rules and decision variables definition (Documented)',
      'Stage 2: Mathematical formula validation in standalone code (Planned)',
      'Stage 3: Interactive prototype interface (Planned)'
    ]
  },
  technologies: {
    actuallyUsed: [
      'Structured JSON Logic Schemas',
      'Analytical Concept Documentation',
      'AI-Assisted Development Tools'
    ],
    plannedOrEvaluated: [
      'Python (Simulation Engine)',
      'React & TypeScript (User Interface)',
      'JSON Schema State Persistence'
    ]
  },
  capabilities: {
    workingCapabilities: [
      'Documented turn-based simulation rules and decision loop specifications',
      'Defined conceptual relationships for marketing spend and demand sensitivity'
    ],
    currentWork: [
      'Refining variable parameter ranges and drafting mathematical relationship formulas',
      'Structuring modular scenario specifications for student study groups'
    ],
    plannedCapabilities: [
      'Tested computational Python execution engine for calculating quarterly balance sheets',
      'Interactive browser-based simulation interface',
      'Multi-player competitive simulation rooms'
    ]
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Deterministic Logic over Random Probabilities',
      rationale: 'Students need to clearly understand how specific decisions produce specific financial outcomes.',
      tradeoff: 'Reduces unpredictable market chaos, but increases learning predictability and instructional clarity.'
    },
    {
      decision: 'Specification-First Design before Writing Full Software Code',
      rationale: 'Ensures the underlying business and economic models are logically sound before building UI components.',
      tradeoff: 'Takes longer to reach a playable visual demo, but prevents fundamental architecture rewrites.'
    }
  ],
  challengesAndLessons: [
    'Challenge: Balancing realistic economic variables without overwhelming beginners with excessive financial inputs.',
    'Lesson: Focusing on 3–4 key strategic levers (price, inventory, marketing) creates a more focused learning experience than simulating an entire enterprise at once.'
  ],
  evidenceAndLinks: [
    {
      label: 'Concept Specification Repository',
      url: 'https://github.com/asliddin-choriyev/business-worlds-concept',
      type: 'github',
      note: 'Repository in preparation / Conceptual specifications',
      isPlaceholder: true
    }
  ]
};
