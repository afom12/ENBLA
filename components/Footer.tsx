import Link from 'next/link';
import { ChefHat, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ኢ</span>
              </div>
              <h3 className="text-2xl font-bold">Ethiopian Recipes</h3>
            </div>
            <p className="text-white/90 mb-4">
              Preserving and sharing the rich culinary heritage of Ethiopia. Discover authentic flavors and traditional cooking methods passed down through generations.
            </p>
            <div className="flex gap-3 mb-4">
              <div className="w-10 h-10 bg-accent-base/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent-base/30 transition-colors cursor-pointer">
                <span className="text-white font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-accent-base/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent-base/30 transition-colors cursor-pointer">
                <span className="text-white font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-accent-base/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent-base/30 transition-colors cursor-pointer">
                <span className="text-white font-bold">in</span>
              </div>
              <div className="w-10 h-10 bg-accent-base/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-accent-base/30 transition-colors cursor-pointer">
                <span className="text-white font-bold">ig</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@ethiopianrecipes.com</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/90">
              <li><Link href="/recipes" className="hover:text-white transition-colors">All Recipes</Link></li>
              <li><Link href="/categories" className="hover:text-white transition-colors">Categories</Link></li>
              <li><Link href="/search" className="hover:text-white transition-colors">Search</Link></li>
              <li><Link href="/recipes" className="hover:text-white transition-colors">Featured</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Categories</h3>
            <ul className="space-y-2 text-white/90">
              <li><Link href="/recipes?category=Main Course" className="hover:text-white transition-colors">Main Course</Link></li>
              <li><Link href="/recipes?category=Vegetarian" className="hover:text-white transition-colors">Vegetarian</Link></li>
              <li><Link href="/recipes?category=Bread" className="hover:text-white transition-colors">Bread</Link></li>
              <li><Link href="/recipes?category=Side Dish" className="hover:text-white transition-colors">Side Dish</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/80">
          <p>&copy; 2025 Ethiopian Recipes. All rights reserved.</p>
          <p className="mt-2 text-sm">Made with ❤️ for Ethiopian food lovers worldwide</p>
        </div>
      </div>
    </footer>
  );
}


