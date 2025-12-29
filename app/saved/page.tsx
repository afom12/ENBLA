'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import RecipeCard from '@/components/RecipeCard';
import { getRecipeById } from '@/data/recipes';
import { Recipe } from '@/data/recipes';
import { Heart } from 'lucide-react';

export default function SavedRecipesPage() {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    const recipes = saved
      .map((item: { id: string }) => getRecipeById(item.id))
      .filter((recipe: Recipe | undefined): recipe is Recipe => recipe !== undefined);
    setSavedRecipes(recipes);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-cap/50">
      <Header />
      <ScrollToTop />
      
      <section className="py-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="w-10 h-10 fill-accent-base" />
              <h1 className="text-4xl md:text-5xl font-bold">Saved Recipes</h1>
            </div>
            <p className="text-xl text-white/90">
              Your favorite Ethiopian recipes collection
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {savedRecipes.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-2">No saved recipes yet</p>
              <p className="text-gray-500">Start saving your favorite recipes to see them here!</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  You have <span className="font-semibold text-gray-900">{savedRecipes.length}</span> saved recipe{savedRecipes.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {savedRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}


