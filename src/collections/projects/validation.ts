import { ProjectEntry } from './types';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateProject(project: unknown): ValidationResult {
  const errors: string[] = [];

  if (!project || typeof project !== 'object') {
    return { valid: false, errors: ['Project entry must be an object'] };
  }

  const p = project as Partial<ProjectEntry>;

  if (!p.id || typeof p.id !== 'string' || p.id.trim() === '') {
    errors.push('Missing required field: id');
  }

  if (!p.slug || typeof p.slug !== 'string' || !/^[a-z0-9-]+$/.test(p.slug)) {
    errors.push('Slug must be non-empty and contain only lowercase alphanumeric characters and hyphens');
  }

  if (!p.title || typeof p.title !== 'string' || p.title.trim() === '') {
    errors.push('Missing required field: title');
  }

  if (!p.tagline || typeof p.tagline !== 'string' || p.tagline.trim() === '') {
    errors.push('Missing required field: tagline');
  }

  if (!p.summary || typeof p.summary !== 'string' || p.summary.trim() === '') {
    errors.push('Missing required field: summary');
  }

  if (!p.primaryCategory || typeof p.primaryCategory !== 'string' || p.primaryCategory.trim() === '') {
    errors.push('Missing required field: primaryCategory');
  }

  if (!Array.isArray(p.tags)) {
    errors.push('Field "tags" must be an array of strings');
  }

  const validStatuses = [
    'In Development',
    'Concept Development',
    'University Project',
    'Ongoing',
    'Exploring',
    'Planning',
    'In Progress',
    'Prototype',
    'Completed',
    'Archived',
  ];
  if (!p.status || !validStatuses.includes(p.status)) {
    errors.push(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
  }

  const validVisibilities = ['published', 'draft', 'archived'];
  if (!p.visibility || !validVisibilities.includes(p.visibility)) {
    errors.push(`Invalid visibility. Must be one of: ${validVisibilities.join(', ')}`);
  }

  if (!p.ownership || typeof p.ownership !== 'object') {
    errors.push('Missing required object: ownership');
  } else {
    if (!p.ownership.nature) {
      errors.push('Missing field: ownership.nature');
    }
    if (!p.ownership.role) {
      errors.push('Missing field: ownership.role');
    }
    if (!Array.isArray(p.ownership.personalContribution)) {
      errors.push('Field "ownership.personalContribution" must be an array of strings');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
