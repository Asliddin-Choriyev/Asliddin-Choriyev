export type ProjectStatus =
  | 'In Development'
  | 'Concept Development'
  | 'University Project'
  | 'Ongoing'
  | 'Exploring'
  | 'Planning'
  | 'In Progress'
  | 'Prototype'
  | 'Completed'
  | 'Archived';

export type ContentVisibility = 'published' | 'draft' | 'archived';

export interface ProjectTimeline {
  startDate?: string;
  endDate?: string;
  lastUpdated?: string;
}

export interface ProjectMilestone {
  date?: string;
  title: string;
  description?: string;
  status?: 'Completed' | 'In Progress' | 'Planned';
}

export interface ProjectOwnership {
  nature: 'Individual' | 'Collaborative' | 'Academic Initiative';
  role: string;
  collaborators?: string[];
  personalContribution: string[];
  teamNote?: string;
}

export interface CaseStudyDecision {
  decision: string;
  rationale: string;
  tradeoff?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'demo' | 'document' | 'external';
  note?: string;
  isPlaceholder: boolean;
}

export interface ProjectEntry {
  // Required Identifiers
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  primaryCategory: string;
  tags: string[];
  status: ProjectStatus;
  statusNuance?: string;
  visibility: ContentVisibility;
  ownership: ProjectOwnership;

  // Optional Chronology & Milestones
  timeline?: ProjectTimeline;
  developmentMilestones?: ProjectMilestone[];

  // Optional Evidence-Based Analytical Sections
  problemAndContext?: {
    summary: string;
    keyFrictions?: string[];
  };
  proposedSolution?: {
    summary: string;
    coreHypothesis?: string;
    keyMechanisms?: string[];
  };
  researchAndReasoning?: {
    frameworksExplored?: string[];
    observations?: string[];
  };
  developmentApproach?: {
    methodology?: string;
    activeStages?: string[];
  };
  technologies?: {
    actuallyUsed: string[];
    plannedOrEvaluated?: string[];
  };
  capabilities?: {
    workingCapabilities?: string[];
    currentWork?: string[];
    plannedCapabilities?: string[];
  };
  decisionsAndTradeoffs?: CaseStudyDecision[];
  challengesAndLessons?: string[];
  evidenceAndLinks?: ProjectLink[];
}
