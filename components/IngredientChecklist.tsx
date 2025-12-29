'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

interface IngredientChecklistProps {
  ingredients: string[];
}

export default function IngredientChecklist({ ingredients }: IngredientChecklistProps) {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleCheck = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  const allChecked = checkedItems.size === ingredients.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold text-gray-900">Ingredients</h2>
        {allChecked && (
          <span className="text-sm text-green-600 font-medium flex items-center gap-1">
            <Check className="w-4 h-4" />
            All ingredients ready!
          </span>
        )}
      </div>
      <ul className="space-y-3">
        {ingredients.map((ingredient, index) => {
          const isChecked = checkedItems.has(index);
          return (
            <li
              key={index}
              className={`flex items-start space-x-3 cursor-pointer group transition-all duration-200 ${
                isChecked ? 'opacity-60' : ''
              }`}
              onClick={() => toggleCheck(index)}
            >
              <div
                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  isChecked
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-gray-300 group-hover:border-primary-400'
                }`}
              >
                {isChecked && <Check className="w-4 h-4 text-white" />}
              </div>
              <span
                className={`text-gray-700 flex-1 ${
                  isChecked ? 'line-through' : ''
                }`}
              >
                {ingredient}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}


