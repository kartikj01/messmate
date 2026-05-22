import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { HygieneBadge } from '@/components/hygiene/HygieneBadge';
import { HygieneChart } from '@/components/hygiene/HygieneChart';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StarRating } from '@/components/ui/StarRating';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { hygieneApi } from '@/services/api/hygiene.api';
import { useAuth } from '@/hooks/useAuth';
import { useSocket } from '@/hooks/useSocket';
import { HygieneTrend } from '@/types';
import toast from 'react-hot-toast';

const Hygiene = () => {
  const { isAuthenticated } = useAuth();
  const [avg, setAvg] = useState<{ averageScore: number; totalRatings: number } | null>(null);
  const [trend, setTrend] = useState<HygieneTrend[]>([]);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [avgRes, trendRes] = await Promise.all([
        hygieneApi.getTodayAverage(),
        hygieneApi.getWeeklyTrend(),
      ]);
      setAvg(avgRes.data.data || null);
      setTrend(trendRes.data.data || []);
    } catch {} finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  useSocket('hygiene_update', useCallback((data: any) => setAvg(data), []));

  const handleSubmit = async () => {
    if (score === 0) { toast.error('Select a score'); return; }
    setSubmitting(true);
    try {
      await hygieneApi.submitScore(score);
      toast.success('Hygiene score submitted! 🧹');
      setScore(0);
      fetchData();
    } catch (e: any) {
      toast.error(e.message || 'Failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title mb-1">Hygiene Score</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">Track and rate the cleanliness of the mess</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Today's Average */}
          {loading ? (
            <StatCardSkeleton />
          ) : (
            <Card className="lg:col-span-1">
              <p className="text-sm text-[var(--color-text-muted)] mb-3">Today's Average</p>
              {avg?.averageScore ? (
                <>
                  <HygieneBadge score={avg.averageScore} size="lg" />
                  <p className="text-xs text-[var(--color-text-muted)] mt-3">{avg.totalRatings} ratings today</p>
                </>
              ) : (
                <p className="text-2xl font-bold text-[var(--color-text-muted)]">No ratings yet</p>
              )}
            </Card>
          )}

          {/* Rate Hygiene */}
          {isAuthenticated && (
            <Card className="lg:col-span-2">
              <h3 className="font-semibold font-display mb-4">Rate Today's Hygiene</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {[...Array(10)].map((_, i) => {
                  const val = i + 1;
                  const isSelected = val === score;
                  return (
                    <button
                      key={val}
                      onClick={() => setScore(val)}
                      className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                        isSelected
                          ? val <= 4 ? 'bg-red-500 text-white' : val <= 7 ? 'bg-yellow-500 text-white' : 'bg-emerald-500 text-white'
                          : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
                      }`}
                    >{val}</button>
                  );
                })}
              </div>
              <Button onClick={handleSubmit} loading={submitting} disabled={score === 0}>
                <Shield className="w-4 h-4" /> Submit Score
              </Button>
            </Card>
          )}
        </div>

        {/* Chart */}
        {trend.length > 0 && <HygieneChart data={trend} />}
      </motion.div>
    </div>
  );
};

export default Hygiene;
