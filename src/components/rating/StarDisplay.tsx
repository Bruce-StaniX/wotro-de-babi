
import React from 'react';
import { Star } from 'lucide-react';

interface StarDisplayProps {
  rating: number;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  hoveredRating?: number;
  selectedRating?: number;
  onStarClick?: (rating: number) => void;
  onStarHover?: (rating: number) => void;
  onStarLeave?: () => void;
}

const StarDisplay = ({ 
  rating, 
  interactive = false, 
  size = 'md',
  hoveredRating = 0,
  selectedRating = 0,
  onStarClick,
  onStarHover,
  onStarLeave
}: StarDisplayProps) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: 5 }, (_, index) => {
        const starNumber = index + 1;
        const isFilled = starNumber <= Math.floor(rating);
        const isHalfFilled = starNumber === Math.ceil(rating) && rating % 1 !== 0;

        return (
          <Star
            key={index}
            className={`${sizeClasses[size]} ${
              interactive 
                ? 'cursor-pointer transition-colors hover:text-[#F6B800]' 
                : ''
            } ${
              isFilled || (interactive && starNumber <= (hoveredRating || selectedRating))
                ? 'text-[#F6B800] fill-[#F6B800]'
                : isHalfFilled
                ? 'text-[#F6B800] fill-[#F6B800] opacity-50'
                : 'text-gray-400'
            }`}
            onClick={interactive ? () => onStarClick?.(starNumber) : undefined}
            onMouseEnter={interactive ? () => onStarHover?.(starNumber) : undefined}
            onMouseLeave={interactive ? onStarLeave : undefined}
          />
        );
      })}
    </div>
  );
};

export default StarDisplay;
