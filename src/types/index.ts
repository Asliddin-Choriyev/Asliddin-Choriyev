export type ProjectStatus = 'Concept' | 'In Progress' | 'Completed';
export type ProjectCategory = 'All' | 'Business Analysis' | 'Software & AI' | 'Product Concepts';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'demo' | 'document' | 'external';
  isPlaceholder?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: 'Business Analysis' | 'Software & AI' | 'Product Concepts';
  status: ProjectStatus;
  tagline: string;
  shortDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  personalContribution: string;
  keyHighlights: string[];
  links: ProjectLink[];
  featured: boolean;
  stageNote?: string;
}

export interface AcademicMilestone {
  id: string;
  stage: string;
  institution: string;
  partnership: string;
  direction: string;
  period: string;
  status: 'Current' | 'Progression Target';
  overview: string;
  keyStudyAreas: string[];
  interestAreas?: string[];
}

export interface EducationInfo {
  institution: string;
  collaborator: string;
  qualification: string;
  academicDirection: string;
  period: string;
  location: string;
  overview: string;
  milestones: AcademicMilestone[];
  coreCompetencies: string[];
}

export interface SkillItem {
  name: string;
  context: string;
  category: 'Business' | 'Technical' | 'Professional';
}

export interface SkillGroup {
  id: string;
  title: string;
  badge: string;
  description: string;
  skills: SkillItem[];
}

export interface ActivityItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: 'University' | 'Hackathon' | 'Competition' | 'Volunteering' | 'Initiative';
  status: 'Upcoming / Target' | 'Active' | 'Completed';
  description: string;
  learningOutcome?: string;
  placeholderNote?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  description: string;
  verified: boolean;
  credentialId?: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: 'Business Strategy' | 'AI & Technology' | 'Product Thinking' | 'Learning Journal';
  summary: string;
  content: string[];
  tags: string[];
}

export interface SocialLink {
  platform: 'GitHub' | 'LinkedIn' | 'Telegram' | 'Email';
  url: string;
  handle: string;
  label: string;
  isAvailable: boolean;
  isPlaceholder?: boolean;
}

export interface ProblemSolvingPrinciple {
  title: string;
  statusLabel: 'Demonstrated in Projects' | 'Active Development' | 'Personal Mindset';
  description: string;
}

export interface ProfileData {
  name: string;
  role: string;
  academicStatus: string;
  university: string;
  collaborator: string;
  academicDirection: string;
  positioning: string;
  positioningStatement: string;
  narrativeBio: string[];
  interests: string[];
  longTermAmbitions: string[];
  problemSolvingApproach: ProblemSolvingPrinciple[];
  location: string;
}
