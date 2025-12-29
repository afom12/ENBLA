'use client';

import { Lightbulb, ChefHat, Clock, Flame } from 'lucide-react';

interface RecipeTipsProps {
  recipeName: string;
  category: string;
}

export default function RecipeTips({ recipeName, category }: RecipeTipsProps) {
  const tips: Record<string, string[]> = {
    'Doro Wat': [
      'Marinate the chicken overnight for deeper flavor',
      'Cook the onions slowly until they caramelize - this is key to authentic taste',
      'Add a bit of water if the sauce becomes too thick',
      'Serve with fresh injera for the best experience'
    ],
    'Injera': [
      'Fermentation is crucial - let it ferment for at least 2-3 days',
      'The batter should be thin, like pancake batter',
      'Use a non-stick pan or traditional mitad for best results',
      'Don\'t flip injera - cook only on one side until holes form'
    ],
    'Tibs': [
      'Use high heat for quick searing to lock in juices',
      'Don\'t overcook - meat should be tender, not tough',
      'Add vegetables at the end to keep them crisp',
      'Serve immediately while hot'
    ],
    'Shiro Wat': [
      'Whisk constantly while adding shiro powder to avoid lumps',
      'Cook on low heat for smooth, creamy texture',
      'Add water gradually to reach desired consistency',
      'Stir frequently to prevent sticking'
    ],
    'Kitfo': [
      'Use the freshest, highest quality beef possible',
      'Keep meat cold until ready to serve',
      'Warm niter kibbeh slightly, not hot',
      'Mix gently to avoid overworking the meat'
    ],
    'Misir Wat': [
      'Rinse lentils well before cooking',
      'Don\'t overcook - lentils should hold their shape',
      'Add water gradually as lentils absorb liquid',
      'Stir occasionally to prevent sticking'
    ],
    'Gomen Wat': [
      'Remove tough stems from collard greens',
      'Don\'t overcook - greens should be tender but not mushy',
      'Add lemon juice at the end for brightness',
      'Great served warm or at room temperature'
    ],
    'Atkilt Wat': [
      'Cut vegetables uniformly for even cooking',
      'Add harder vegetables (potatoes, carrots) first',
      'Cook until tender but not mushy',
      'Season well with turmeric for authentic flavor'
    ]
  };

  const generalTips = [
    'Always use fresh ingredients for best flavor',
    'Taste and adjust seasoning as you cook',
    'Traditional Ethiopian cooking takes time - be patient',
    'Serve dishes family-style for authentic experience'
  ];

  const recipeTips = tips[recipeName] || generalTips;

  return (
    <div className="bg-gradient-to-br from-accent-light/30 to-accent-base/20 rounded-2xl p-6 border border-accent-base/30">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-accent-base rounded-full flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Cooking Tips</h3>
      </div>
      <ul className="space-y-3">
        {recipeTips.map((tip, index) => (
          <li key={index} className="flex items-start gap-3 text-gray-700">
            <ChefHat className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}


