import { ProjectEntry } from '../types';

export const localTaxiAggregatorEntry: ProjectEntry = {
  id: 'proj-local-taxi-aggregator',
  slug: 'local-taxi-aggregator',
  title: 'Local Taxi Aggregator',
  tagline: 'Regional mobility and dispatch concept addressing transit friction in outer districts of Andijan.',
  summary: 'A collaborative product concept examining the inefficiencies of fragmented local taxi operators in outer districts of Andijan, exploring simplified booking workflows and upfront fare clarity.',
  primaryCategory: 'Product Concepts & Mobility',
  tags: ['Product Concept', 'Regional Transit', 'Mobility', 'Collaborative Study', 'Andijan'],
  status: 'Exploring',
  statusNuance: 'Collaborative regional transit concept study',
  visibility: 'published',
  ownership: {
    nature: 'Collaborative',
    role: 'Product Concept Co-Creator',
    collaborators: ['Project Collaborator (Local implementation & acquisition focus)'],
    personalContribution: [
      'Structuring the conceptual problem statement regarding regional taxi friction in outer districts of Andijan',
      'Deconstructing accessibility challenges (reliance on phone calls, repeated address explanations, and lack of upfront fare transparency)',
      'Drafting initial system workflow outlines and fixed-corridor dispatch concepts'
    ],
    teamNote: 'Collaborative initiative where my focus is on product thinking, system workflows, and problem framing, while my project partner participates in local implementation and driver acquisition discussions.'
  },
  timeline: {
    startDate: '2024',
    lastUpdated: 'November 2024'
  },
  problemAndContext: {
    summary: 'In the outer districts of Andijan, passenger transit relies heavily on fragmented informal taxi operators. Passengers must repeatedly call dispatchers or drivers to explain their exact pickup and drop-off locations, with uncertain arrival times and zero upfront fare transparency.',
    keyFrictions: [
      'Fragmented local taxi operators with inconsistent dispatch coordination',
      'Need to repeatedly explain pickup and destination addresses over phone calls',
      'Lack of upfront fare transparency before commencing journeys',
      'Potential accessibility barriers if an app requires high data consumption or complex smartphone interactions'
    ]
  },
  proposedSolution: {
    summary: 'A conceptual lightweight dispatch and booking workflow designed specifically for regional transit corridors, exploring standardized route fares and low-friction booking interactions.',
    keyMechanisms: [
      'Fixed-corridor transit model with pre-agreed benchmark pricing between outer districts and main transport hubs',
      'Simplified booking interface designed for minimal data consumption',
      'Exploration of hybrid booking channels (lightweight web interface with potential message/call fallback)'
    ]
  },
  researchAndReasoning: {
    frameworksExplored: [
      'Customer Journey Mapping (Outer District Commuters)',
      'Problem-Solution Fit Analysis',
      'Accessibility Analysis for Low-Bandwidth Infrastructure'
    ],
    observations: [
      'In secondary districts, fare certainty and eliminating address-explanation friction are prioritized over complex on-demand ride tracking.',
      'A successful concept must respect the operational habits of existing independent drivers rather than attempting full immediate replacement.'
    ]
  },
  developmentApproach: {
    methodology: 'Collaborative product discovery and conceptual system modeling.',
    activeStages: [
      'Stage 1: Problem identification and conceptual dispatch workflow drafting (Current)',
      'Stage 2: Gathering feedback on local driver acquisition constraints (Ongoing)',
      'Stage 3: Interactive prototype wireframing (Planned)'
    ]
  },
  technologies: {
    actuallyUsed: [
      'Product Requirement Documentation',
      'System Workflow Mapping'
    ],
    plannedOrEvaluated: [
      'Figma (UI Concept Prototyping)',
      'Lightweight Mobile Web Technologies',
      'Mapping & Messaging APIs'
    ]
  },
  capabilities: {
    workingCapabilities: [
      'Documented problem-space analysis for Andijan outer district transit',
      'Conceptual system architecture mapping dispatcher, driver, and passenger communication flows'
    ],
    currentWork: [
      'Refining user journey diagrams with collaborator feedback',
      'Examining dispatch coordination workflows for suburban routes'
    ],
    plannedCapabilities: [
      'Interactive wireframe prototype demonstrating the booking workflow',
      'Technical feasibility validation for fixed-corridor fare calculation'
    ]
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Focus on Known Regional Corridors over Dynamic City-Wide Point-to-Point Routing',
      rationale: 'Outer district transit operates predominantly along established suburban corridors rather than random city street grids.',
      tradeoff: 'Limits point-to-point freedom, but dramatically simplifies dispatch matching and fare predictability.'
    }
  ],
  challengesAndLessons: [
    'Challenge: Designing a product for an environment where smartphone digital literacy varies widely.',
    'Lesson: Practical product thinking requires tailoring solutions to existing local habits rather than importing metropolitan assumptions wholesale.'
  ],
  evidenceAndLinks: [
    {
      label: 'Concept Overview Document',
      url: '#',
      type: 'document',
      note: 'Documentation in preparation / Conceptual study',
      isPlaceholder: true
    }
  ]
};
