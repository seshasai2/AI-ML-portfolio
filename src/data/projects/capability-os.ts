import { Project } from '../types';

export const capabilityOs: Project = {
  slug: 'capability-os',
  title: 'Capability OS',
  repoName: 'workout-app',
  repoUrl: 'https://github.com/seshasai2/workout-app',
  tagline: 'A live cross-platform capability development system — 22 dimensions, adaptive missions, optional LLM coaching.',
  category: 'systems',
  tier: 1,
  featured: true,
  status: 'live',
  visibility: 'private',
  trajectoryTheme: 'AI systems architecture',
  accent: '#A78BFA',

  description: 'Capability OS is a fully live cross-platform personal development system built with Expo. It tracks 22 capability dimensions across Physical, Combat, Cognitive, and Mental groups, generates adaptive daily missions based on weakness sorting and readiness scoring, and optionally integrates LLM coaching via Gemini. All 47 API endpoints and 25 frontend screens are in production.',
  problem: 'Generic fitness apps track narrow physical metrics. No cross-platform tool measures the full spectrum of human capability — physical, cognitive, and mental — and adapts daily training to systematically close gaps.',
  solution: 'A 22-dimension capability radar drives a rule-based adaptive mission engine that rotates workouts by day, sorts by weakness, scores readiness, and filters by equipment. Missions cache offline in AsyncStorage and sync on reconnect. LLM coaching via Gemini gemini-3-flash-preview degrades gracefully to text fallback.',
  keyCapability: '22-dimension capability radar across Physical, Combat, Cognitive, and Mental groups — with rule-based adaptive mission selection that is deterministic, explainable, and works offline.',

  capabilities: [
    { title: '22-Dimension Capability Radar', description: 'Tracks Physical, Combat, Cognitive, and Mental capability groups across 22 tracked dimensions. Progress visualised as a radar chart.' },
    { title: 'Adaptive Mission Engine', description: 'Rule-based engine (engine.py): day rotation, weakness sorting, readiness scoring, equipment filtering. Deterministic and offline-capable.' },
    { title: 'Offline-First Design', description: 'Missions cached in AsyncStorage, feedback queued and synced on reconnect. Works without connectivity.' },
    { title: 'LLM Mind Modules', description: '5 coaching modes: Socratic questioning, Inversion thinking, Communication coaching, Coach Explain, and TTS. Requires EMERGENT_LLM_KEY; degrades gracefully.' },
    { title: 'Cross-Platform', description: 'One Expo codebase for web, iOS, and Android. 25 screens and 47 API endpoints with full feature parity across all three platforms.' },
  ],

  stack: {
    'Frontend': ['TypeScript', 'Expo', 'React Native', 'AsyncStorage', 'Zustand'],
    'Backend': ['Python', 'FastAPI', 'Motor (async MongoDB)', 'Pydantic v2'],
    'Data': ['MongoDB', '11 collections'],
    'AI / Coaching': ['Gemini gemini-3-flash-preview', 'EMERGENT_LLM_KEY (optional)'],
    'Infrastructure': ['Render', 'Vercel', 'Docker'],
  },

  architectureNodes: [
    { id: 'expo', label: 'Expo', sublabel: 'web · iOS · Android', type: 'client' },
    { id: 'asyncstorage', label: 'AsyncStorage', sublabel: 'Offline cache', type: 'cache' },
    { id: 'api', label: 'FastAPI', sublabel: '47 endpoints', type: 'api' },
    { id: 'mongo', label: 'MongoDB', sublabel: 'Motor · 11 collections', type: 'db' },
    { id: 'gemini', label: 'Gemini', sublabel: 'gemini-3-flash-preview', type: 'external' },
  ],

  architectureEdges: [
    { from: 'expo', to: 'api' },
    { from: 'expo', to: 'asyncstorage', dashed: true, label: 'offline' },
    { from: 'api', to: 'mongo' },
    { from: 'api', to: 'gemini', dashed: true, label: 'optional' },
  ],

  decisions: [
    {
      decision: 'MongoDB (Motor) over relational DB',
      rationale: 'Content (exercises, modes, missions) is document-shaped and varies per capability category. A relational schema would require complex joins for every mission query.',
      tradeoff: 'No foreign-key enforcement; referential integrity is application-level.',
    },
    {
      decision: 'Expo over separate native apps',
      rationale: '25 screens and 47 endpoints with full feature parity on three platforms from one codebase. Development velocity with a solo author makes this the only viable choice.',
      tradeoff: 'Some platform-specific optimisations are not available; Expo web performance lags native on heavy animations.',
    },
    {
      decision: 'Rule-based adaptation engine, not ML',
      rationale: 'Deterministic and explainable. The daily mission path must not depend on model availability. Avoids training data requirements and inference cost.',
      tradeoff: 'Cannot discover non-obvious capability interactions that a trained model might find.',
    },
  ],

  evidence: [
    { claim: 'Test results', value: '51/51 passing (2026-08-19)', provenance: 'recorded-in-repo', file: 'test_reports/iteration_3.json' },
    { claim: 'API endpoints', value: '47', provenance: 'verified-in-audit' },
    { claim: 'Frontend screens', value: '25', provenance: 'verified-in-audit' },
    { claim: 'Capability dimensions', value: '22', provenance: 'verified-in-audit' },
  ],

  limitations: [
    'Adaptation engine is rule-based heuristics (engine.py), not machine-learned.',
    'LLM coaching requires EMERGENT_LLM_KEY — degrades gracefully to text fallback without it.',
    'Render free tier may cold-start on first request (~15–60s).',
  ],

  demoType: 'live',
  demoSlug: 'capability-os',
  demoProvenance: 'Fully live. Backend on Render; frontend on Vercel. Requires account creation and 8-step onboarding.',

  links: {
    live: 'https://capability-os-steel.vercel.app',
    liveNote: 'Live — requires account creation and 8-step onboarding. Backend on Render may cold-start on first request (~15–60s).',
  },

  technologies: ['TypeScript', 'Expo', 'React Native', 'FastAPI', 'MongoDB', 'Motor'],
  related: [],
};
