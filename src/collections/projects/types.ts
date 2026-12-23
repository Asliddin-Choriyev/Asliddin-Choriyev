export type ProjectStatus =
  | 'Live Deployment'
  | 'Active Build'
  | 'Local Build · Unpublished'
  | 'Functional · Pending Approval'
  | 'Competition Prototype'
  | 'Completed'
  | 'Archived';

export type ContentVisibility = 'published' | 'draft' | 'archived';

export interface ProjectOwnership {
  nature: 'Individual' | 'Collaborative';
  role: string;
  personalContribution: string[];
  disclaimer?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'demo' | 'telegram' | 'external';
}

export interface ProjectEntry {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  primaryCategory: string;
  tags: string[];
  status: ProjectStatus;
  statusNote: string;
  visibility: ContentVisibility;
  ownership: ProjectOwnership;
  technologies: {
    actuallyUsed: string[];
  };
  capabilities: {
    workingCapabilities: string[];
    currentScope?: string;
  };
  evidenceAndLinks?: ProjectLink[];
}
