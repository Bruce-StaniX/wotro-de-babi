
import React from 'react';
import { Star } from 'lucide-react';

interface LoadingStarsProps {
  size?: 'sm' | 'md' | 'lg';
}

const LoadingStars = ({ size = 'md' }: LoadingStarsProps) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`${sizeClasses[size]} text-gray-400 animate-pulse`} />
          ))}
        </div>
        <span className="text-sm text-gray-300">Chargement...</span>
      </div>
    </div>
  );
};

export default LoadingStars;
