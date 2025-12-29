'use client';

import RecipeCard from './RecipeCard';
import { recipes, getRecipeById } from '@/data/recipes';
import { Recipe } from '@/data/recipes';

interface RelatedRecipesProps {
  currentRecipeId: string;
}

export default function RelatedRecipes({ currentRecipeId }: RelatedRecipesProps) {
  const currentRecipe = getRecipeById(currentRecipeId);
  
  if (!currentRecipe) return null;

  // Find related recipes by category or tags
  const relatedRecipes = recipes
    .filter(recipe => 
      recipe.id !== currentRecipeId && 
      (recipe.category === currentRecipe.category || 
       recipe.tags.some(tag => currentRecipe.tags.includes(tag)))
    )
    .slice(0, 3);

  if (relatedRecipes.length === 0) return null;

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Recipes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {relatedRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}


