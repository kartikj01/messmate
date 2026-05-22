import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuCard } from '@/components/menu/MenuCard';
import { CountdownTimer } from '@/components/menu/CountdownTimer';
import { EmptyState } from '@/components/ui/EmptyState';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { menuApi } from '@/services/api/menu.api';
import { useAuth } from '@/hooks/useAuth';
import { useSocket } from '@/hooks/useSocket';
import { MenuVote } from '@/types';
import { DAYS_OF_WEEK, MEAL_TYPES, MEAL_LABELS } from '@/constants';
import { cn } from '@/utils/helpers';
import toast from 'react-hot-toast';
import { CalendarDays, Plus, X } from 'lucide-react';

// ─── Helper: get current week key matching the backend ───────────────────────
const getCurrentWeek = (): string => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - start.getTime();
  const oneWeek = 604800000;
  const weekNum = Math.ceil(diff / oneWeek);
  return `${now.getFullYear()}-W${weekNum.toString().padStart(2, '0')}`;
};

// ─── Add Menu Item Modal ──────────────────────────────────────────────────────
interface AddMenuModalProps {
  open: boolean;
  onClose: () => void;
  onAdded: (item: MenuVote) => void;
  currentWeek: string;
  defaultDay: string;
}

const AddMenuModal = ({ open, onClose, onAdded, currentWeek, defaultDay }: AddMenuModalProps) => {
  const [day, setDay] = useState(defaultDay);
  const [mealType, setMealType] = useState('breakfast');
  const [dishName, setDishName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { setDay(defaultDay); }, [defaultDay]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dishName.trim()) { toast.error('Enter a dish name'); return; }
    setLoading(true);
    try {
      const res = await menuApi.create({ week: currentWeek, day, mealType, dishName: dishName.trim() });
      if (res.data.data) {
        onAdded(res.data.data);
        toast.success(`"${dishName}" added to ${day} ${mealType}!`);
        setDishName('');
        onClose();
      }
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={onClose}
        />
        <motion.div
          className="relative z-10 card w-full max-w-md"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Add Menu Item</h2>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-[var(--color-border)] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Day */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Day</label>
              <div className="flex flex-wrap gap-2">
                {DAYS_OF_WEEK.map((d) => (
                  <button
                    key={d} type="button"
                    onClick={() => setDay(d)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-sm font-medium border transition-all',
                      day === d
                        ? 'bg-saffron-500 text-white border-saffron-500'
                        : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
                    )}
                  >{d.slice(0, 3)}</button>
                ))}
              </div>
            </div>

            {/* Meal Type */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Meal</label>
              <div className="flex gap-2">
                {MEAL_TYPES.map((m) => (
                  <button
                    key={m} type="button"
                    onClick={() => setMealType(m)}
                    className={cn(
                      'flex-1 py-2 rounded-xl text-sm font-medium border transition-all',
                      mealType === m
                        ? 'bg-navy-600 text-white border-navy-600'
                        : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
                    )}
                  >
                    {MEAL_LABELS[m]}
                  </button>
                ))}
              </div>
            </div>

            {/* Dish Name */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Dish Name</label>
              <input
                className="input-field"
                placeholder="e.g. Paneer Butter Masala"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Adding...' : 'Add to Menu'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// ─── Main Menu Page ───────────────────────────────────────────────────────────
const MenuPage = () => {
  const { user, isAuthenticated } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [menu, setMenu] = useState<MenuVote[]>([]);
  const [currentWeek, setCurrentWeek] = useState(getCurrentWeek());
  const [deadline, setDeadline] = useState('');
  const [selectedDay, setSelectedDay] = useState(DAYS_OF_WEEK[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]);
  const [loading, setLoading] = useState(true);
  const [topChoices, setTopChoices] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [menuRes, choiceRes] = await Promise.all([
        menuApi.getWeeklyMenu(),
        menuApi.getStudentsChoice(),
      ]);
      setMenu(menuRes.data.data?.menu || []);
      setCurrentWeek(menuRes.data.data?.currentWeek || getCurrentWeek());
      setDeadline(menuRes.data.data?.votingDeadline || '');
      setTopChoices((choiceRes.data.data || []).map((i: any) => i._id));
    } catch {} finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Real-time updates
  useSocket('menu_vote', useCallback((item: MenuVote) => {
    setMenu((prev) => prev.map((m) => (m._id === item._id ? item : m)));
  }, []));

  useSocket('menu_deleted', useCallback(({ id }: { id: string }) => {
    setMenu((prev) => prev.filter((m) => m._id !== id));
  }, []));

  const handleVote = async (id: string, type: 'upvote' | 'downvote') => {
    if (!isAuthenticated) { toast.error('Please log in to vote'); return; }
    try {
      const res = await menuApi.vote(id, type);
      if (res.data.data) {
        setMenu((prev) => prev.map((m) => (m._id === id ? res.data.data! : m)));
      }
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Failed to vote');
    }
  };

  const handleDelete = async (id: string, dishName: string) => {
    if (!confirm(`Remove "${dishName}" from the menu?`)) return;
    try {
      await menuApi.deleteItem(id);
      setMenu((prev) => prev.filter((m) => m._id !== id));
      toast.success(`"${dishName}" removed from menu`);
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Failed to delete item');
    }
  };

  const filteredMenu = menu.filter((m) => m.day === selectedDay);

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="section-title">Weekly Menu</h1>
            <p className="text-[var(--color-text-secondary)] mt-1">Vote for your favorite dishes</p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              Add Menu Item
            </button>
          )}
        </div>

        {deadline && <div className="mb-6"><CountdownTimer deadline={deadline} /></div>}

        {/* Day Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-2">
          {DAYS_OF_WEEK.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border',
                selectedDay === day
                  ? 'bg-saffron-50 dark:bg-saffron-900/20 border-saffron-500 text-saffron-600'
                  : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
              )}
            >{day.slice(0, 3)}</button>
          ))}
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => <StatCardSkeleton key={i} />)}
          </div>
        ) : filteredMenu.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMenu.map((item) => (
              <div key={item._id} className="relative group">
                <MenuCard
                  item={item}
                  onVote={handleVote}
                  userId={user?._id}
                  isTopChoice={topChoices.includes(item._id)}
                />
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(item._id, item.dishName)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                    title="Remove this item"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<CalendarDays className="w-8 h-8 text-[var(--color-text-muted)]" />}
            title="No menu items"
            description={isAdmin
              ? `No items for ${selectedDay} yet. Click "Add Menu Item" to add some!`
              : `No menu items for ${selectedDay} yet.`}
          />
        )}
      </motion.div>

      {/* Add Menu Modal */}
      <AddMenuModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdded={(item) => setMenu((prev) => [...prev, item])}
        currentWeek={currentWeek}
        defaultDay={selectedDay}
      />
    </div>
  );
};

export default MenuPage;
