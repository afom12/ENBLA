import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import RecipeCard from '@/components/RecipeCard';
import SearchBar from '@/components/SearchBar';
import { recipes } from '@/data/recipes';
import { ChefHat, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const featuredRecipes = recipes.filter(recipe => recipe.featured);

  return (
    <div className="min-h-screen">
      <Header />
      <ScrollToTop />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Authentic Ethiopian Cuisine
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Traditional recipes passed down through generations. Cook with love, share with joy.
            </p>
            <div className="mb-8">
              <SearchBar />
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <ChefHat className="w-5 h-5" />
                <span>8+ Recipes</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5" />
                <span>Traditional Methods</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <TrendingUp className="w-5 h-5" />
                <span>Authentic Flavors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16 bg-neutral-cap/50 fade-in">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Recipes</h2>
            <p className="text-gray-600 text-lg">Most popular and beloved Ethiopian dishes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/recipes" className="btn-primary inline-block">
              View All Recipes
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white fade-in">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Recipes?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Authentic Recipes</h3>
              <p className="text-gray-600">Traditional methods and ingredients passed down through generations</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Step-by-Step Guides</h3>
              <p className="text-gray-600">Detailed instructions with cooking times and serving sizes</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Easy to Follow</h3>
              <p className="text-gray-600">Clear difficulty levels and ingredient lists for every recipe</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

