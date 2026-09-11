import { Project } from '../types';

export const tinyLmLab: Project = {
  slug: 'tinylm-lab',
  title: 'TinyLM Lab',
  repoName: 'TinyLM_lab',
  repoUrl: 'https://github.com/seshasai2/TinyLM_lab',
  tagline: 'Controlled equal-token scaling experiments for small decoder-only LMs under CPU-scale compute.',
  category: 'research',
  tier: 1,
  featured: true,
  status: 'research',
  visibility: 'public',
  trajectoryTheme: 'deep ML / model understanding',
  accent: '#22D3EE',

  description:
    'TinyLM Lab runs controlled equal-token experiments on small tied-embedding Transformer decoders to measure how model capacity affects validation loss under a fixed training-token budget — not chatbot demos or SOTA claims.',
  problem: 'Under a fixed training-token budget, how does model capacity affect validation loss?',
  motivation:
    'Understand small LM training under constraints — not chatbot demos or SOTA claims.',
  solution:
    'Tied-embedding Transformer (vocab 8000, context 64). Models S/M/L/XL trained on corpus tinylm_english_sample_v2 (Gutenberg) with equal-token budgets of 499,712 tokens (primary suite) and 999,936 tokens (part C).',
  approach:
    'WordLevel 8k tokenizer (train-only), sealed TRAIN / VALIDATION / HOLDOUT split, reproducible experiment records under experiments/reports/.',
  keyCapability:
    'Reproducible equal-token experiments with sealed holdout and machine-readable experiment records.',

  capabilities: [
    {
      title: 'Equal-Token Scaling Suite',
      description:
        'S/M/XL models trained on identical 499,712-token budgets (976×512) across seeds {1, 2, 3, 42} for apples-to-apples capacity comparison.',
    },
    {
      title: 'Sealed Holdout Protocol',
      description:
        'TRAIN / VALIDATION / HOLDOUT split with holdout sealed — evaluation uses validation loss only in reported aggregates.',
    },
    {
      title: 'Machine-Readable Records',
      description:
        'Committed JSON aggregates in experiments/reports/phase11/ plus reproduce scripts for config-only and full re-training.',
    },
    {
      title: 'Tied-Embedding Transformer',
      description:
        'Decoder-only architecture: vocab 8000, context 64. Model sizes from S (1.4M params) through XL (6.8M params).',
    },
  ],

  stack: {
    'Training': ['Python', 'PyTorch', 'Tied-embedding Transformer'],
    'Data': ['Project Gutenberg corpus', 'WordLevel tokenizer (8k)', 'Sealed holdout split'],
    'Experiments': ['CLI runners', 'reproduce scripts', 'pytest'],
    'Reports': ['JSON aggregates', 'phase10 / phase11 / baseline'],
  },

  architectureNodes: [
    { id: 'data', label: 'Corpus Acquisition', sublabel: 'Gutenberg v2', type: 'db' },
    { id: 'tokenizer', label: 'Tokenizer', sublabel: 'WordLevel 8k', type: 'worker' },
    { id: 'training', label: 'Training Runner', sublabel: 'Equal-token CLI', type: 'worker' },
    { id: 'eval', label: 'Evaluation', sublabel: 'Val loss · PPL', type: 'eval' },
    { id: 'reports', label: 'Reports', sublabel: 'phase11 aggregates', type: 'db' },
  ],

  architectureEdges: [
    { from: 'data', to: 'tokenizer' },
    { from: 'tokenizer', to: 'training' },
    { from: 'training', to: 'eval' },
    { from: 'eval', to: 'reports' },
  ],

  decisions: [
    {
      decision: 'Equal-token budget, not equal-compute',
      rationale:
        'Fixes training tokens to isolate capacity effects. Equal-compute / scaling-law fits were explicitly not run (per README).',
      tradeoff: 'Results describe token-budget scaling only; FLOPs are estimated, not matched across models.',
    },
    {
      decision: 'CPU-scale development machine',
      rationale:
        'Experiments target understanding small LMs under resource constraints relevant to local research, not datacenter-scale training.',
      tradeoff: 'Throughput limits experiment breadth; larger models or longer runs require patience.',
    },
    {
      decision: 'Literary Gutenberg domain with WordLevel UNK',
      rationale:
        'Explicit, downloadable corpus with reproducible preprocessing scripts.',
      tradeoff: 'Domain and UNK rate (~5% val UNK) limit generalisation claims.',
    },
  ],

  evidence: [
    {
      claim: 'Model S — params',
      value: '1,428,992',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model S — mean val loss (n=4 seeds)',
      value: '5.0117',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model S — mean val PPL (n=4 seeds)',
      value: '150.16',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model M — params',
      value: '1,825,536',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model M — mean val loss (n=4 seeds)',
      value: '5.0256',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model M — mean val PPL (n=4 seeds)',
      value: '152.26',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model XL — params',
      value: '6,803,456',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model XL — mean val loss (n=4 seeds)',
      value: '4.9716',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Model XL — mean val PPL (n=4 seeds)',
      value: '144.28',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'XL vs S across seeds',
      value: 'XL better than S on 4/4 seeds (descriptive; not a significance test)',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'M vs S across seeds',
      value: 'M worse than S on 4/4 seeds (descriptive; not a significance test)',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
    {
      claim: 'Part C 999,936 tokens — seed 42 val loss S / M / XL',
      value: '4.858 / 4.875 / 4.806',
      provenance: 'recorded-in-repo',
      file: 'experiments/reports/phase11/aggregate_500k.json',
      label: 'Experiment',
    },
  ],

  limitations: [
    'Literary Gutenberg domain; WordLevel UNK; short context (64 tokens).',
    'Sealed holdout — reported metrics are validation loss only.',
    'No equal-compute or scaling-law fits run.',
    'FLOPs estimated only; CPU development machine.',
  ],

  reproduction: [
    'pip install -r requirements/dev.txt && pip install -e . && pytest -q',
    'python data/scripts/acquire_corpus_v2.py --download && python data/scripts/build_corpus_v2.py',
    'python -m experiments.runners.cli --mode smoke --suite smoke',
    'python -m experiments.runners.cli --suite equal_token --mode research --model S --seed 42 --phase 10',
    'python -m reproduce.scripts.reproduce EXP-00002 --config-only',
    'python -m reproduce.scripts.reproduce EXP-00007',
  ],

  demoType: 'precomputed',
  demoSlug: 'tinylm-lab',
  demoProvenance:
    'Charts use committed experiment aggregates from TinyLM_lab experiments/reports/phase11/. Not live training.',

  links: {
    github: 'https://github.com/seshasai2/TinyLM_lab',
  },

  technologies: ['Python', 'PyTorch', 'Transformer', 'WordLevel tokenizer'],
  related: ['researchbench'],
};
