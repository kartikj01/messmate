import { Review } from '@/types';
import { ReviewCard } from './ReviewCard';
import { ReviewCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Star } from 'lucide-react';

interface ReviewFeedProps {
  reviews: Review[];
  loading?: boolean;
}

export const ReviewFeed = ({ reviews, loading }: ReviewFeedProps) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => <ReviewCardSkeleton key={i} />)}
      </div>
    );
  }

  if (!reviews.length) {
    return (
      <EmptyState
        icon={<Star className="w-8 h-8 text-[var(--color-text-muted)]" />}
        title="No reviews yet"
        description="Be the first to share your thoughts about today's meal!"
      />
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </div>
  );
};
