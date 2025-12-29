'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <button
      onClick={handlePrint}
      className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-all duration-200 hover:scale-105 active:scale-95"
      aria-label="Print recipe"
    >
      <Printer className="w-4 h-4" />
      <span className="text-sm font-medium">Print Recipe</span>
    </button>
  );
}


