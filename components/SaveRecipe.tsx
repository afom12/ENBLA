'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface SaveRecipeProps {
  recipeId: string;
  recipeName: string;
}

export default function SaveRecipe({ recipeId, recipeName }: SaveRecipeProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`saved-${recipeId}`);
    setIsSaved(saved === 'true');
  }, [recipeId]);

  const handleSave = () => {
    const newSavedState = !isSaved;
    setIsSaved(newSavedState);
    localStorage.setItem(`saved-${recipeId}`, newSavedState.toString());
    
    // Get saved recipes
    const savedRecipes = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    if (newSavedState) {
      savedRecipes.push({ id: recipeId, name: recipeName });
    } else {
      const filtered = savedRecipes.filter((r: any) => r.id !== recipeId);
      savedRecipes.length = 0;
      savedRecipes.push(...filtered);
    }
    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
  };

  return (
    <button
      onClick={handleSave}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${
        isSaved
          ? 'bg-accent-base text-white'
          : 'bg-neutral-gill text-gray-700 hover:bg-accent-light'
      }`}
      aria-label={isSaved ? 'Remove from favorites' : 'Save to favorites'}
    >
      <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
      <span className="font-medium">{isSaved ? 'Saved' : 'Save Recipe'}</span>
    </button>
  );
}


