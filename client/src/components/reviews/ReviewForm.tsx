import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { reviewApi } from '@/services/api/review.api';
import { StarRating } from '@/components/ui/StarRating';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { MEAL_TYPES, MEAL_LABELS, MEAL_ICONS } from '@/constants';
import { cn } from '@/utils/helpers';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';

const schema = z.object({
  comment: z.string().max(500, 'Max 500 characters').optional(),
  photoUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

interface ReviewFormProps {
  onSuccess?: () => void;
}

export const ReviewForm = ({ onSuccess }: ReviewFormProps) => {
  const [mealType, setMealType] = useState<string>('breakfast');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    setLoading(true);
    try {
      await reviewApi.create({
        mealType,
        rating,
        comment: data.comment || undefined,
        photoUrl: data.photoUrl || undefined,
      });
      toast.success('Review submitted! 🎉');
      reset();
      setRating(0);
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Meal Type Selector */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Select Meal</label>
        <div className="flex gap-2">
          {MEAL_TYPES.map((meal) => (
            <button
              key={meal}
              type="button"
              onClick={() => setMealType(meal)}
              className={cn(
                'flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-200 border',
                mealType === meal
                  ? 'bg-saffron-50 dark:bg-saffron-900/20 border-saffron-500 text-saffron-600 dark:text-saffron-400'
                  : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-saffron-300'
              )}
            >
              {MEAL_ICONS[meal]} {MEAL_LABELS[meal]}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Rating</label>
        <StarRating value={rating} onChange={setRating} size="lg" />
      </div>

      {/* Comment */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">Comment</label>
        <textarea
          {...register('comment')}
          placeholder="How was the food today?"
          rows={3}
          className="input-field resize-none"
        />
        {errors.comment && <p className="text-sm text-red-500 mt-1">{errors.comment.message as string}</p>}
      </div>

      {/* Photo URL */}
      <Input
        label="Photo URL (optional)"
        placeholder="https://example.com/food.jpg"
        {...register('photoUrl')}
        error={errors.photoUrl?.message as string}
      />

      <Button type="submit" loading={loading} className="w-full">
        <Send className="w-4 h-4" /> Submit Review
      </Button>
    </form>
  );
};
