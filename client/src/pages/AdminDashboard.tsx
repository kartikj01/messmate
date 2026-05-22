import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldAlert, Sparkles, BarChart3, CheckCircle, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { reviewApi } from '@/services/api/review.api';
import { hygieneApi } from '@/services/api/hygiene.api';
import { complaintApi } from '@/services/api/complaint.api';
import { Complaint, ReviewStats } from '@/types';
import { STATUS_COLORS, STATUS_LABELS } from '@/constants';
import { formatDate, cn } from '@/utils/helpers';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [hygieneAvg, setHygieneAvg] = useState<any>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [openCount, setOpenCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [statsRes, hygieneRes, complaintsRes] = await Promise.all([
        reviewApi.getStats(),
        hygieneApi.getTodayAverage(),
        complaintApi.getAll({ limit: 10 }),
      ]);
      setStats(statsRes.data.data || null);
      setHygieneAvg(hygieneRes.data.data || null);
      const allComplaints = complaintsRes.data.data || [];
      setComplaints(allComplaints);
      setOpenCount(allComplaints.filter((c: Complaint) => c.status !== 'resolved').length);
    } catch {} finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await complaintApi.updateStatus(id, status);
      toast.success('Status updated');
      fetchData();
    } catch (e: any) {
      toast.error(e.message || 'Failed');
    }
  };

  const statCards = [
    { label: 'Total Reviews Today', value: stats?.overall?.totalReviews || 0, icon: Star, color: 'text-saffron-500', bg: 'bg-saffron-50 dark:bg-saffron-900/20' },
    { label: 'Avg Rating', value: stats?.overall?.averageRating?.toFixed(1) || '—', icon: BarChart3, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Hygiene Score', value: hygieneAvg?.averageScore?.toFixed(1) || '—', icon: Sparkles, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Open Complaints', value: openCount, icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
  ];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title mb-1">Admin Dashboard</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">Overview of today's mess activity</p>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {loading ? (
            [...Array(4)].map((_, i) => <StatCardSkeleton key={i} />)
          ) : (
            statCards.map((stat) => (
              <Card key={stat.label} className="!p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-[var(--color-text-muted)]">{stat.label}</p>
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.bg)}>
                    <stat.icon className={cn('w-5 h-5', stat.color)} />
                  </div>
                </div>
                <p className="text-3xl font-bold font-display">{stat.value}</p>
              </Card>
            ))
          )}
        </div>

        {/* Complaint Management */}
        <h2 className="text-xl font-bold font-display mb-4">Complaint Management</h2>
        <div className="space-y-3">
          {complaints.map((c) => {
            const statusStyle = STATUS_COLORS[c.status];
            return (
              <Card key={c._id} className="!p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="default" size="sm">{c.category}</Badge>
                      <Badge className={cn(statusStyle?.bg, statusStyle?.text)} dot size="sm">
                        {STATUS_LABELS[c.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">{c.description}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">{formatDate(c.createdAt)} · {c.upvotes?.length || 0} upvotes</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {c.status !== 'in_review' && c.status !== 'resolved' && (
                      <Button size="sm" variant="secondary" onClick={() => handleStatusUpdate(c._id, 'in_review')}>
                        <Clock className="w-3.5 h-3.5" /> Review
                      </Button>
                    )}
                    {c.status !== 'resolved' && (
                      <Button size="sm" onClick={() => handleStatusUpdate(c._id, 'resolved')}>
                        <CheckCircle className="w-3.5 h-3.5" /> Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
