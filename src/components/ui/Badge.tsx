import { DemoType, ProjectStatus } from '@/data/types';
import { cn } from '@/lib/utils';

const demoLabels: Record<DemoType, string> = {
  live: 'Live',
  interactive: 'Interactive',
  precomputed: 'Precomputed',
  deterministic: 'Deterministic',
  architecture: 'Architecture',
  simulation: 'Simulation',
  'coming-soon': 'Research in Progress',
  screenshots: 'Screenshots',
  source: 'Source',
};

const demoStyles: Record<DemoType, string> = {
  live: 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/30',
  interactive: 'bg-[#60A5FA]/15 text-[#60A5FA] border-[#60A5FA]/30',
  precomputed: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/30',
  deterministic: 'bg-[#A78BFA]/15 text-[#A78BFA] border-[#A78BFA]/30',
  architecture: 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
  simulation: 'bg-[#FBBF24]/15 text-[#FBBF24] border-[#FBBF24]/30',
  'coming-soon': 'bg-[#FB923C]/15 text-[#FB923C] border-[#FB923C]/30',
  screenshots: 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
  source: 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
};

const statusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  complete: 'Complete',
  research: 'Research in Progress',
  'in-progress': 'In Progress',
  prototype: 'Prototype',
  archived: 'Archived',
};

export function Badge({ type, className }: { type: DemoType; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium font-mono',
        demoStyles[type],
        className
      )}
    >
      {demoLabels[type]}
    </span>
  );
}

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const isResearch = status === 'research' || status === 'in-progress';
  return (
    <span
      className={cn(
        'inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium font-mono',
        isResearch
          ? 'bg-[#FB923C]/15 text-[#FB923C] border-[#FB923C]/30'
          : status === 'live'
            ? 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/30'
            : 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
        className
      )}
    >
      {statusLabels[status]}
    </span>
  );
}

export { demoLabels, demoStyles, statusLabels };
