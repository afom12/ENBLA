import Link from 'next/link';
import Header from '@/components/Header';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-cap/50">
      <Header />
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Recipe Not Found</h2>
          <p className="text-gray-600 text-lg mb-8">
            The recipe you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/recipes" className="btn-primary inline-block">
            Browse All Recipes
          </Link>
        </div>
      </div>
    </div>
  );
}

