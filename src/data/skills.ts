import { SkillGroup } from '../types';

export const skillsData: SkillGroup[] = [
  {
    id: 'business',
    title: 'Business & Strategic Analysis',
    badge: 'Analytical Frameworks',
    description: 'Systematic frameworks and models used to dissect market dynamics, assess competitive posture, and structure commercial decisions.',
    skills: [
      {
        name: 'Business Analysis',
        context: 'Deconstructing organizational workflows, gathering requirements, and mapping functional systems to strategic objectives.',
        category: 'Business'
      },
      {
        name: 'SWOT Analysis',
        context: 'Evaluating internal capabilities against external market vectors to determine strategic viability.',
        category: 'Business'
      },
      {
        name: 'PESTEL / STEEPLE Analysis',
        context: 'Evaluating political, economic, socio-cultural, technological, and legal macro-environments.',
        category: 'Business'
      },
      {
        name: 'Porter’s Five Forces',
        context: 'Evaluating industry competition, supplier leverage, buyer power, and threat of substitutes.',
        category: 'Business'
      },
      {
        name: 'Strategic Management',
        context: 'Foundations of corporate strategy, value chain optimization, and sustainable competitive positioning.',
        category: 'Business'
      },
      {
        name: 'Product Thinking',
        context: 'Validating problem-solution fit, user persona formulation, and iterative roadmap prioritization.',
        category: 'Business'
      },
      {
        name: 'Business Planning',
        context: 'Structuring revenue models, cost structures, unit economics, and operational resource requirements.',
        category: 'Business'
      }
    ]
  },
  {
    id: 'technical',
    title: 'Technical & Software Foundations',
    badge: 'Implementation & Code',
    description: 'Programming languages, engineering fundamentals, and modern developer tooling used to translate concepts into working prototypes.',
    skills: [
      {
        name: 'Python',
        context: 'Algorithm development, data manipulation, automation scripting, and local AI model integration.',
        category: 'Technical'
      },
      {
        name: 'HTML5, CSS3 & Modern JavaScript',
        context: 'Building accessible, semantic, responsive, and performance-oriented web user interfaces.',
        category: 'Technical'
      },
      {
        name: 'Git & GitHub',
        context: 'Source code versioning, commit discipline, feature branching, and collaborative workflows.',
        category: 'Technical'
      },
      {
        name: 'AI-Assisted Development',
        context: 'Leveraging modern LLM tooling for rapid prototyping, test-case brainstorming, and code refactoring.',
        category: 'Technical'
      },
      {
        name: 'Software Fundamentals',
        context: 'Understanding computational complexity, data structures, modular software architecture, and API consumption.',
        category: 'Technical'
      }
    ]
  },
  {
    id: 'professional',
    title: 'Professional & Collaborative Competencies',
    badge: 'Execution & Leadership',
    description: 'Interpersonal, research, and communication strengths that enable effective collaboration across multi-disciplinary teams.',
    skills: [
      {
        name: 'Analytical Thinking',
        context: 'Breaking down complex ambiguous questions into verifiable hypotheses and logical components.',
        category: 'Professional'
      },
      {
        name: 'Structured Problem Solving',
        context: 'Root-cause diagnosis, eliminating assumptions, and evaluating tradeoffs between practical alternatives.',
        category: 'Professional'
      },
      {
        name: 'Written & Verbal Communication',
        context: 'Presenting technical conclusions clearly to non-technical stakeholders and articulating business logic.',
        category: 'Professional'
      },
      {
        name: 'Cross-functional Teamwork',
        context: 'Collaborating effectively with designers, developers, and academic peers under sprint deadlines.',
        category: 'Professional'
      },
      {
        name: 'Presentation & Pitching',
        context: 'Communicating project proposals, business cases, and technical demonstrations persuasively.',
        category: 'Professional'
      },
      {
        name: 'Academic Research & Synthesis',
        context: 'Evaluating primary sources, academic literature, and empirical data to ground product arguments.',
        category: 'Professional'
      }
    ]
  }
];
