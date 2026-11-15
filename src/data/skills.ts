import { SkillGroup } from '../types';

export const skillsData: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    badge: 'Languages & Code',
    description:
      'Core programming languages applied to practical software development, algorithm practice, and personal utility projects.',
    skills: [
      {
        name: 'Python',
        context: 'Practical programming and personal projects: automation scripts, AI tool integration, and desktop utilities.',
        category: 'Programming',
      },
      {
        name: 'C++',
        context: 'Foundational knowledge, currently improving through competitive programming and algorithmic problem-solving.',
        category: 'Programming',
      },
      {
        name: 'HTML, CSS & JavaScript',
        context: 'Web development exploration: building responsive interfaces and interactive client-side web components.',
        category: 'Programming',
      },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    badge: 'Models & Tooling',
    description:
      'Hands-on experimentation with open-weight language models, prompt orchestration, and AI-assisted workflows.',
    skills: [
      {
        name: 'AI Models',
        context: 'Deploying and running quantized open-weight models (Qwen, Llama) locally for desktop tasks.',
        category: 'Artificial Intelligence',
      },
      {
        name: 'LLM Experimentation',
        context: 'Testing local inference workflows via Ollama, evaluating prompt engineering and response parsing.',
        category: 'Artificial Intelligence',
      },
      {
        name: 'AI-Assisted Development',
        context: 'Leveraging AI developer assistants to accelerate prototyping, explore implementations, and refactor code.',
        category: 'Artificial Intelligence',
      },
      {
        name: 'AI Tool Integration',
        context: 'Connecting language model outputs to structured execution loops and desktop application commands.',
        category: 'Artificial Intelligence',
      },
    ],
  },
  {
    id: 'software-dev',
    title: 'Software & Development',
    badge: 'Prototypes & Tooling',
    description:
      'Practical software engineering tooling, bot development, and reproducible local development environments.',
    skills: [
      {
        name: 'Personal AI Agent Development',
        context: 'Designing interactive agent loops that safely execute local computer tasks with user confirmation.',
        category: 'Software & Development',
      },
      {
        name: 'Telegram Bot Development',
        context: 'Building interactive automated bots on Telegram for utility workflows and user interaction.',
        category: 'Software & Development',
      },
      {
        name: 'Website Development',
        context: 'Creating clean, responsive, and performance-focused web interfaces with modern frontend tooling.',
        category: 'Software & Development',
      },
      {
        name: 'Python Automation',
        context: 'Writing scripts to automate local desktop operations, file actions, and computational workflows.',
        category: 'Software & Development',
      },
      {
        name: 'Local Development Environments',
        context: 'Configuring Windows environments, terminal CLI tools, virtual environments, and local model servers.',
        category: 'Software & Development',
      },
      {
        name: 'Git & GitHub',
        context: 'Version control, commit discipline, branch management, and tracking project histories.',
        category: 'Software & Development',
      },
    ],
  },
  {
    id: 'currently-learning',
    title: 'Currently Learning',
    badge: 'Active Growth',
    description:
      'Active areas of ongoing study, deeper algorithmic training, and advancing software engineering capabilities.',
    skills: [
      {
        name: 'Advanced C++ Syntax',
        context: 'Deepening understanding of memory management, standard library algorithms, and modern C++ practices.',
        category: 'Currently Learning',
      },
      {
        name: 'Algorithms & Data Structures',
        context: 'Studying sorting, searching, graph traversal, trees, and dynamic programming for competitive programming.',
        category: 'Currently Learning',
      },
      {
        name: 'Competitive Programming',
        context: 'Practicing speed, problem decomposition, and algorithmic rigor for collegiate programming contests.',
        category: 'Currently Learning',
      },
      {
        name: 'More Advanced Software Development',
        context: 'Expanding modular system design, clean architecture, and reliable software construction principles.',
        category: 'Currently Learning',
      },
      {
        name: 'Building More Capable AI Agents',
        context: 'Exploring structured tool use, memory mechanisms, and multi-step desktop task automation.',
        category: 'Currently Learning',
      },
    ],
  },
];
