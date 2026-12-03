import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  interactive?: boolean;
  onChange?: (rating: 1 | 2 | 3 | 4 | 5) => void;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
};

export const StarRating: React.FC<StarRatingProps> = ({
  value,
  interactive = false,
  onChange,
  size = 'md',
}) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? value;
  const iconCls = SIZE_MAP[size];

  return (
    <div
      className="inline-flex items-center gap-1"
      onMouseLeave={() => interactive && setHovered(null)}
    >
      {([1, 2, 3, 4, 5] as const).map((star) => {
        const filled = star <= Math.round(displayValue);
        if (!interactive) {
          return (
            <Star
              key={star}
              className={`${iconCls} ${
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-stone-300 dark:text-stone-600'
              }`}
            />
          );
        }
        return (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHovered(star)}
            onClick={() => onChange?.(star)}
            aria-label={`Đánh giá ${star} sao`}
            className="rounded p-0.5 transition-transform hover:scale-110 focus:outline-none"
          >
            <Star
              className={`${iconCls} ${
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-stone-300 dark:text-stone-600'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};
