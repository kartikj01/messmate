import { Review, User } from '@/types';
import { StarRating } from '@/components/ui/StarRating';
import { Badge } from '@/components/ui/Badge';
import { getRelativeTime } from '@/utils/helpers';
import { MEAL_ICONS, MEAL_LABELS } from '@/constants';
import { motion } from 'framer-motion';
import { User as UserIcon } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
  const student = review.studentId as User;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card-hover p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-saffron flex items-center justify-center flex-shrink-0">
            <UserIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm">{student?.name || 'Student'}</p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {student?.hostelBlock && `${student.hostelBlock} · `}
              {getRelativeTime(review.createdAt)}
            </p>
          </div>
        </div>
        <Badge variant="default">
          {MEAL_ICONS[review.mealType]} {MEAL_LABELS[review.mealType]}
        </Badge>
      </div>

      <StarRating value={review.rating} readonly size="sm" />

      {review.comment && (
        <p className="mt-2.5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
          {review.comment}
        </p>
      )}

      {review.photoUrl && (
        <img
          src={review.photoUrl}
          alt="Food"
          className="mt-3 rounded-xl w-full h-48 object-cover"
          loading="lazy"
        />
      )}
    </motion.div>
  );
};
