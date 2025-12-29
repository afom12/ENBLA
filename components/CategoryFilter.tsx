'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { categories } from '@/data/recipes';

export default function CategoryFilter() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'All';

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => {
        const isActive = category === selectedCategory;
        return (
          <Link
            key={category}
            href={`/recipes?category=${encodeURIComponent(category)}`}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
              isActive
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-neutral-gill shadow-md'
            }`}
          >
            {category}
          </Link>
        );
      })}
    </div>
  );
}

