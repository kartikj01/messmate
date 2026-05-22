import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { complaintApi } from '@/services/api/complaint.api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { COMPLAINT_CATEGORIES } from '@/constants';
import { cn } from '@/utils/helpers';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';

const schema = z.object({
  description: z.string().min(10, 'Min 10 characters').max(1000, 'Max 1000 characters'),
  photoUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

interface ComplaintFormProps {
  onSuccess?: () => void;
}

export const ComplaintForm = ({ onSuccess }: ComplaintFormProps) => {
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    if (!category) { toast.error('Select a category'); return; }
    setLoading(true);
    try {
      await complaintApi.create({ category, description: data.description, photoUrl: data.photoUrl || undefined });
      toast.success('Complaint submitted!');
      reset();
      setCategory('');
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Category</label>
        <div className="flex flex-wrap gap-2">
          {COMPLAINT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-all border',
                category === cat
                  ? 'bg-saffron-50 dark:bg-saffron-900/20 border-saffron-500 text-saffron-600'
                  : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Description</label>
        <textarea
          {...register('description')}
          placeholder="Describe the issue in detail..."
          rows={4}
          className="input-field resize-none"
        />
        {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description.message as string}</p>}
      </div>

      <Input label="Photo URL (optional)" placeholder="https://example.com/image.jpg" {...register('photoUrl')} error={errors.photoUrl?.message as string} />

      <Button type="submit" loading={loading} className="w-full">
        <Send className="w-4 h-4" /> Submit Complaint
      </Button>
    </form>
  );
};
