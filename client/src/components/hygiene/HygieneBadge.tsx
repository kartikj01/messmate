import { getHygieneBadgeColor } from '@/utils/helpers';
import { cn } from '@/utils/helpers';
import { Shield } from 'lucide-react';

interface HygieneBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export const HygieneBadge = ({ score, size = 'md' }: HygieneBadgeProps) => {
  const { bg, text, label } = getHygieneBadgeColor(score);
  const displayScore = Math.round(score * 10) / 10;

  return (
    <div className={cn('inline-flex items-center gap-2 px-3 py-2 rounded-xl font-semibold', bg, text,
      size === 'sm' && 'text-xs px-2 py-1',
      size === 'lg' && 'text-lg px-4 py-3'
    )}>
      <Shield className={cn('w-4 h-4', size === 'lg' && 'w-6 h-6')} />
      <span>{displayScore}/10</span>
      <span className="text-xs font-medium opacity-75">({label})</span>
    </div>
  );
};
