import { ProjectEntry } from '../types';

export const personalAiAssistantEntry: ProjectEntry = {
  id: 'proj-personal-ai-assistant',
  slug: 'personal-ai-assistant',
  title: 'Personal AI Assistant',
  tagline: 'Locally operated Python experiment interfacing with open-weight language models.',
  summary: 'An individual technical experiment in Python exploring local model inference via Ollama (Qwen, Llama) to execute desktop tasks (calculator, Notepad, file actions) with an affirmative human confirmation prompt.',
  primaryCategory: 'Software & AI',
  tags: ['Python', 'Local AI', 'Ollama', 'Qwen', 'Llama', 'Prototype'],
  status: 'Prototype',
  statusNuance: 'Working Python prototype with local LLM inference',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer & Experimenter',
    personalContribution: [
      'Configuring and running local open-weight language models (Qwen and Llama) via Ollama on local hardware',
      'Developing a Python command loop to parse model responses into structured system actions',
      'Implementing utility integrations for desktop tasks (calculator execution, Notepad interaction)',
      'Building an interactive confirmation gate that prompts for affirmative human approval before executing file operations'
    ],
    teamNote: 'Independently initiated and coded technical experiment focusing on local LLM orchestration and command execution safety.'
  },
  timeline: {
    startDate: '2024',
    lastUpdated: 'November 2024'
  },
  problemAndContext: {
    summary: 'Cloud-based commercial AI services require transmitting personal queries across third-party remote servers. Furthermore, automated agents risk making unintended or disruptive operating system modifications if executed without explicit human oversight.',
    keyFrictions: [
      'Privacy and data exposure risks when sending personal queries across external cloud endpoints',
      'Recurring API usage expenses on commercial platforms',
      'Safety risks if an automated agent executes file writes without an explicit human approval barrier'
    ]
  },
  proposedSolution: {
    summary: 'A local desktop Python utility that interfaces with quantized open-weight models via Ollama to handle simple task requests, governed by an affirmative human approval gate for file actions.',
    keyMechanisms: [
      '100% offline local model inference utilizing Ollama (experimented with Qwen and Llama models)',
      'Action-approval gate requiring explicit human confirmation before file modifications are executed',
      'Modular task dispatcher handling calculator operations, launching Notepad, and managing specific test files'
    ]
  },
  researchAndReasoning: {
    frameworksExplored: [
      'Human-in-the-Loop (HITL) Execution Patterns',
      'Local Model Quantization & Performance Limits on Consumer Laptops'
    ],
    observations: [
      'Open-weight models like Qwen and Llama run reliably for structured tool selection when given concise prompt boundaries.',
      'An explicit confirmation prompt is essential to prevent unintended file creation or modification.'
    ]
  },
  developmentApproach: {
    methodology: 'Hands-on Python experimentation with a safety-first architecture.',
    activeStages: [
      'Stage 1: Local Ollama inference bridge and Python CLI command loop (Implemented)',
      'Stage 2: Basic desktop actions (Calculator, Notepad, File checks/writes) (Implemented)',
      'Stage 3: Improved prompt-to-action parsing reliability (Current)',
      'Stage 4: Graphical user interface exploration (Planned)'
    ]
  },
  technologies: {
    actuallyUsed: [
      'Python 3',
      'Ollama (Local LLM Server)',
      'Local Open-Weight Models (Qwen, Llama)',
      'Python Subprocess & OS Modules'
    ],
    plannedOrEvaluated: [
      'Tkinter / Desktop GUI Toolkit',
      'Local Configuration Manager'
    ]
  },
  capabilities: {
    workingCapabilities: [
      'Local model inference execution via Ollama without cloud telemetry',
      'Interactive command loop processing prompt inputs locally',
      'Desktop utility actions: launching Calculator and interacting with Notepad',
      'Basic file actions (creating and inspecting files) with an explicit human confirmation prompt'
    ],
    currentWork: [
      'Refining prompt parsing to increase consistency of function detection across different local models',
      'Handling edge cases in local process spawning and exit codes'
    ],
    plannedCapabilities: [
      'Graphical user interface to complement the terminal command loop',
      'Configurable task templates for daily study routines'
    ]
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Prioritizing 100% Local Models over Cloud APIs',
      rationale: 'Preserves complete personal data privacy and operates without recurring API subscription costs.',
      tradeoff: 'Inference speed depends on local laptop hardware, but guarantees complete offline privacy.'
    },
    {
      decision: 'Mandatory Human Approval Gate before Potentially Risky File Operations',
      rationale: 'Prevents unintended destructive operations or hallucinated file writes.',
      tradeoff: 'Adds one keystroke of user interaction, but guarantees system safety.'
    }
  ],
  challengesAndLessons: [
    'Challenge: Ensuring smaller open-weight models reliably produce expected action parameters without syntax hallucinations.',
    'Lesson: Strict Python-side validation and clear prompt constraints are critical when relying on local models for tool execution.'
  ],
  evidenceAndLinks: [
    {
      label: 'Local Codebase Repository (Private WIP)',
      url: 'https://github.com/asliddin-choriyev/local-ai-assistant',
      type: 'github',
      note: 'Private work-in-progress repository',
      isPlaceholder: true
    }
  ]
};
