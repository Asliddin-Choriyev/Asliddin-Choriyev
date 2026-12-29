import { allRawProjects } from './entries';
import { ProjectEntry, ProjectStatus } from './types';
import { validateProject } from './validation';

export * from './types';
export * from './validation';

/**
 * Returns the published portfolio projects (the 8 approved selected entries), validated cleanly.
 */
export function getAllProjects(): ProjectEntry[] {
  return allRawProjects.filter((project) => {
    const validation = validateProject(project);
    if (!validation.valid && import.meta.env.DEV) {
      console.warn(`[Project Collection] Invalid project: ${project.id}`, validation.errors);
    }

    return project.visibility === 'published' && (project.tier || 'selected') === 'selected';
  });
}

export function getSelectedProjects(): ProjectEntry[] {
  return getAllProjects();
}

/**
 * Finds a published project entry by its unique URL slug.
 */
export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  const normalizedSlug = slug.trim().toLowerCase();
  return getAllProjects().find((project) => project.slug.toLowerCase() === normalizedSlug);
}

/**
 * Dynamically derives unique categories with their corresponding project counts.
 */
export function getCategoriesWithCounts(): { name: string; count: number }[] {
  const published = getAllProjects();
  const counts: Record<string, number> = {};

  published.forEach((p) => {
    counts[p.primaryCategory] = (counts[p.primaryCategory] || 0) + 1;
  });

  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

/**
 * Dynamically derives all active statuses present in published projects.
 */
export function getActiveStatuses(): ProjectStatus[] {
  const published = getAllProjects();
  const statuses = new Set<ProjectStatus>();
  published.forEach((p) => statuses.add(p.status));
  return Array.from(statuses);
}
