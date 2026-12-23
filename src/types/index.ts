export type ProjectCategory =
  | 'All'
  | 'Mobile · React Native'
  | 'Python & Telegram Bots'
  | 'Backend & Applied AI'
  | 'Web & Mini Apps';

export interface EducationInfo {
  institution: string;
  collaborator: string;
  programme: string;
  location: string;
  overview: string;
  note?: string;
}

export interface SkillItem {
  name: string;
  context: string;
  level?: 'Practical' | 'Foundational';
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ActivityItem {
  id: string;
  title: string;
  organization: string;
  category: 'Competitive Programming';
  participationType: string;
  description: string;
  highlights: string[];
}

export interface SocialLink {
  platform: 'Email' | 'GitHub' | 'Telegram';
  url: string;
  handle: string;
  label: string;
}

export interface ProfileData {
  name: string;
  role: string;
  specialization: string;
  location: string;
  university: string;
  collaborator: string;
  programme: string;
  headline: string;
  shortDescription: string;
  narrativeBio: string[];
  interests: string[];
  currentFocus: string[];
}
