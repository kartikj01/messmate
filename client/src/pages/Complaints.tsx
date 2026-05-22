import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Filter } from 'lucide-react';
import { ComplaintCard } from '@/components/complaints/ComplaintCard';
import { ComplaintForm } from '@/components/complaints/ComplaintForm';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ReviewCardSkeleton } from '@/components/ui/Skeleton';
import { complaintApi } from '@/services/api/complaint.api';
import { useAuth } from '@/hooks/useAuth';
import { useSocket } from '@/hooks/useSocket';
import { Complaint } from '@/types';
import { STATUS_LABELS } from '@/constants';
import { cn } from '@/utils/helpers';
import toast from 'react-hot-toast';

const Complaints = () => {
  const { user, isAuthenticated } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await complaintApi.getAll({ status: statusFilter || undefined, limit: 20 });
      setComplaints(res.data.data || []);
    } catch {} finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { fetchData(); }, [fetchData]);

  useSocket('new_complaint', useCallback((c: Complaint) => setComplaints((prev) => [c, ...prev]), []));
  useSocket('complaint_upvote', useCallback((c: Complaint) => {
    setComplaints((prev) => prev.map((p) => (p._id === c._id ? c : p)));
  }, []));

  const handleUpvote = async (id: string) => {
    if (!isAuthenticated) { toast.error('Please log in to upvote'); return; }
    try {
      const res = await complaintApi.toggleUpvote(id);
      if (res.data.data) {
        setComplaints((prev) => prev.map((c) => (c._id === id ? res.data.data! : c)));
      }
    } catch (e: any) {
      toast.error(e.message || 'Failed to upvote');
    }
  };

  const statuses = ['', 'pending', 'in_review', 'resolved'];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="section-title">Complaints</h1>
            <p className="text-[var(--color-text-secondary)] mt-1">Report issues and upvote existing complaints</p>
          </div>
          {isAuthenticated && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4" /> File Complaint
            </Button>
          )}
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn('px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border',
                statusFilter === s ? 'bg-saffron-50 dark:bg-saffron-900/20 border-saffron-500 text-saffron-600' : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
              )}
            >{s ? STATUS_LABELS[s] : 'All'}</button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">{[...Array(3)].map((_, i) => <ReviewCardSkeleton key={i} />)}</div>
        ) : complaints.length > 0 ? (
          <div className="space-y-4">
            {complaints.map((c) => (
              <ComplaintCard key={c._id} complaint={c} onUpvote={handleUpvote} userId={user?._id} />
            ))}
          </div>
        ) : (
          <EmptyState title="No complaints found" description="Everything looks good! Or filter by a different status." />
        )}
      </motion.div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="File a Complaint">
        <ComplaintForm onSuccess={() => { setShowForm(false); fetchData(); }} />
      </Modal>
    </div>
  );
};

export default Complaints;
