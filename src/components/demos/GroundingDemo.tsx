'use client';

// Pre-computed fixture data from RAGInspector demo seed
const QUERY = "What are the main causes of hallucination in RAG systems?";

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
  groundedTo: string | null; // chunk id or null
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

export function GroundingDemo() {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-1">Query</p>
        <p className="text-sm text-[var(--text-primary)] font-medium">{QUERY}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {CHUNKS.map((chunk) => (
          <div key={chunk.id} className="rounded border border-[var(--border)] bg-[var(--surface-raised)] p-3">
            <p className="text-xs font-mono text-[var(--accent)] mb-1">Chunk {chunk.id.toUpperCase()}</p>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{chunk.text}</p>
            <p className="mt-2 text-xs text-[var(--text-tertiary)] italic">{chunk.source}</p>
          </div>
        ))}
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-3">Generated Answer — Sentence-Level Attribution</p>
        <div className="space-y-2">
          {ANSWER_SENTENCES.map((sentence, i) => (
            <div key={i} className={`rounded border p-3 ${STATUS_COLORS[sentence.status]}`}>
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm text-[var(--text-primary)] leading-relaxed flex-1">{sentence.text}</p>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className={`text-xs font-mono font-bold ${STATUS_COLORS[sentence.status].split(' ').pop()}`}>
                    {STATUS_LABELS[sentence.status]}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-tertiary)]">
                    {(sentence.score * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              {sentence.groundedTo && (
                <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                  → Supported by chunk <span className="font-mono font-bold">{sentence.groundedTo.toUpperCase()}</span>
                </p>
              )}
              {!sentence.groundedTo && (
                <p className="mt-1 text-xs text-[#F87171]">
                  → No supporting chunk found — this sentence is a hallucination
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 text-xs">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#34D399] inline-block" /> Grounded</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FBBF24] inline-block" /> Partial</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#F87171] inline-block" /> Ungrounded</span>
      </div>

      <p className="text-xs text-[var(--text-tertiary)] border-t border-[var(--border)] pt-4">
        Displays pre-analysed fixture data from the RAGInspector demo seed (<code className="font-mono">backend/app/services/demo_seed.py</code>). In production, this analysis runs asynchronously via Celery using a cross-encoder NLI model (<code className="font-mono">cross-encoder/nli-deberta-v3-small</code>).
      </p>
    </div>
  );
}
