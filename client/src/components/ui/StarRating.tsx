import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  showValue?: boolean;
}

const sizeMap = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-7 h-7' };

export const StarRating = ({ value, onChange, size = 'md', readonly = false, showValue = false }: StarRatingProps) => {
  const [hoverValue, setHoverValue] = useState(0);
  const displayValue = hoverValue || value;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHoverValue(star)}
          onMouseLeave={() => !readonly && setHoverValue(0)}
          className={cn(
            'transition-all duration-150',
            !readonly && 'hover:scale-110 cursor-pointer',
            readonly && 'cursor-default'
          )}
        >
          <Star
            className={cn(
              sizeMap[size],
              star <= displayValue
                ? 'fill-saffron-400 text-saffron-400'
                : 'fill-none text-slate-300 dark:text-navy-600'
            )}
          />
        </button>
      ))}
      {showValue && (
        <span className="ml-1.5 text-sm font-semibold text-[var(--color-text-secondary)]">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
};
