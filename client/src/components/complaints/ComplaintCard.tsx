import { Complaint, User } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { STATUS_COLORS, STATUS_LABELS } from '@/constants';
import { getRelativeTime } from '@/utils/helpers';
import { ThumbsUp, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

interface ComplaintCardProps {
  complaint: Complaint;
  onUpvote?: (id: string) => void;
  userId?: string;
}

export const ComplaintCard = ({ complaint, onUpvote, userId }: ComplaintCardProps) => {
  const student = complaint.studentId as User;
  const statusStyle = STATUS_COLORS[complaint.status];
  const hasUpvoted = userId && complaint.upvotes?.includes(userId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card-hover p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
            <UserIcon className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <p className="font-semibold text-sm">{student?.name || 'Student'}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{getRelativeTime(complaint.createdAt)}</p>
          </div>
        </div>
        <Badge className={cn(statusStyle?.bg, statusStyle?.text)} dot>
          {STATUS_LABELS[complaint.status]}
        </Badge>
      </div>

      <Badge variant="default" size="sm" className="mb-2">{complaint.category}</Badge>

      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3">
        {complaint.description}
      </p>

      {complaint.photoUrl && (
        <img src={complaint.photoUrl} alt="Complaint" className="rounded-xl w-full h-48 object-cover mb-3" loading="lazy" />
      )}

      <button
        onClick={() => onUpvote?.(complaint._id)}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
          hasUpvoted
            ? 'bg-saffron-100 dark:bg-saffron-900/30 text-saffron-600'
            : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-saffron-50 dark:hover:bg-saffron-900/20'
        )}
      >
        <ThumbsUp className={cn('w-4 h-4', hasUpvoted && 'fill-current')} />
        {complaint.upvotes?.length || 0}
      </button>
    </motion.div>
  );
};
