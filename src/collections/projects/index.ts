import { allRawProjects } from './entries';
import { ProjectEntry, ProjectStatus } from './types';
import { validateProject } from './validation';

export * from './types';
export * from './validation';

/**
 * Returns all published projects, filtered and validated.
 */
export function getAllProjects(options?: { includeDrafts?: boolean }): ProjectEntry[] {
  return allRawProjects
    .filter((project) => {
      // Validate schema in development
      const validation = validateProject(project);
      if (!validation.valid && import.meta.env.DEV) {
        console.warn(`[Project Collection] Invalid project: ${project.id}`, validation.errors);
      }

      if (options?.includeDrafts) {
        return project.visibility !== 'archived';
      }
      return project.visibility === 'published';
    });
}

/**
 * Finds a project entry by its unique URL slug.
 */
export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  const normalizedSlug = slug.trim().toLowerCase();
  return getAllProjects({ includeDrafts: true }).find((project) => {
    const pSlug = project.slug.toLowerCase();
    return (
      pSlug === normalizedSlug ||
      (pSlug === 'jarvis-personal-ai-assistant' && normalizedSlug === 'personal-ai-assistant')
    );
  });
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
