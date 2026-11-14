import { ProjectEntry } from '../types';
import { businessWorldsEntry } from './business-worlds';
import { localTaxiAggregatorEntry } from './local-taxi-aggregator';
import { personalAiAssistantEntry } from './personal-ai-assistant';

/**
 * Project Collection Registry
 * 
 * To add a new project (5th, 10th, 20th, etc.):
 * 1. Create a new entry file in this directory (e.g., `my-new-project.ts`).
 * 2. Import and append it to `allRawProjects` below.
 * 
 * ZERO React component or presentation code changes required.
 */
export const allRawProjects: ProjectEntry[] = [
  businessWorldsEntry,
  localTaxiAggregatorEntry,
  personalAiAssistantEntry,
];
