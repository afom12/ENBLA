import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import RecipeCard from '@/components/RecipeCard';
import { categories, getRecipesByCategory } from '@/data/recipes';
import Link from 'next/link';
import { ChefHat } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-neutral-cap/50">
      <Header />
      <ScrollToTop />
      
      <section className="py-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Recipe Categories</h1>
            <p className="text-xl text-white/90">
              Browse recipes by category
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {categories.filter(cat => cat !== 'All').map((category) => {
              const categoryRecipes = getRecipesByCategory(category);
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-accent-light rounded-lg flex items-center justify-center">
                        <ChefHat className="w-6 h-6 text-primary-500" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">{category}</h2>
                        <p className="text-gray-600">{categoryRecipes.length} recipes</p>
                      </div>
                    </div>
                    <Link
                      href={`/recipes?category=${encodeURIComponent(category)}`}
                      className="text-primary-500 hover:text-primary-600 font-semibold"
                    >
                      View All →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryRecipes.slice(0, 3).map((recipe) => (
                      <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

