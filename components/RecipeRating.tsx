'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

interface RecipeRatingProps {
  recipeId: string;
  initialRating?: number;
  totalRatings?: number;
}

export default function RecipeRating({ recipeId, initialRating = 4.5, totalRatings = 127 }: RecipeRatingProps) {
  const [rating, setRating] = useState(initialRating);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [userRating, setUserRating] = useState(0);

  const handleRatingClick = (value: number) => {
    setUserRating(value);
    // In a real app, this would save to a backend
    localStorage.setItem(`rating-${recipeId}`, value.toString());
  };

  const displayRating = hoveredRating || userRating || rating;

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            onClick={() => handleRatingClick(value)}
            onMouseEnter={() => setHoveredRating(value)}
            onMouseLeave={() => setHoveredRating(0)}
            className="focus:outline-none"
            aria-label={`Rate ${value} stars`}
          >
            <Star
              className={`w-6 h-6 transition-colors ${
                value <= displayRating
                  ? 'fill-accent-base text-accent-base'
                  : 'fill-gray-200 text-gray-200'
              }`}
            />
          </button>
        ))}
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold text-gray-900">{rating.toFixed(1)}</span>
        <span className="text-sm text-gray-600">({totalRatings} ratings)</span>
      </div>
    </div>
  );
}


