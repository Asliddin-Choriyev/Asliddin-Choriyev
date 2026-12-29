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

  if (p.tier && !['selected', 'experiment'].includes(p.tier)) {
    errors.push('Field "tier" must be either "selected" or "experiment"');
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
    'Fully working',
    'Partially working',
    'In development',
    'Live Deployment',
    'MVP · Active Development',
    'Active Development',
    'Prototype · Config Required',
    'Personal App · In Use',
    'Local / Unpublished',
    'Pending Approval',
    'UI Build · Static',
    'Experiment · Prototype',
    'Completed',
    'Archived',
  ];
  if (!p.status || !validStatuses.includes(p.status)) {
    errors.push(`Invalid status "${p.status}". Must be one of: ${validStatuses.join(', ')}`);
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

  if (p.media) {
    if (!p.media.thumbnail || typeof p.media.thumbnail !== 'string') {
      errors.push('Media object requires a valid thumbnail path');
    }
    if (!Array.isArray(p.media.gallery) || p.media.gallery.length === 0) {
      errors.push('Media object requires a non-empty gallery array');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
