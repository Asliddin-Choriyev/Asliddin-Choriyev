export type ProjectCategory =
  | 'All'
  | 'Web & Full-Stack'
  | 'Mobile · React Native'
  | 'Python & Telegram Bots'
  | 'Backend & Applied AI'
  | 'React Mini-Apps'
  | 'JavaScript & API Utilities'
  | 'Responsive Web & UI Builds';

export type SkillProficiency =
  | 'Independent Development'
  | 'Development Tools'
  | 'Documentation-Assisted'
  | 'Foundational Knowledge';

export interface EducationInfo {
  institution: string;
  major: string;
  stage: string;
  collaborator: string;
  format: string;
  language: string;
  location: string;
  overview: string;
}

export interface SkillNote {
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  level: SkillProficiency;
  technologies: string[];
  description: string;
  notes?: SkillNote[];
}

export interface SocialLink {
  platform: 'Email' | 'Phone' | 'GitHub' | 'Telegram';
  url: string;
  handle: string;
  label: string;
}

export interface EngineeringPrinciple {
  title: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  heroHeadlinePrefix: string;
  heroHeadlineAccent: string;
  heroLead: string;
  narrativeBio: string[];
  principles: EngineeringPrinciple[];
}
