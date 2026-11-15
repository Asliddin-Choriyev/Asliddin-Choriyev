export type ProjectStatus = 'Concept' | 'In Progress' | 'Completed' | 'In Development' | 'University Project' | 'Ongoing';
export type ProjectCategory = 'All' | 'Artificial Intelligence' | 'Educational Technology' | 'Web Development';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'demo' | 'document' | 'external';
  isPlaceholder?: boolean;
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
  studyFormat: string;
  languageOfInstruction: string;
  overview: string;
  milestones: AcademicMilestone[];
  coreCompetencies: string[];
}

export interface SkillItem {
  name: string;
  context: string;
  category: 'Programming' | 'Artificial Intelligence' | 'Software & Development' | 'Currently Learning';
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
  category: 'Competitive Programming' | 'Volunteering' | 'University' | 'Hackathon' | 'Initiative';
  status: 'Upcoming / Target' | 'Active' | 'Completed';
  description: string;
  learningOutcome?: string;
  placeholderNote?: string;
  highlights?: string[];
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
  platform: 'Personal Email' | 'University Email' | 'GitHub' | 'LinkedIn' | 'Telegram' | 'Email';
  url: string;
  handle: string;
  label: string;
  isAvailable: boolean;
  isPlaceholder?: boolean;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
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
  headline: string;
  alternativeHeadline: string;
  shortDescription: string;
  personalPhilosophy: string;
  location: string;
  studyFormat: string;
  languageOfInstruction: string;
  narrativeBio: string[];
  interests: string[];
  languages: LanguageItem[];
  futureGoals: string[];
  learningPrinciples: {
    title: string;
    description: string;
  }[];
}
