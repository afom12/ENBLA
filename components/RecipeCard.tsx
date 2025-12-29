'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock, Users, ChefHat, Star } from 'lucide-react';
import { Recipe } from '@/data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Hard: 'bg-red-100 text-red-800',
  };

  return (
    <Link href={`/recipe/${recipe.id}`}>
      <div className="recipe-card group cursor-pointer fade-in-up">
        <div className="relative overflow-hidden">
          <Image
            src={recipe.image}
            alt={recipe.name}
            width={400}
            height={300}
            className="recipe-image group-hover:scale-110 transition-transform duration-500"
          />
          {recipe.featured && (
            <div className="absolute top-4 right-4 bg-accent-base text-white px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </div>
          )}
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[recipe.difficulty]}`}>
            {recipe.difficulty}
          </div>
        </div>
        <div className="p-6">
          <div className="mb-2">
            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-500 transition-colors">
              {recipe.name}
            </h3>
            <p className="text-sm text-gray-500 font-medium">{recipe.nameAmharic}</p>
          </div>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{recipe.description}</p>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent-base text-accent-base" />
              <span className="text-sm font-semibold text-gray-900">4.5</span>
            </div>
            <span className="text-sm text-gray-500">(127)</span>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{recipe.prepTime + recipe.cookTime} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{recipe.servings} servings</span>
            </div>
            <div className="flex items-center space-x-1">
              <ChefHat className="w-4 h-4" />
              <span>{recipe.category}</span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {recipe.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-neutral-gill text-gray-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

