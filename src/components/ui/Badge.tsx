import { DemoType } from '@/data/types';
import { cn } from '@/lib/utils';

const demoLabels: Record<DemoType, string> = {
  live: 'Live',
  interactive: 'Interactive',
  architecture: 'Architecture',
  screenshots: 'Screenshots',
  source: 'Source',
};

const demoStyles: Record<DemoType, string> = {
  live: 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/30',
  interactive: 'bg-[#60A5FA]/15 text-[#60A5FA] border-[#60A5FA]/30',
  architecture: 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
  screenshots: 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
  source: 'bg-[#8B92A0]/15 text-[#8B92A0] border-[#8B92A0]/30',
};

export function Badge({ type, className }: { type: DemoType; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium font-mono', demoStyles[type], className)}>
      {demoLabels[type]}
    </span>
  );
}

export { demoLabels, demoStyles };
