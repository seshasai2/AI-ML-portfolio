import { DemoType } from '@/data/types';
import { Badge } from './Badge';

export function DemoBadge({ type }: { type: DemoType }) {
  return <Badge type={type} className="text-xs" />;
}
