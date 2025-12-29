'use client';

import Link from 'next/link';
import { Search, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">ኢ</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">Ethiopian Recipes</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
              Home
            </Link>
            <Link href="/recipes" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
              All Recipes
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
              Categories
            </Link>
            <Link href="/saved" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
              Saved
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/search" className="p-2 text-gray-700 hover:text-primary-500 transition-colors">
              <Search className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-primary-500 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
                Home
              </Link>
              <Link href="/recipes" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
                All Recipes
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
                Categories
              </Link>
              <Link href="/saved" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
                Saved
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

