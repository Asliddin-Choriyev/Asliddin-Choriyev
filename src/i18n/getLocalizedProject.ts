import { ProjectEntry } from '../collections/projects';
import { Locale } from './types';
import { selectedProjectsTranslations } from './projects-selected-i18n';

export function getLocalizedProject(project: ProjectEntry, locale: Locale): ProjectEntry {
  if (locale === 'en') {
    return project;
  }

  const tr = selectedProjectsTranslations[locale]?.[project.id];
  if (!tr) {
    if (import.meta.env.DEV) {
      console.warn(`[i18n] Missing "${locale}" translation for project "${project.id}"`);
    }
    return project;
  }

  const localizedActuallyUsed = tr.actuallyUsedOverrides
    ? project.technologies.actuallyUsed.map((tech) => tr.actuallyUsedOverrides?.[tech] ?? tech)
    : project.technologies.actuallyUsed;

  const localizedMedia = project.media
    ? {
        ...project.media,
        thumbnailAlt: tr.thumbnailAlt ?? project.media.thumbnailAlt,
        gallery: project.media.gallery.map((img, idx) => ({
          ...img,
          alt: tr.gallery?.[idx]?.alt ?? img.alt,
          caption: tr.gallery?.[idx]?.caption ?? img.caption,
        })),
      }
    : undefined;

  return {
    ...project,
    title: tr.title,
    tagline: tr.tagline,
    cardSummary: tr.cardSummary,
    cardHighlights: tr.cardHighlights,
    summary: tr.summary,
    architectureFlow: tr.architectureFlow ?? project.architectureFlow,
    statusNote: tr.statusNote,
    ownership: {
      ...project.ownership,
      role: tr.role,
      personalContribution: tr.personalContribution,
      disclaimer: tr.disclaimer ?? project.ownership.disclaimer,
    },
    technologies: {
      actuallyUsed: localizedActuallyUsed,
    },
    capabilities: {
      workingCapabilities: tr.workingCapabilities,
      currentScope: tr.currentScope ?? project.capabilities.currentScope,
    },
    media: localizedMedia,
  };
}
