import { SkillGroup } from '../types';

export const skillsData: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Web & Mobile Development',
    description:
      'Technologies used to build responsive web applications, cross-platform iOS/Android apps, and Telegram Mini Apps.',
    skills: [
      {
        name: 'React Native & Expo',
        context: 'Cross-platform mobile apps built with Expo and React Native CLI, React Navigation / Expo Router, native notifications, audio (expo-av), and sensors.',
      },
      {
        name: 'React & Vite',
        context: 'Component-based single-page web applications and Telegram Mini App interfaces with fast Vite bundling.',
      },
      {
        name: 'TypeScript, JavaScript & Tailwind CSS',
        context: 'Typed React and React Native architectures, Zustand state management, HTML5/CSS3, and utility-first UI styling.',
      },
    ],
  },
  {
    id: 'backend-bots',
    title: 'Python, Backend & Telegram Bots',
    description:
      'Backend frameworks and asynchronous bot libraries used across independent tools and hackathon builds.',
    skills: [
      {
        name: 'Python',
        context: 'Asynchronous HTTP integrations (httpx), Fernet session encryption, Excel/PDF file tooling, and pytest suites.',
      },
      {
        name: 'Telegram Bots (aiogram 3 & PTB 22)',
        context: 'Modular async bot routers, custom middlewares, inline keyboards, Mini App launchers, and encrypted LMS API sessions.',
      },
      {
        name: 'FastAPI & Flask',
        context: 'Building REST endpoints, serverless Python APIs on Vercel, and OpenAI function-calling services.',
      },
    ],
  },
  {
    id: 'data-tooling',
    title: 'Databases, Tooling & Foundations',
    description:
      'Relational and embedded databases, on-device mobile persistence, deployment workflows, and programming foundations.',
    skills: [
      {
        name: 'SQLite, DuckDB & AsyncStorage',
        context: 'Normalized SQLite schemas (aiosqlite & expo-sqlite in WAL mode), mobile AsyncStorage, and 500k-row analytical DuckDB queries.',
      },
      {
        name: 'Git, GitHub, Docker & Vercel',
        context: 'Version control across 30+ public repositories, Docker containerization, and static/serverless Vercel deployments.',
      },
      {
        name: 'C++',
        level: 'Foundational',
        context: 'Foundational syntax and algorithmic problem-solving used early in programming studies and team ICPC contests.',
      },
    ],
  },
];
