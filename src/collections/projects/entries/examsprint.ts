import { ProjectEntry } from '../types';

export const examSprint: ProjectEntry = {
  id: 'proj-examsprint',
  slug: 'examsprint',
  title: 'ExamSprint',
  tagline: 'Cohort-based examination preparation platform concept for IELTS, SAT, and university admissions.',
  summary:
    'An EdTech platform concept focused on structured, cohort-based examination preparation. Designed around live online lessons, personalized student dashboards, progress tracking, and structured study programmes.',
  primaryCategory: 'Educational Technology',
  tags: ['EdTech', 'Cohort Learning', 'Exam Preparation', 'Student Research (1,200+)', 'Team Project'],
  status: 'University Project',
  statusNuance: 'Collaborative academic project with primary user research & product formulation',
  visibility: 'published',
  ownership: {
    nature: 'Academic Initiative',
    role: 'Product Researcher & Team Contributor',
    collaborators: ['Academic Project Team Members'],
    personalContribution: [
      'Participated in comprehensive student research gathering and analyzing more than 1,200 survey responses',
      'Conducted competitive analysis of existing digital exam prep and tutoring platforms',
      'Contributed to the core product concept, value proposition formulation, and feature prioritization',
      'Collaborated on presentation materials, slide deck synthesis, and team project delivery',
      'Actively worked with team members through academic feedback cycles',
    ],
    teamNote:
      'Collaborative university coursework project where deliverables and research were produced together as an academic team.',
  },
  problemAndContext: {
    summary:
      'Students preparing for high-stakes exams (IELTS, SAT, and university entrance tests) often struggle with isolated self-study, lack of accountability, inconsistent schedules, and fragmented study materials.',
    keyFrictions: [
      'High dropout rates and lack of motivation in self-paced asynchronous online courses',
      'Expensive private tutoring that remains inaccessible to many students',
      'Difficulty for students to objectively measure their progress over time',
    ],
  },
  proposedSolution: {
    summary:
      'A cohort-based online platform blending scheduled live lessons with peer community accountability and structured progress dashboards.',
    coreHypothesis:
      'Structured cohorts combined with transparent progress dashboards significantly increase study consistency and exam readiness.',
    keyMechanisms: [
      'Cohort-based learning: students progress through structured exam schedules together',
      'Live interactive lessons with qualified instructors and peer discussion',
      'Personalized student dashboard showing study milestones and completion metrics',
      'Granular progress tracking for diagnostic test scores and practice sections',
    ],
  },
  researchAndReasoning: {
    frameworksExplored: ['User Survey Analysis (1,200+ responses)', 'Competitor Benchmarking', 'Value Proposition Design'],
    observations: [
      'Over 1,200 student responses highlighted accountability and clear milestone tracking as the two most requested features.',
      'Students valued peer interaction and schedule discipline over passive video libraries.',
    ],
  },
  capabilities: {
    workingCapabilities: [
      'Synthesized empirical dataset from 1,200+ student survey respondents',
      'Competitor feature matrix across regional and international exam prep services',
      'Complete product concept presentation and value proposition deck',
    ],
    currentWork: [
      'Refining curriculum pathway structures for English proficiency tests',
    ],
    plannedCapabilities: [
      'Interactive student dashboard mockups and interactive wireframes',
      'Automated diagnostic score calculators and practice quiz interfaces',
    ],
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Emphasizing cohort-based pacing over purely on-demand recordings',
      rationale: 'Survey findings indicated that accountability and fixed schedules drive higher completion rates.',
      tradeoff: 'Requires schedule coordination compared to completely flexible on-demand courses.',
    },
    {
      decision: 'Targeting standardized exams (IELTS, SAT, entrance tests)',
      rationale: 'Addresses clearly defined student goals with measurable target outcomes.',
      tradeoff: 'Requires maintaining specific test format curricula as exam formats evolve.',
    },
  ],
  challengesAndLessons: [
    'Analyzing large survey datasets (1,200+ entries) requires rigorous categorization to avoid subjective bias.',
    'Presenting a collaborative product concept effectively requires tight alignment between research data and proposed features.',
  ],
};
