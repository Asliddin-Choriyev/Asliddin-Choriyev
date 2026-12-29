export type ProjectStatus =
  | 'Fully working'
  | 'Partially working'
  | 'In development'
  | 'Live Deployment'
  | 'MVP · Active Development'
  | 'Active Development'
  | 'Prototype · Config Required'
  | 'Personal App · In Use'
  | 'Local / Unpublished'
  | 'Pending Approval'
  | 'UI Build · Static'
  | 'Experiment · Prototype'
  | 'Completed'
  | 'Archived';

export type ProjectTier = 'selected' | 'experiment';

export type ContentVisibility = 'published' | 'draft' | 'archived';

export type ProjectDeviceType = 'Desktop' | 'Tablet' | 'Mobile' | 'Overview';

export interface ProjectMediaImage {
  src: string;
  alt: string;
  device?: ProjectDeviceType;
  caption?: string;
}

export interface ProjectMedia {
  thumbnail: string;
  thumbnailAlt: string;
  gallery: ProjectMediaImage[];
}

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
  tier?: ProjectTier;
  title: string;
  tagline: string;
  cardSummary: string;
  cardHighlights: string[];
  summary: string;
  primaryCategory: string;
  architectureFlow: [string, string, string];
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
  media?: ProjectMedia;
}
