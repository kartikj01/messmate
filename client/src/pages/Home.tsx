import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Shield, ShieldAlert, CalendarDays, ArrowRight, TrendingUp, Utensils } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { StarRating } from '@/components/ui/StarRating';
import { HygieneBadge } from '@/components/hygiene/HygieneBadge';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { reviewApi } from '@/services/api/review.api';
import { hygieneApi } from '@/services/api/hygiene.api';
import { useAuth } from '@/hooks/useAuth';
import { useSocket } from '@/hooks/useSocket';
import { Review, ReviewStats } from '@/types';
import { getGreeting, getCurrentMeal } from '@/utils/helpers';
import { MEAL_ICONS, MEAL_LABELS } from '@/constants';

const Home = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [hygieneAvg, setHygieneAvg] = useState<{ averageScore: number; totalRatings: number } | null>(null);
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [statsRes, hygieneRes, reviewsRes] = await Promise.all([
        reviewApi.getStats(),
        hygieneApi.getTodayAverage(),
        reviewApi.getToday(),
      ]);
      setStats(statsRes.data.data || null);
      setHygieneAvg(hygieneRes.data.data || null);
      setRecentReviews((reviewsRes.data.data || []).slice(0, 5));
    } catch {
      // Silent fail — data will show empty states
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  useSocket('rating_update', useCallback((data: ReviewStats) => setStats(data), []));
  useSocket('hygiene_update', useCallback((data: any) => setHygieneAvg(data), []));
  useSocket('new_review', useCallback((review: Review) => {
    setRecentReviews((prev) => [review, ...prev].slice(0, 5));
  }, []));

  const currentMeal = getCurrentMeal();

  const quickActions = [
    { to: '/reviews', icon: Star, label: 'Review Meal', color: 'from-saffron-500 to-amber-500' },
    { to: '/complaints', icon: ShieldAlert, label: 'File Complaint', color: 'from-red-500 to-rose-500' },
    { to: '/menu', icon: CalendarDays, label: 'View Menu', color: 'from-blue-500 to-indigo-500' },
    { to: '/hygiene', icon: Shield, label: 'Rate Hygiene', color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10 dark:opacity-20" />
        <div className="page-container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="py-8 sm:py-12"
          >
            <p className="text-[var(--color-text-secondary)] mb-1">{user ? `${getGreeting()}, ${user.name.split(' ')[0]}!` : getGreeting() + '!'}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display mb-2">
              What's cooking today? <span className="inline-block">🍛</span>
            </h1>
            <p className="text-[var(--color-text-secondary)] text-lg">
              It's time for <span className="font-semibold text-saffron-500">{MEAL_ICONS[currentMeal]} {MEAL_LABELS[currentMeal]}</span>
            </p>
          </motion.div>
        </div>
      </section>

      <div className="page-container space-y-8 -mt-2">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {loading ? (
            [...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)
          ) : (
            <>
              <Card className="!p-5">
                <p className="text-sm text-[var(--color-text-muted)] mb-1">Today's Avg Rating</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold font-display gradient-text">
                    {stats?.overall?.averageRating ? (Math.round(stats.overall.averageRating * 10) / 10).toFixed(1) : '—'}
                  </span>
                  <StarRating value={stats?.overall?.averageRating || 0} readonly size="sm" />
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">{stats?.overall?.totalReviews || 0} reviews today</p>
              </Card>

              <Card className="!p-5">
                <p className="text-sm text-[var(--color-text-muted)] mb-1">Hygiene Score</p>
                <div className="mt-1">
                  {hygieneAvg?.averageScore ? (
                    <HygieneBadge score={hygieneAvg.averageScore} size="md" />
                  ) : (
                    <span className="text-3xl font-bold text-[var(--color-text-muted)]">—</span>
                  )}
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">{hygieneAvg?.totalRatings || 0} ratings today</p>
              </Card>

              {['breakfast', 'lunch'].map((meal) => (
                <Card key={meal} className="!p-5">
                  <p className="text-sm text-[var(--color-text-muted)] mb-1">{MEAL_ICONS[meal]} {MEAL_LABELS[meal]}</p>
                  <span className="text-3xl font-bold font-display">
                    {stats?.byMeal?.[meal]?.averageRating?.toFixed(1) || '—'}
                  </span>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {stats?.byMeal?.[meal]?.totalReviews || 0} reviews
                  </p>
                </Card>
              ))}
            </>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="section-title mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="group glass-card-hover p-4 sm:p-5 flex flex-col items-center text-center gap-3"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-semibold">{action.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title">Recent Reviews</h2>
            <Link to="/reviews" className="flex items-center gap-1 text-sm font-medium text-saffron-500 hover:text-saffron-600 transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {recentReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentReviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <Utensils className="w-12 h-12 mx-auto text-[var(--color-text-muted)] mb-3" />
              <p className="text-[var(--color-text-secondary)]">No reviews yet today. Be the first!</p>
              <Link to="/reviews" className="btn-primary mt-4 inline-flex">Write a Review</Link>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
