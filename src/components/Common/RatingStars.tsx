import React from 'react';
import { generateStars, formatRating } from '@/utils';

interface RatingStarsProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const RatingStars: React.FC<RatingStarsProps> = ({ 
  rating, 
  size = 'md', 
  showText = false,
  className = '' 
}) => {
  const stars = generateStars(rating);
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {stars.map((star, index) => (
        <span
          key={index}
          className={`${sizeClasses[size]} ${
            star === '★' ? 'text-yellow-400' : 'text-gray-300'
          }`}
          aria-hidden="true"
        >
          {star}
        </span>
      ))}
      {showText && (
        <span className="text-sm text-secondary-600 ml-1" aria-label={`Rating: ${formatRating(rating)} out of 5`}>
          {formatRating(rating)}
        </span>
      )}
    </div>
  );
};

export default RatingStars;