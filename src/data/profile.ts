import { ProfileData } from '../types';
import { uiTranslations } from '../i18n/ui';

const en = uiTranslations.en;

export const profileData: ProfileData = {
  name: en.hero.name,
  role: en.hero.role,
  location: en.hero.location,
  heroHeadlinePrefix: en.hero.headlinePrefix,
  heroHeadlineAccent: en.hero.headlineAccent,
  heroLead: en.hero.supportingText,
  narrativeBio: en.about.bio,
  principles: en.about.focusAreas,
};
