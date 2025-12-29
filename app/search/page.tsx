'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import RecipeCard from '@/components/RecipeCard';
import SearchBar from '@/components/SearchBar';
import { searchRecipes } from '@/data/recipes';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const query = searchParams.get('q') || '';
    if (query.trim()) {
      const results = searchRecipes(query.trim());
      setSearchResults(results);
      setHasSearched(true);
    } else {
      setHasSearched(false);
      setSearchResults([]);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-neutral-cap/50">
      <Header />
      <ScrollToTop />
      
      <section className="py-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Search Recipes</h1>
            <p className="text-xl mb-8 text-white/90">
              Find your favorite Ethiopian dishes
            </p>
            <div className="mb-4">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {hasSearched && (
            <>
              {searchResults.length === 0 ? (
                <div className="text-center py-16">
                  <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg mb-2">No recipes found</p>
                  <p className="text-gray-500">Try searching with different keywords</p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="text-gray-600">
                      Found <span className="font-semibold text-gray-900">{searchResults.length}</span> recipe{searchResults.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {searchResults.map((recipe) => (
                      <RecipeCard key={recipe.id} recipe={recipe} />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

