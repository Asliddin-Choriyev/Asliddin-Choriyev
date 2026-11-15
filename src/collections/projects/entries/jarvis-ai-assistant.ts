import { ProjectEntry } from '../types';

export const jarvisAiAssistant: ProjectEntry = {
  id: 'proj-jarvis-ai-assistant',
  slug: 'jarvis-personal-ai-assistant',
  title: 'Jarvis — Personal AI Assistant',
  tagline: 'Locally operated AI assistant integrating open-weight LLMs with practical desktop operations.',
  summary:
    'A personal AI assistant designed to operate locally on my Windows computer. Explores the integration of locally hosted language models with practical tools and computer operations, prioritizing utility over passive text generation.',
  primaryCategory: 'Artificial Intelligence',
  tags: ['Python', 'Ollama', 'Qwen3:4B', 'Llama 3.2:3B', 'Local AI', 'Windows Automation'],
  status: 'In Development',
  statusNuance: 'Working local prototype with system integrations',
  visibility: 'published',
  ownership: {
    nature: 'Individual',
    role: 'Developer & Experimenter',
    personalContribution: [
      'Configuring and running local open-weight language models (Qwen3:4B and Llama 3.2:3B) via Ollama on local hardware',
      'Developing a Python execution loop that parses language model intents into safe local system commands',
      'Implementing utility tool integrations: calculator, Notepad interaction, terminal launch, and opening files/applications',
      'Building basic computer operations with explicit human approval checkpoints before executing system commands',
    ],
  },
  problemAndContext: {
    summary:
      'Cloud AI tools rely on third-party remote endpoints, recurring subscriptions, and transmission of private desktop context. Many AI tools remain purely conversational chatbots without direct integration into actual computer workflows.',
    keyFrictions: [
      'Privacy and data exposure when sending desktop context to external cloud endpoints',
      'Recurring API usage expenses on commercial platforms',
      'Chatbots that only produce text instead of executing practical desktop tasks',
    ],
  },
  proposedSolution: {
    summary:
      'A local Python-based assistant connected to Ollama that combines language understanding with deterministic desktop tool calls.',
    coreHypothesis:
      'A compact, quantized local model (3B–4B) has sufficient reasoning ability to classify user commands and invoke desktop tools safely without cloud latency.',
    keyMechanisms: [
      'Local Ollama inference runtime running Qwen3:4B and Llama 3.2:3B models',
      'Deterministic Python dispatcher mapping intents to system actions',
      'Human-in-the-loop confirmation before critical filesystem or command executions',
    ],
  },
  technologies: {
    actuallyUsed: ['Python 3', 'Ollama', 'Qwen3:4B', 'Llama 3.2:3B', 'Windows OS APIs', 'PowerShell / Terminal'],
    plannedOrEvaluated: ['Local vector store (ChromaDB / FAISS)', 'Speech recognition & TTS', 'Smartphone connectivity'],
  },
  capabilities: {
    workingCapabilities: [
      'Calculator execution for arithmetic operations and number parsing',
      'Opening specified local files and desktop applications on command',
      'Opening Notepad and staging text input',
      'Launching Windows terminal sessions',
      'Basic local computer navigation and utility commands',
    ],
    currentWork: [
      'Refining natural language command intent classification',
      'Enhancing context retention across multiple command turns',
    ],
    plannedCapabilities: [
      'Expanded tool and application integrations',
      'Improved memory and conversation state system',
      'More advanced workflow automation',
      'Smartphone integration for remote commands',
      'Improved conversational capabilities',
    ],
  },
  decisionsAndTradeoffs: [
    {
      decision: 'Prioritizing local quantized models (Qwen3:4B, Llama 3.2:3B) over cloud APIs',
      rationale: 'Preserves 100% data privacy and runs without API fees or internet connectivity.',
      tradeoff: 'Inference speed and context size depend on local consumer hardware capabilities.',
    },
    {
      decision: 'Building functional tool execution rather than pure chat generation',
      rationale: 'Creates an assistant that actually performs practical desktop tasks.',
      tradeoff: 'Requires strict confirmation safety layers to prevent unintended desktop operations.',
    },
  ],
  challengesAndLessons: [
    'Model hallucinations can generate malformed command arguments; structured prompt templates and validation gates are essential.',
    'Small 3B–4B parameter models perform reliably when tasks are scoped to discrete, well-defined tool schemas.',
  ],
};
