import { EducationInfo } from '../types';
import { uiTranslations } from '../i18n/ui';

const edu = uiTranslations.en.education;

export const educationData: EducationInfo = {
  institution: edu.institution,
  major: edu.major,
  stage: edu.stage,
  collaborator: edu.collaboration,
  format: 'Full-time',
  language: 'English',
  location: edu.location,
  overview: `${edu.major} · ${edu.stage} · ${edu.collaboration} · ${edu.formatAndLanguage}`,
};
