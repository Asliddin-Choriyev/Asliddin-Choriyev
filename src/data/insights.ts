import { InsightArticle } from '../types';

export const insightsData: InsightArticle[] = [
  {
    id: 'learning-by-building-real-projects',
    title: 'Why the Best Way to Learn Technology is to Build With It',
    date: 'October 2024',
    readTime: '4 min read',
    category: 'Product Thinking',
    summary:
      'Theoretical concepts gain tangible meaning when translated into executable code, functional tools, and practical experiments.',
    content: [
      'In academic studies, software and technology concepts can easily become abstract if they are only studied from lecture slides or syntax manuals.',
      'However, writing real Python scripts, testing algorithms in C++, and creating tools like Telegram bots creates an immediate feedback loop: code either executes reliably or exposes an assumption that needs to be reworked.',
      'By focusing on practical building—such as orchestrating local language models or modeling a retail business in a simulation—learning becomes active and grounded in reality.',
    ],
    tags: ['Learning by Building', 'Python', 'Software Development', 'Problem Solving'],
  },
  {
    id: 'local-ai-models-practical-automation',
    title: 'The Value of Running Local AI Models for Practical Desktop Tasks',
    date: 'November 2024',
    readTime: '5 min read',
    category: 'AI & Technology',
    summary:
      'Exploring how quantized open-weight language models running locally via Ollama enable private, responsive desktop tool execution.',
    content: [
      'While commercial cloud APIs offer massive scale, relying exclusively on remote endpoints introduces recurring subscription costs, internet dependencies, and privacy concerns when passing desktop context.',
      'Experimenting with quantized models (such as Qwen3:4B and Llama 3.2:3B via Ollama) on a Windows computer demonstrates that modern open-source models are capable of fast intent classification and structured tool calling.',
      'The critical architectural rule in my personal assistant project (Jarvis) is practical utility paired with explicit safety: an assistant should perform useful tasks like launching apps, calculator commands, and Notepad operations, but always ask for user confirmation before executing disruptive system actions.',
    ],
    tags: ['Artificial Intelligence', 'Local LLMs', 'Ollama', 'Python', 'Desktop Automation'],
  },
  {
    id: 'competitive-programming-and-algorithmic-rigor',
    title: 'What Collegiate Competitive Programming Teaches You About Code',
    date: 'December 2024',
    readTime: '4 min read',
    category: 'Learning Journal',
    summary:
      'Reflections on participating in the university ICPC competition, progressing to the quarter-finals, and solving algorithmic problems under pressure.',
    content: [
      'Participating in the university ICPC competition as part of a team was one of the most intellectually rewarding experiences of my first year.',
      'Under strict time constraints, writing code that merely works is not enough: solutions must meet rigorous time and memory limits, handle edge cases, and be clear enough for teammates to understand and debug collaboratively.',
      'Advancing from the 1/8-final stage to the quarter-final reinforced the importance of mastering data structures, algorithmic complexity in C++, and disciplined teamwork under pressure.',
    ],
    tags: ['Competitive Programming', 'ICPC', 'C++', 'Algorithms', 'Teamwork'],
  },
];
