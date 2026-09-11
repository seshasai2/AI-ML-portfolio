import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const stroke = 'var(--accent)';
const muted = 'var(--border-strong)';

function Frame({
  children,
  className,
  title,
}: {
  children: ReactNode;
  className?: string;
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 160 100"
      className={cn('w-full h-auto', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      {children}
    </svg>
  );
}

/** Sentence ↔ chunk attribution / grounding */
function GroundingMotif({ className }: { className?: string }) {
  return (
    <Frame title="Grounding attribution motif" className={className}>
      <rect x="8" y="18" width="52" height="14" rx="1" stroke={muted} strokeWidth="1" />
      <rect x="8" y="40" width="52" height="14" rx="1" stroke={muted} strokeWidth="1" />
      <rect x="8" y="62" width="40" height="14" rx="1" stroke={muted} strokeWidth="1" />
      <rect x="100" y="28" width="52" height="44" rx="1" stroke={stroke} strokeWidth="1.25" />
      <path d="M60 25 L100 40" stroke={stroke} strokeWidth="1" />
      <path d="M60 47 L100 50" stroke={stroke} strokeWidth="1" />
      <path d="M48 69 L100 62" stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="60" cy="25" r="2" fill={stroke} />
      <circle cx="60" cy="47" r="2" fill={stroke} />
      <circle cx="48" cy="69" r="2" fill={muted} />
    </Frame>
  );
}

/** Three-gate policy pipeline */
function GateMotif({ className }: { className?: string }) {
  return (
    <Frame title="Policy gate motif" className={className}>
      <path d="M12 50 H40" stroke={muted} strokeWidth="1" />
      {[40, 78, 116].map((x, i) => (
        <g key={x}>
          <rect x={x} y="28" width="28" height="44" rx="1" stroke={i === 2 ? stroke : muted} strokeWidth="1.25" />
          <path d={`M${x + 6} 42 H${x + 22}`} stroke={stroke} strokeWidth="1" />
          <path d={`M${x + 6} 50 H${x + 18}`} stroke={muted} strokeWidth="1" />
          <path d={`M${x + 6} 58 H${x + 20}`} stroke={muted} strokeWidth="1" />
          {i < 2 && <path d={`M${x + 28} 50 H${x + 38}`} stroke={muted} strokeWidth="1" />}
        </g>
      ))}
      <path d="M144 50 H152" stroke={stroke} strokeWidth="1" markerEnd="url(#arrow)" />
    </Frame>
  );
}

/** Cost × quality Pareto axes */
function ParetoMotif({ className }: { className?: string }) {
  return (
    <Frame title="Pareto frontier motif" className={className}>
      <path d="M28 82 L28 18" stroke={muted} strokeWidth="1" />
      <path d="M28 82 L140 82" stroke={muted} strokeWidth="1" />
      <path
        d="M40 70 Q55 55 70 48 T100 32 T128 22"
        stroke={stroke}
        strokeWidth="1.25"
        fill="none"
      />
      <circle cx="48" cy="66" r="2.5" fill={stroke} />
      <circle cx="72" cy="46" r="2.5" fill={stroke} />
      <circle cx="98" cy="34" r="2.5" fill={stroke} />
      <circle cx="124" cy="24" r="2.5" fill={stroke} />
      <circle cx="60" cy="58" r="2" fill={muted} />
      <circle cx="88" cy="56" r="2" fill={muted} />
      <circle cx="110" cy="48" r="2" fill={muted} />
    </Frame>
  );
}

/** Capability radar */
function RadarMotif({ className }: { className?: string }) {
  return (
    <Frame title="Capability radar motif" className={className}>
      <polygon
        points="80,18 118,38 118,72 80,92 42,72 42,38"
        stroke={muted}
        strokeWidth="1"
        fill="none"
      />
      <polygon
        points="80,34 102,46 98,68 80,78 56,66 58,44"
        stroke={stroke}
        strokeWidth="1.25"
        fill="none"
      />
      <line x1="80" y1="18" x2="80" y2="92" stroke={muted} strokeWidth="0.75" />
      <line x1="42" y1="38" x2="118" y2="72" stroke={muted} strokeWidth="0.75" />
      <line x1="42" y1="72" x2="118" y2="38" stroke={muted} strokeWidth="0.75" />
      <circle cx="80" cy="55" r="1.5" fill={stroke} />
    </Frame>
  );
}

/** Research / BI pipeline stages */
function PipelineMotif({ className }: { className?: string }) {
  return (
    <Frame title="Pipeline motif" className={className}>
      {[16, 52, 88, 124].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="36"
            width="24"
            height="28"
            rx="1"
            stroke={i === 3 ? stroke : muted}
            strokeWidth="1.25"
          />
          {i < 3 && (
            <path d={`M${x + 24} 50 H${x + 36}`} stroke={muted} strokeWidth="1" />
          )}
        </g>
      ))}
      <path d="M28 28 V36" stroke={stroke} strokeWidth="1" />
      <path d="M136 64 V76" stroke={stroke} strokeWidth="1" />
    </Frame>
  );
}

/** Experiment pipeline — dashed / in progress */
function ExperimentMotif({ className }: { className?: string }) {
  return (
    <Frame title="Experiment pipeline motif" className={className}>
      {[20, 56, 92, 128].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy="50"
            r="10"
            stroke={i < 2 ? stroke : muted}
            strokeWidth="1.25"
            strokeDasharray={i >= 2 ? '3 3' : undefined}
          />
          {i < 3 && (
            <path
              d={`M${x + 10} 50 H${x + 26}`}
              stroke={muted}
              strokeWidth="1"
              strokeDasharray={i >= 1 ? '3 3' : undefined}
            />
          )}
        </g>
      ))}
    </Frame>
  );
}

/** Equal-token scaling curve */
function ScalingMotif({ className }: { className?: string }) {
  return (
    <Frame title="Scaling curve motif" className={className}>
      <path d="M28 82 L28 18" stroke={muted} strokeWidth="1" />
      <path d="M28 82 L140 82" stroke={muted} strokeWidth="1" />
      <path
        d="M40 36 Q70 42 90 52 T130 70"
        stroke={stroke}
        strokeWidth="1.25"
        fill="none"
      />
      <circle cx="48" cy="38" r="2.5" fill={stroke} />
      <circle cx="78" cy="46" r="2.5" fill={stroke} />
      <circle cx="118" cy="64" r="2.5" fill={stroke} />
      <text x="44" y="30" fill={stroke} fontSize="8" fontFamily="monospace">
        S
      </text>
      <text x="74" y="40" fill={stroke} fontSize="8" fontFamily="monospace">
        M
      </text>
      <text x="114" y="58" fill={stroke} fontSize="8" fontFamily="monospace">
        XL
      </text>
    </Frame>
  );
}

const motifs: Record<string, (props: { className?: string }) => ReactNode> = {
  raginspector: GroundingMotif,
  agentaudit: GateMotif,
  inferenceforge: ParetoMotif,
  'capability-os': RadarMotif,
  atlasinsights: PipelineMotif,
  researchbench: ExperimentMotif,
  'tinylm-lab': ScalingMotif,
};

export function ProjectMotif({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Motif = motifs[slug];
  if (!Motif) return null;
  return <Motif className={className} />;
}
