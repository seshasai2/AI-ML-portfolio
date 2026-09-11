'use client';

import { ProvenanceBanner } from '@/components/ui/ProvenanceBanner';

// Pre-computed fixture data from RAGInspector demo seed
const QUERY = 'What are the main causes of hallucination in RAG systems?';

const CHUNKS = [
  {
    id: 'c1',
    text: 'Hallucination in retrieval-augmented generation (RAG) systems most commonly occurs when the language model generates claims that are not supported by the retrieved documents. The primary causes include: (1) retrieval failure — the relevant document was not retrieved; (2) context window truncation — the relevant passage was cut off; and (3) model over-confidence — the LLM fills gaps with parametric knowledge.',
    source: 'Survey on RAG Reliability, Section 3.1',
  },
  {
    id: 'c2',
    text: 'A significant source of hallucination is the semantic gap between the query and the retrieved chunks. Dense retrieval systems optimise for embedding similarity, which does not always correlate with factual relevance. Chunks retrieved with high cosine similarity may contain related but not directly supporting evidence, leading the model to synthesise a plausible-sounding but unsupported answer.',
    source: 'Dense Retrieval and Faithfulness, Section 2',
  },
  {
    id: 'c3',
    text: 'Evaluation of hallucination requires sentence-level attribution. An answer may be partially grounded — some sentences are directly supported by retrieved evidence while others are not. Aggregate faithfulness scores mask this sentence-level variance. NLI-based grounding methods using cross-encoders can assign entailment probabilities per sentence-chunk pair.',
    source: 'NLI Grounding Methods for RAG, Section 4',
  },
];

interface SentenceResult {
  text: string;
  groundedTo: string | null;
  score: number;
  status: 'grounded' | 'partial' | 'ungrounded';
}

const ANSWER_SENTENCES: SentenceResult[] = [
  {
    text: 'The main causes of hallucination in RAG systems are retrieval failure, context truncation, and model over-confidence filling gaps with parametric knowledge.',
    groundedTo: 'c1',
    score: 0.94,
    status: 'grounded',
  },
  {
    text: 'Dense retrieval optimised for embedding similarity can surface related but not directly supporting chunks, causing the model to synthesise plausible but unfounded claims.',
    groundedTo: 'c2',
    score: 0.89,
    status: 'grounded',
  },
  {
    text: 'Sentence-level NLI attribution using cross-encoders is required to accurately measure faithfulness, since aggregate scores mask per-sentence grounding variance.',
    groundedTo: 'c3',
    score: 0.82,
    status: 'grounded',
  },
  {
    text: 'Studies show that advanced chain-of-thought prompting reduces hallucination rates by up to 40% in production RAG deployments.',
    groundedTo: null,
    score: 0.08,
    status: 'ungrounded',
  },
];

const STATUS_COLORS = {
  grounded: 'bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]',
  partial: 'bg-[#FBBF24]/15 border-[#FBBF24]/40 text-[#FBBF24]',
  ungrounded: 'bg-[#F87171]/15 border-[#F87171]/40 text-[#F87171]',
};

const STATUS_LABELS = {
  grounded: 'Grounded',
  partial: 'Partial',
  ungrounded: 'UNGROUNDED',
};

const PIPELINE_STEPS = [
  'Input Query',
  'Retrieved Documents',
  'Generated Answer',
  'Grounding / Attribution',
  'Evaluation',
] as const;

const groundedCount = ANSWER_SENTENCES.filter((s) => s.status === 'grounded').length;
const ungroundedCount = ANSWER_SENTENCES.filter((s) => s.status === 'ungrounded').length;
const faithfulnessScore = Math.round(
  (ANSWER_SENTENCES.reduce((sum, s) => sum + s.score, 0) / ANSWER_SENTENCES.length) * 100,
);

function PipelineHeader({ activeStep }: { activeStep: number }) {
  return (
    <nav aria-label="RAG evaluation pipeline" className="overflow-x-auto">
      <ol className="flex min-w-max items-center gap-1 sm:gap-2">
        {PIPELINE_STEPS.map((step, i) => {
          const isActive = i === activeStep;
          const isPast = i < activeStep;
          return (
            <li key={step} className="flex items-center gap-1 sm:gap-2">
              <span
                className={`whitespace-nowrap rounded px-2 py-1 text-[10px] font-semibold uppercase tracking-wider sm:text-xs ${
                  isActive
                    ? 'bg-[var(--accent-muted)] text-[var(--accent)]'
                    : isPast
                      ? 'text-[var(--live)]'
                      : 'text-[var(--text-tertiary)]'
                }`}
                aria-current={isActive ? 'step' : undefined}
              >
                {step}
              </span>
              {i < PIPELINE_STEPS.length - 1 && (
                <span className="text-[var(--text-tertiary)]" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function GroundingDemo() {
  return (
    <div className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <ProvenanceBanner>
        Demonstration — precomputed fixture inspired by RAGInspector demo seed. No live LLM call.
      </ProvenanceBanner>

      <PipelineHeader activeStep={4} />

      {/* Step 1: Input Query */}
      <section aria-labelledby="grounding-step-query">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-muted)] text-[10px] font-bold text-[var(--accent)]">
            1
          </span>
          <h3 id="grounding-step-query" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Input Query
          </h3>
        </div>
        <p className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-sm font-medium text-[var(--text-primary)]">
          {QUERY}
        </p>
      </section>

      {/* Step 2: Retrieved Documents */}
      <section aria-labelledby="grounding-step-retrieval">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-muted)] text-[10px] font-bold text-[var(--accent)]">
            2
          </span>
          <h3 id="grounding-step-retrieval" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Retrieved Documents
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {CHUNKS.map((chunk) => (
            <div key={chunk.id} className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3">
              <p className="mb-1 font-mono text-xs text-[var(--accent)]">Chunk {chunk.id.toUpperCase()}</p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{chunk.text}</p>
              <p className="mt-2 text-xs italic text-[var(--text-tertiary)]">{chunk.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Step 3: Generated Answer */}
      <section aria-labelledby="grounding-step-answer">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-muted)] text-[10px] font-bold text-[var(--accent)]">
            3
          </span>
          <h3 id="grounding-step-answer" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Generated Answer
          </h3>
        </div>
        <p className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-sm leading-relaxed text-[var(--text-primary)]">
          {ANSWER_SENTENCES.map((s) => s.text).join(' ')}
        </p>
      </section>

      {/* Step 4: Grounding / Attribution */}
      <section aria-labelledby="grounding-step-attribution">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-muted)] text-[10px] font-bold text-[var(--accent)]">
            4
          </span>
          <h3 id="grounding-step-attribution" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Grounding / Attribution — Sentence Level
          </h3>
        </div>
        <div className="space-y-2" role="list" aria-label="Sentence-level grounding results">
          {ANSWER_SENTENCES.map((sentence, i) => (
            <div
              key={i}
              role="listitem"
              className={`rounded border p-3 ${STATUS_COLORS[sentence.status]}`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="flex-1 text-sm leading-relaxed text-[var(--text-primary)]">{sentence.text}</p>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className={`font-mono text-xs font-bold ${STATUS_COLORS[sentence.status].split(' ').pop()}`}>
                    {STATUS_LABELS[sentence.status]}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">
                    NLI: {(sentence.score * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              {sentence.groundedTo ? (
                <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                  → Supported by chunk <span className="font-mono font-bold">{sentence.groundedTo.toUpperCase()}</span>
                </p>
              ) : (
                <p className="mt-1 text-xs text-[#F87171]">
                  → No supporting chunk found — hallucinated claim (CoT statistic not in corpus)
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs">
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" /> Grounded
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-[#FBBF24]" aria-hidden="true" /> Partial
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-[#F87171]" aria-hidden="true" /> Ungrounded
          </span>
        </div>
      </section>

      {/* Step 5: Evaluation */}
      <section aria-labelledby="grounding-step-evaluation">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-muted)] text-[10px] font-bold text-[var(--accent)]">
            5
          </span>
          <h3 id="grounding-step-evaluation" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
            Evaluation
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-center">
            <p className="font-mono text-lg font-bold text-[var(--accent)]">{faithfulnessScore}%</p>
            <p className="text-xs text-[var(--text-tertiary)]">Mean NLI score</p>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-center">
            <p className="font-mono text-lg font-bold text-[#34D399]">{groundedCount}/{ANSWER_SENTENCES.length}</p>
            <p className="text-xs text-[var(--text-tertiary)]">Grounded sentences</p>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-center">
            <p className="font-mono text-lg font-bold text-[#F87171]">{ungroundedCount}</p>
            <p className="text-xs text-[var(--text-tertiary)]">Ungrounded sentences</p>
          </div>
          <div className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3 text-center">
            <p className="font-mono text-lg font-bold text-[var(--text-primary)]">{CHUNKS.length}</p>
            <p className="text-xs text-[var(--text-tertiary)]">Chunks retrieved</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-[var(--text-tertiary)]">
          In production, analysis runs asynchronously via Celery using{' '}
          <code className="font-mono">cross-encoder/nli-deberta-v3-small</code>. Source fixture:{' '}
          <code className="font-mono">backend/app/services/demo_seed.py</code>.
        </p>
      </section>
    </div>
  );
}
