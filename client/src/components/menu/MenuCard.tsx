import { MenuVote } from '@/types';
import { ThumbsUp, ThumbsDown, Trophy } from 'lucide-react';
import { MEAL_ICONS, MEAL_LABELS } from '@/constants';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/helpers';
import { motion } from 'framer-motion';

interface MenuCardProps {
  item: MenuVote;
  onVote?: (id: string, type: 'upvote' | 'downvote') => void;
  userId?: string;
  isTopChoice?: boolean;
}

export const MenuCard = ({ item, onVote, userId, isTopChoice }: MenuCardProps) => {
  const hasUpvoted = userId && item.upvotes?.includes(userId);
  const hasDownvoted = userId && item.downvotes?.includes(userId);
  const score = (item.upvotes?.length || 0) - (item.downvotes?.length || 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'glass-card-hover p-4',
        isTopChoice && 'ring-2 ring-saffron-500/50'
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{MEAL_ICONS[item.mealType]}</span>
          <Badge variant="default" size="sm">{MEAL_LABELS[item.mealType]}</Badge>
        </div>
        {isTopChoice && (
          <Badge variant="warning" size="sm">
            <Trophy className="w-3 h-3" /> Students' Choice
          </Badge>
        )}
      </div>

      <h4 className="font-semibold text-base mb-3">{item.dishName}</h4>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onVote?.(item._id, 'upvote')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
            hasUpvoted
              ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600'
              : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-emerald-50'
          )}
        >
          <ThumbsUp className={cn('w-4 h-4', hasUpvoted && 'fill-current')} />
          {item.upvotes?.length || 0}
        </button>
        <button
          onClick={() => onVote?.(item._id, 'downvote')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
            hasDownvoted
              ? 'bg-red-100 dark:bg-red-900/30 text-red-600'
              : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-red-50'
          )}
        >
          <ThumbsDown className={cn('w-4 h-4', hasDownvoted && 'fill-current')} />
          {item.downvotes?.length || 0}
        </button>
        <span className={cn(
          'ml-auto text-sm font-bold',
          score > 0 ? 'text-emerald-500' : score < 0 ? 'text-red-500' : 'text-[var(--color-text-muted)]'
        )}>
          {score > 0 ? '+' : ''}{score}
        </span>
      </div>
    </motion.div>
  );
};
