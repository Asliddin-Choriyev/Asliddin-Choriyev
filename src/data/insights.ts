import { InsightArticle } from '../types';

export const insightsData: InsightArticle[] = [
  {
    id: 'bridging-business-frameworks-and-code',
    title: 'Why Business Students Must Learn to Write Working Code',
    date: 'October 2024',
    readTime: '4 min read',
    category: 'Product Thinking',
    summary: 'Theoretical business models like SWOT and Porter’s Five Forces gain tangible power when translated into executable algorithms and data-driven product simulations.',
    content: [
      'In traditional academic settings, business strategy and computer science are often taught in silos. Strategy is analyzed via case study essays, while software engineering focuses on syntax and algorithmic puzzles.',
      'However, modern digital organizations operate where strategic assumptions immediately manifest as software features, data schemas, and user interfaces.',
      'Learning to code as an IT for Business student transforms how I evaluate feasibility: instead of treating technology as a "black box" to be outsourced, I can prototype hypotheses directly, measure unit economics empirically, and communicate with engineers on their terms.'
    ],
    tags: ['IT for Business', 'Strategy', 'Software Engineering', 'Education']
  },
  {
    id: 'local-ai-models-practical-automation',
    title: 'The Value of Running Local AI Models for Personal Productivity',
    date: 'November 2024',
    readTime: '5 min read',
    category: 'AI & Technology',
    summary: 'Exploring how open-weight language models running on local hardware provide private, predictable automation with explicit human-in-the-loop oversight.',
    content: [
      'While commercial cloud APIs offer immense scale, relying exclusively on remote endpoints introduces recurring costs, internet dependency, and data privacy trade-offs when processing personal study materials and sensitive documents.',
      'Experimenting with quantized models (such as Llama 3 and Mistral via Ollama) on consumer laptops demonstrates that modern open-source models are capable of high-accuracy summarization and structured JSON extraction.',
      'The critical architectural design pattern is the "human approval gate": an AI system should analyze and propose filesystem or operating system actions, but never execute writes without explicit confirmation from the user.'
    ],
    tags: ['Artificial Intelligence', 'Local LLMs', 'Privacy', 'Python']
  },
  {
    id: 'simulation-as-learning-medium',
    title: 'Designing Business Worlds: What Turning Economics into Rules Teaches Us',
    date: 'December 2024',
    readTime: '4 min read',
    category: 'Business Strategy',
    summary: 'Reflections on modeling competitive elasticity, inventory bottlenecks, and customer acquisition costs in a turn-based simulation.',
    content: [
      'When formulating the logic for the Business Worlds concept, the primary intellectual challenge was not writing the code, but structuring the mathematical equations governing market share.',
      'If two virtual competitors both increase marketing expenditure while lowering prices, what is the net effect on customer acquisition cost? How does supply chain lead time affect cash reserves?',
      'Translating abstract economic principles into deterministic Python functions forces a clarity of thought that writing an essay cannot replicate. Every assumption must be quantified, tested, and balanced.'
    ],
    tags: ['Simulation', 'Game Theory', 'Economics', 'Systems Thinking']
  }
];
