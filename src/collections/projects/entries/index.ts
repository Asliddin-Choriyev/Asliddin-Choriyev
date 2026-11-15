import { ProjectEntry } from '../types';
import { jarvisAiAssistant } from './jarvis-ai-assistant';
import { businessWorlds } from './business-worlds';
import { examSprint } from './examsprint';
import { webDigitalExperiments } from './web-digital-experiments';

/**
 * Project Collection Registry
 * 
 * Featured Projects directly from Asliddin Choriyev's profile:
 * 01. Jarvis — Personal AI Assistant (Artificial Intelligence)
 * 02. Business Worlds (Educational Technology / Simulation)
 * 03. ExamSprint (Educational Technology / Team Project)
 * 04. Web Development & Digital Experiments (Web Development / Software)
 */
export const allRawProjects: ProjectEntry[] = [
  jarvisAiAssistant,
  businessWorlds,
  examSprint,
  webDigitalExperiments,
];
