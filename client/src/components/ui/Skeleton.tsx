import { cn } from '@/utils/helpers';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export const Skeleton = ({ className, variant = 'rectangular' }: SkeletonProps) => (
  <div
    className={cn(
      'animate-pulse bg-slate-200 dark:bg-navy-700',
      variant === 'circular' && 'rounded-full',
      variant === 'text' && 'rounded h-4',
      variant === 'rectangular' && 'rounded-xl',
      className
    )}
  />
);

export const ReviewCardSkeleton = () => (
  <div className="glass-card p-5 space-y-3">
    <div className="flex items-center gap-3">
      <Skeleton variant="circular" className="w-10 h-10" />
      <div className="space-y-2 flex-1">
        <Skeleton variant="text" className="w-32" />
        <Skeleton variant="text" className="w-20" />
      </div>
    </div>
    <Skeleton variant="text" className="w-full" />
    <Skeleton variant="text" className="w-3/4" />
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Skeleton key={i} variant="circular" className="w-5 h-5" />
      ))}
    </div>
  </div>
);

export const StatCardSkeleton = () => (
  <div className="glass-card p-5 space-y-3">
    <Skeleton variant="text" className="w-24 h-3" />
    <Skeleton variant="text" className="w-16 h-8" />
    <Skeleton variant="text" className="w-32 h-3" />
  </div>
);
