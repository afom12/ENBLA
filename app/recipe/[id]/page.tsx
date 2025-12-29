'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import ShareButtons from '@/components/ShareButtons';
import PrintButton from '@/components/PrintButton';
import IngredientChecklist from '@/components/IngredientChecklist';
import RecipeTips from '@/components/RecipeTips';
import RelatedRecipes from '@/components/RelatedRecipes';
import Breadcrumbs from '@/components/Breadcrumbs';
import CookingTimer from '@/components/CookingTimer';
import RecipeRating from '@/components/RecipeRating';
import SaveRecipe from '@/components/SaveRecipe';
import ServingAdjuster from '@/components/ServingAdjuster';
import NutritionInfo from '@/components/NutritionInfo';
import RecipeComments from '@/components/RecipeComments';
import { getRecipeById } from '@/data/recipes';
import { Clock, Users, ChefHat } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface RecipePageProps {
  params: {
    id: string;
  };
}

export default function RecipePage({ params }: RecipePageProps) {
  const recipe = getRecipeById(params.id);
  const [servings, setServings] = useState(recipe?.servings || 4);

  if (!recipe) {
    notFound();
  }

  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800',
  };

  // Adjust ingredients based on servings
  const adjustedIngredients = recipe.ingredients.map(ingredient => {
    const match = ingredient.match(/^(\d+(?:\.\d+)?)\s*(.+)$/);
    if (match) {
      const amount = parseFloat(match[1]);
      const unit = match[2];
      const adjustedAmount = (amount * servings / recipe.servings).toFixed(1);
      return `${adjustedAmount} ${unit}`;
    }
    return ingredient;
  });

  return (
    <div className="min-h-screen bg-neutral-cap/50">
      <Header />
      <ScrollToTop />
      
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Recipes', href: '/recipes' },
            { label: recipe.category, href: `/recipes?category=${encodeURIComponent(recipe.category)}` },
            { label: recipe.name }
          ]}
        />

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-96 md:h-[500px]">
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${difficultyColors[recipe.difficulty]}`}>
                  {recipe.difficulty}
                </span>
                {recipe.featured && (
                  <span className="px-4 py-2 bg-accent-base rounded-full text-sm font-semibold">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{recipe.name}</h1>
              <p className="text-xl text-gray-200 mb-2">{recipe.nameAmharic}</p>
              <p className="text-lg text-gray-300 mb-4">{recipe.description}</p>
              <div className="flex items-center gap-4">
                <RecipeRating recipeId={recipe.id} />
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b no-print">
              <SaveRecipe recipeId={recipe.id} recipeName={recipe.name} />
              <PrintButton />
              <ShareButtons recipeName={recipe.name} recipeId={recipe.id} />
            </div>

            {/* Recipe Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b">
              <div className="text-center">
                <Clock className="w-8 h-8 text-primary-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Prep Time</p>
                <p className="text-lg font-semibold text-gray-900">{recipe.prepTime} min</p>
              </div>
              <div className="text-center">
                <ChefHat className="w-8 h-8 text-primary-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Cook Time</p>
                <p className="text-lg font-semibold text-gray-900">{recipe.cookTime} min</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-primary-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Servings</p>
                <p className="text-lg font-semibold text-gray-900">{recipe.servings}</p>
              </div>
              <div className="text-center">
                <ChefHat className="w-8 h-8 text-primary-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Category</p>
                <p className="text-lg font-semibold text-gray-900">{recipe.category}</p>
              </div>
            </div>

            {/* Serving Adjuster */}
            <div className="mb-6 no-print">
              <ServingAdjuster 
                initialServings={recipe.servings} 
                onServingsChange={setServings}
              />
            </div>

            {/* Cooking Timer */}
            <div className="mb-8 no-print">
              <CookingTimer initialMinutes={recipe.cookTime} label={`${recipe.name} Cooking Time`} />
            </div>

            {/* Nutrition Info */}
            <div className="mb-8 no-print">
              <NutritionInfo servings={servings} />
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Ingredients */}
              <div>
                <IngredientChecklist ingredients={adjustedIngredients} />
              </div>

              {/* Instructions */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Instructions</h2>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-3">
                {recipe.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-neutral-gill text-gray-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Cooking Tips */}
            <div className="mt-12 no-print">
              <RecipeTips recipeName={recipe.name} category={recipe.category} />
            </div>

            {/* Comments Section */}
            <div className="mt-12 no-print">
              <RecipeComments recipeId={recipe.id} />
            </div>
          </div>
        </div>

        {/* Related Recipes */}
        <div className="mt-12 no-print">
          <RelatedRecipes currentRecipeId={recipe.id} />
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

