import { ProjectDeviceType, ProjectStatus } from '../collections/projects';
import { SkillGroup, SkillProficiency } from '../types';

export type Locale = 'en' | 'uz' | 'ru';

export interface ProjectTranslation {
  title: string;
  tagline: string;
  cardSummary: string;
  cardHighlights: string[];
  summary: string;
  architectureFlow?: [string, string, string];
  statusNote: string;
  role: string;
  personalContribution: string[];
  disclaimer?: string;
  workingCapabilities: string[];
  currentScope?: string;
  actuallyUsedOverrides?: Record<string, string>;
  thumbnailAlt?: string;
  gallery?: Array<{
    alt: string;
    caption?: string;
  }>;
}

export interface SpotlightItemTranslation {
  id: string;
  tabLabel: string;
  shortTabLabel: string;
  systemName: string;
  summary: string;
  status: ProjectStatus;
  specs: [string, string, string];
  slug: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface CvProjectSummary {
  name: string;
  stack: string;
  status: string;
  links?: Array<{ label: string; url: string }>;
  description: string;
}

export interface CvContentTranslation {
  documentTitle: string;
  displayName: string;
  roleTitle: string;
  location: string;
  pdfPath: string;
  pdfFileName: string;
  contactLabels: {
    email: string;
    phone: string;
    website: string;
    github: string;
    telegram: string;
    location: string;
  };
  toolbar: {
    backToPortfolio: string;
    cvLanguageLabel: string;
    downloadActivePdf: string;
    allVersionsLabel: string;
    printCv: string;
  };
  sections: {
    contact: string;
    summary: string;
    skills: string;
    projects: string;
    education: string;
    languages: string;
  };
  summaryText: string;
  skillTiers: Array<{
    label: string;
    items: string;
  }>;
  developmentApproach: {
    label: string;
    description: string;
  };
  projects: CvProjectSummary[];
  education: {
    institution: string;
    programmeLabel: string;
    major: string;
    stageLabel: string;
    stage: string;
    collaboration: string;
    formatAndLanguage: string;
  };
  languages: Array<{
    language: string;
    proficiency: string;
  }>;
}

export interface UiTranslation {
  locale: Locale;
  languageName: string;
  shortCode: 'EN' | 'UZ' | 'RU';
  meta: {
    htmlLang: string;
    ogLocale: string;
    homeTitle: string;
    cvTitle: string;
    notFoundTitle: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    backToTopAria: string;
    logoAlt: string;
    primaryNavAria: string;
    mobileNavAria: string;
    languageSwitcherAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    items: {
      projects: string;
      skills: string;
      about: string;
      education: string;
      cv: string;
      contact: string;
    };
    cta: string;
  };
  hero: {
    location: string;
    role: string;
    name: string;
    headlinePrefix: string;
    headlineAccent: string;
    supportingText: string;
    viewProjectsCta: string;
    viewCvCta: string;
    contactCta: string;
    featuredLabel: string;
    featuredTabsAria: string;
    projectDetailsLink: string;
    githubLink: string;
    liveDemoLink: string;
    spotlightItems: SpotlightItemTranslation[];
  };
  projects: {
    title: string;
    subtitle: string;
    filterAria: string;
    allFilter: string;
    noCategoryTitle: string;
    noCategoryBody: string;
    viewsCount: (count: number) => string;
    detailsButton: string;
    githubLabel: string;
    githubRepoLabel: string;
    liveDemoLabel: string;
    categories: Record<string, string>;
    statuses: Record<ProjectStatus, string>;
    unpublishedLabels: {
      pendingPermission: string;
      personalPhoneApp: string;
      localUnpublished: string;
    };
    modal: {
      notFoundTitle: string;
      notFoundBodyPrefix: string;
      notFoundBodySuffix: string;
      backToProjects: string;
      closeAria: string;
      screenshotsHeading: string;
      expandButton: string;
      expandAria: string;
      zoomAria: string;
      prevButton: string;
      prevAria: string;
      nextButton: string;
      nextAria: string;
      closeLightboxButton: string;
      closeLightboxAria: string;
      fullSizeAriaSuffix: string;
      viewFallback: (index: number) => string;
      selectScreenshotAria: (index: number, alt: string) => string;
      devices: Record<ProjectDeviceType, string>;
      whatIBuiltHeading: string;
      statusAndNotesHeading: string;
      technologiesHeading: string;
    };
  };
  skills: {
    title: string;
    subtitle: string;
    keyAria: string;
    levelLabels: Record<SkillProficiency, string>;
    levelDescriptions: Record<SkillProficiency, string>;
    groups: SkillGroup[];
    aiApproach: {
      tag: string;
      title: string;
      description: string;
    };
  };
  about: {
    title: string;
    bio: string[];
    focusAreas: Array<{
      title: string;
      detail: string;
    }>;
    cvCallout: {
      eyebrow: string;
      title: string;
      description: string;
      openCvButton: string;
      downloadPdfLabel: string;
    };
  };
  education: {
    title: string;
    institution: string;
    programmeLabel: string;
    major: string;
    stageLabel: string;
    stage: string;
    collaborationLabel: string;
    collaboration: string;
    formatLabel: string;
    formatAndLanguage: string;
    location: string;
  };
  contact: {
    title: string;
    subtitle: string;
    sendEmailButton: string;
    copyEmailAria: string;
    copiedLabel: string;
    openCvButton: string;
    profilesHeading: string;
    socialLabels: {
      Email: string;
      Phone: string;
      GitHub: string;
      Telegram: string;
    };
    form: {
      heading: string;
      helperNote: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      sendingButton: string;
      resetButton: string;
      successMessage: string;
      activationMessage: string;
      errorMessage: string;
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
        messageTooShort: string;
      };
    };
  };
  footer: {
    location: string;
    links: {
      projects: string;
      skills: string;
      about: string;
      cv: string;
      contact: string;
      top: string;
    };
  };
  cv: CvContentTranslation;
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    backHomeButton: string;
    viewProjectsButton: string;
    viewCvButton: string;
  };
}
