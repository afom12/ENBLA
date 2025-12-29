'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface ServingAdjusterProps {
  initialServings: number;
  onServingsChange: (servings: number) => void;
}

export default function ServingAdjuster({ initialServings, onServingsChange }: ServingAdjusterProps) {
  const [servings, setServings] = useState(initialServings);

  const adjustServings = (change: number) => {
    const newServings = Math.max(1, servings + change);
    setServings(newServings);
    onServingsChange(newServings);
  };

  return (
    <div className="flex items-center gap-4 bg-neutral-gill/50 rounded-lg p-4">
      <span className="font-semibold text-gray-900">Servings:</span>
      <div className="flex items-center gap-3">
        <button
          onClick={() => adjustServings(-1)}
          className="w-10 h-10 rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={servings <= 1}
          aria-label="Decrease servings"
        >
          <Minus className="w-5 h-5" />
        </button>
        <span className="text-2xl font-bold text-primary-500 w-12 text-center">{servings}</span>
        <button
          onClick={() => adjustServings(1)}
          className="w-10 h-10 rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors flex items-center justify-center"
          aria-label="Increase servings"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}


