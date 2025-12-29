'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import RecipeCard from '@/components/RecipeCard';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import { recipes, getRecipesByCategory, searchRecipes } from '@/data/recipes';

export default function RecipesPage() {
  const searchParams = useSearchParams();
  const [filteredRecipes, setFilteredRecipes] = useState(recipes);

  useEffect(() => {
    const category = searchParams.get('category') || 'All';
    const search = searchParams.get('search') || '';

    let result = recipes;

    if (search) {
      result = searchRecipes(search);
    } else if (category !== 'All') {
      result = getRecipesByCategory(category);
    }

    setFilteredRecipes(result);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-neutral-cap/50">
      <Header />
      <ScrollToTop />
      
      <section className="py-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">All Recipes</h1>
            <p className="text-xl mb-8 text-white/90">
              Explore our complete collection of authentic Ethiopian dishes
            </p>
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <CategoryFilter />
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg mb-4">No recipes found.</p>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredRecipes.length}</span> recipe{filteredRecipes.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRecipes.map((recipe) => (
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

