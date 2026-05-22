import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus } from 'lucide-react';
import { ReviewFeed } from '@/components/reviews/ReviewFeed';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StarRating } from '@/components/ui/StarRating';
import { reviewApi } from '@/services/api/review.api';
import { useAuth } from '@/hooks/useAuth';
import { useSocket } from '@/hooks/useSocket';
import { Review, ReviewStats } from '@/types';
import { MEAL_TYPES, MEAL_LABELS, MEAL_ICONS } from '@/constants';
import { cn } from '@/utils/helpers';

const Reviews = () => {
  const { isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [reviewsRes, statsRes] = await Promise.all([
        reviewApi.getAll({ mealType: filter || undefined, limit: 20 }),
        reviewApi.getStats(),
      ]);
      setReviews(reviewsRes.data.data || []);
      setStats(statsRes.data.data || null);
    } catch {} finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  useSocket('new_review', useCallback((review: Review) => {
    setReviews((prev) => [review, ...prev]);
  }, []));
  useSocket('rating_update', useCallback((data: ReviewStats) => setStats(data), []));

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="section-title">Food Reviews</h1>
            <p className="text-[var(--color-text-secondary)] mt-1">See what students are saying about today's meals</p>
          </div>
          {isAuthenticated && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4" /> Write Review
            </Button>
          )}
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {MEAL_TYPES.map((meal) => {
              const mealStats = stats.byMeal?.[meal];
              return (
                <Card key={meal} className="!p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[var(--color-text-muted)]">{MEAL_ICONS[meal]} {MEAL_LABELS[meal]}</p>
                      <p className="text-2xl font-bold font-display mt-1">{mealStats?.averageRating?.toFixed(1) || '—'}</p>
                    </div>
                    <StarRating value={mealStats?.averageRating || 0} readonly size="sm" />
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">{mealStats?.totalReviews || 0} reviews</p>
                </Card>
              );
            })}
          </div>
        )}

        {/* Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setFilter('')}
            className={cn('px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border',
              !filter ? 'bg-saffron-50 dark:bg-saffron-900/20 border-saffron-500 text-saffron-600' : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
            )}
          >All Meals</button>
          {MEAL_TYPES.map((meal) => (
            <button
              key={meal}
              onClick={() => setFilter(meal)}
              className={cn('px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border',
                filter === meal ? 'bg-saffron-50 dark:bg-saffron-900/20 border-saffron-500 text-saffron-600' : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
              )}
            >{MEAL_ICONS[meal]} {MEAL_LABELS[meal]}</button>
          ))}
        </div>

        <ReviewFeed reviews={reviews} loading={loading} />
      </motion.div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Write a Review">
        <ReviewForm onSuccess={() => { setShowForm(false); fetchData(); }} />
      </Modal>
    </div>
  );
};

export default Reviews;
