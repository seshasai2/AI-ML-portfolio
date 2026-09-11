/**
 * Personal / academic profile — source of truth: resume PDF
 * (public/resume.pdf — Dara Seshasai).
 * Do not invent employment, metrics, or awards here.
 */

export const profile = {
  name: 'Dara Seshasai',
  shortName: 'Seshasai',
  headline: 'AI / ML Engineer & Systems Builder',
  location: 'Hyderabad, Telangana, India',
  phone: '+91 77801 49284',
  email: 'dsai57414@gmail.com',
  links: {
    github: 'https://github.com/seshasai2',
    linkedin: 'https://linkedin.com/in/seshasai-dara',
    kaggle: 'https://kaggle.com/seshasai2409',
    resumePdf: '/resume.pdf',
  },
  // Keep aligned with src/data/resume.ts resumeSummary (expanded slightly for About page).
  summary: [
    'AI / ML engineer building machine learning systems, deep learning experiments, and LLM infrastructure in Python and PyTorch.',
    'Work spans RAG evaluation, AI agent governance, inference benchmarking, and reproducible small-model training — with FastAPI backends and measurable evaluation artifacts.',
  ],
  education: {
    institution: 'CMR College of Engineering & Technology',
    location: 'Hyderabad, Telangana',
    degree: 'Bachelor of Technology (B.Tech.) — Artificial Intelligence & Machine Learning',
    // Graduation dates not stated on the resume PDF — leave unset rather than invent.
    dates: null as string | null,
  },
  skills: {
    'Programming Languages': ['Python', 'SQL'],
    'Machine Learning & AI': [
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'RAGAS',
      'Sentence Transformers',
      'Vector Search',
      'Embeddings',
      'Hugging Face',
      'Prompt Engineering',
      'PyTorch',
      'Scikit-learn',
      'XGBoost',
    ],
    'Backend Development': [
      'FastAPI',
      'SQLAlchemy (Async)',
      'REST APIs',
      'AsyncIO',
      'Celery',
      'Pydantic',
      'JWT Authentication',
    ],
    'Databases & Storage': ['PostgreSQL', 'Redis', 'MinIO'],
    'Infrastructure & DevOps': [
      'Docker',
      'Docker Compose',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Linux',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
    ],
    'Testing & Observability': [
      'Pytest',
      'Integration Testing',
      'API Testing',
      'Monitoring',
      'Distributed Logging',
    ],
  },
  certifications: [
    {
      name: 'AWS Academy Graduate — Machine Learning Foundations',
      issuer: 'AWS Academy',
    },
  ],
  // Resume lists Kaggle profile URL only — no competition rankings stated.
  kaggle: {
    profileUrl: 'https://kaggle.com/seshasai2409',
    username: 'seshasai2409',
    note: 'Kaggle profile linked on resume. No competition rankings or medal counts are stated on the resume; this site does not invent them.',
  },
} as const;

export type Profile = typeof profile;
