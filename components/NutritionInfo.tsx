'use client';

import { Activity, Zap, Droplet, Apple } from 'lucide-react';

interface NutritionInfoProps {
  servings: number;
}

export default function NutritionInfo({ servings }: NutritionInfoProps) {
  // Sample nutrition data - in a real app, this would come from a database
  const nutritionPerServing = {
    calories: 320,
    protein: 18,
    carbs: 25,
    fat: 12,
    fiber: 5,
  };

  const totalNutrition = {
    calories: Math.round(nutritionPerServing.calories * servings),
    protein: Math.round(nutritionPerServing.protein * servings),
    carbs: Math.round(nutritionPerServing.carbs * servings),
    fat: Math.round(nutritionPerServing.fat * servings),
    fiber: Math.round(nutritionPerServing.fiber * servings),
  };

  return (
    <div className="bg-gradient-to-br from-accent-light/30 to-accent-base/20 rounded-lg p-6 border border-accent-base/30">
      <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Activity className="w-6 h-6 text-primary-500" />
        Nutrition Information
      </h3>
      <p className="text-sm text-gray-600 mb-4">Per {servings} {servings === 1 ? 'serving' : 'servings'}</p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="text-center">
          <Zap className="w-8 h-8 text-accent-base mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalNutrition.calories}</p>
          <p className="text-sm text-gray-600">Calories</p>
        </div>
        <div className="text-center">
          <Apple className="w-8 h-8 text-primary-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalNutrition.protein}g</p>
          <p className="text-sm text-gray-600">Protein</p>
        </div>
        <div className="text-center">
          <Activity className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalNutrition.carbs}g</p>
          <p className="text-sm text-gray-600">Carbs</p>
        </div>
        <div className="text-center">
          <Droplet className="w-8 h-8 text-accent-base mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalNutrition.fat}g</p>
          <p className="text-sm text-gray-600">Fat</p>
        </div>
        <div className="text-center">
          <Activity className="w-8 h-8 text-primary-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalNutrition.fiber}g</p>
          <p className="text-sm text-gray-600">Fiber</p>
        </div>
      </div>
    </div>
  );
}


