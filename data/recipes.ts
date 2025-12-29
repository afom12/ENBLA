export interface Recipe {
  id: string;
  name: string;
  nameAmharic: string;
  description: string;
  image: string;
  category: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
  instructions: string[];
  tags: string[];
  featured?: boolean;
}

export const recipes: Recipe[] = [
  {
    id: '1',
    name: 'Doro Wat',
    nameAmharic: 'ዶሮ ወጥ',
    description: 'Ethiopia\'s most famous dish - spicy chicken stew with hard-boiled eggs, traditionally served with injera.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
    category: 'Main Course',
    prepTime: 30,
    cookTime: 90,
    servings: 6,
    difficulty: 'Medium',
    ingredients: [
      '2 lbs chicken, cut into pieces',
      '4 large onions, finely chopped',
      '1/2 cup berbere spice',
      '1/4 cup niter kibbeh (spiced butter)',
      '4 hard-boiled eggs',
      '1/4 cup red wine',
      '2 tbsp garlic, minced',
      '1 tbsp ginger, minced',
      '1 tsp cardamom',
      '1 tsp fenugreek',
      'Salt to taste',
      'Water as needed'
    ],
    instructions: [
      'Heat niter kibbeh in a large pot over medium heat.',
      'Add onions and cook until golden brown, about 20 minutes.',
      'Add garlic, ginger, and spices. Cook for 5 minutes.',
      'Add berbere and cook for 10 minutes, stirring frequently.',
      'Add chicken pieces and brown on all sides.',
      'Add wine and enough water to cover the chicken.',
      'Simmer for 45-60 minutes until chicken is tender.',
      'Add hard-boiled eggs and cook for 10 more minutes.',
      'Adjust seasoning and serve hot with injera.'
    ],
    tags: ['spicy', 'traditional', 'festive'],
    featured: true
  },
  {
    id: '2',
    name: 'Injera',
    nameAmharic: 'እንጀራ',
    description: 'Traditional Ethiopian sourdough flatbread made from teff flour, served with every meal.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop',
    category: 'Bread',
    prepTime: 1440,
    cookTime: 5,
    servings: 8,
    difficulty: 'Hard',
    ingredients: [
      '2 cups teff flour',
      '3 cups warm water',
      '1/4 tsp active dry yeast',
      'Pinch of salt'
    ],
    instructions: [
      'Mix teff flour with warm water in a large bowl.',
      'Add yeast and mix well. Cover and let ferment for 2-3 days.',
      'The batter should be bubbly and have a sour smell.',
      'Add salt and thin with water to pancake batter consistency.',
      'Heat a large non-stick pan or mitad over medium heat.',
      'Pour batter in a circular motion, starting from the outside.',
      'Cover and cook for 2-3 minutes until holes form.',
      'Remove carefully and let cool. Serve with stews.'
    ],
    tags: ['staple', 'fermented', 'traditional'],
    featured: true
  },
  {
    id: '3',
    name: 'Tibs',
    nameAmharic: 'ጥብስ',
    description: 'Sautéed meat dish with onions, peppers, and spices - a popular Ethiopian favorite.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop',
    category: 'Main Course',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: 'Easy',
    ingredients: [
      '1.5 lbs beef or lamb, cut into cubes',
      '2 large onions, sliced',
      '2 jalapeños, sliced',
      '2 tbsp niter kibbeh',
      '2 cloves garlic, minced',
      '1 tsp rosemary',
      '1 tsp thyme',
      'Salt and pepper to taste',
      'Fresh herbs for garnish'
    ],
    instructions: [
      'Heat niter kibbeh in a large pan over high heat.',
      'Add meat and sear on all sides until browned.',
      'Add onions and cook until translucent.',
      'Add garlic, jalapeños, and spices.',
      'Cook for 5-7 minutes until vegetables are tender.',
      'Season with salt and pepper.',
      'Garnish with fresh herbs and serve hot.'
    ],
    tags: ['quick', 'popular', 'spicy'],
    featured: true
  },
  {
    id: '4',
    name: 'Shiro Wat',
    nameAmharic: 'ሽሮ ወጥ',
    description: 'Creamy chickpea flour stew, a vegetarian favorite in Ethiopian cuisine.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop',
    category: 'Vegetarian',
    prepTime: 10,
    cookTime: 30,
    servings: 6,
    difficulty: 'Easy',
    ingredients: [
      '1 cup shiro powder (chickpea flour)',
      '2 large onions, finely chopped',
      '3 tbsp niter kibbeh',
      '2 tbsp berbere',
      '4 cloves garlic, minced',
      '1 tbsp ginger, minced',
      '4 cups water',
      'Salt to taste'
    ],
    instructions: [
      'Heat niter kibbeh in a pot over medium heat.',
      'Add onions and cook until golden brown.',
      'Add garlic, ginger, and berbere. Cook for 5 minutes.',
      'Gradually whisk in shiro powder.',
      'Add water slowly while whisking to avoid lumps.',
      'Simmer for 20-25 minutes, stirring frequently.',
      'Season with salt and serve hot with injera.'
    ],
    tags: ['vegetarian', 'comfort food', 'traditional'],
    featured: false
  },
  {
    id: '5',
    name: 'Kitfo',
    nameAmharic: 'ክትፎ',
    description: 'Traditional Ethiopian raw minced beef dish, seasoned with mitmita and niter kibbeh.',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&h=600&fit=crop',
    category: 'Main Course',
    prepTime: 20,
    cookTime: 0,
    servings: 4,
    difficulty: 'Medium',
    ingredients: [
      '1.5 lbs lean beef, minced very fine',
      '1/4 cup niter kibbeh, melted',
      '2 tbsp mitmita (chili powder)',
      '1 tsp cardamom powder',
      '1 tsp black pepper',
      'Salt to taste',
      'Fresh cheese (ayib) for serving',
      'Collard greens (gomen) for serving'
    ],
    instructions: [
      'Ensure beef is very fresh and minced extremely fine.',
      'Warm niter kibbeh slightly (not hot).',
      'Mix mitmita, cardamom, black pepper, and salt.',
      'Combine spiced butter with minced beef.',
      'Mix thoroughly until well incorporated.',
      'Serve immediately with fresh cheese and collard greens.',
      'Can be lightly cooked if preferred (leb leb).'
    ],
    tags: ['raw', 'traditional', 'festive'],
    featured: false
  },
  {
    id: '6',
    name: 'Misir Wat',
    nameAmharic: 'ምስር ወጥ',
    description: 'Spicy red lentil stew, a staple vegetarian dish in Ethiopian cuisine.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop',
    category: 'Vegetarian',
    prepTime: 15,
    cookTime: 45,
    servings: 6,
    difficulty: 'Easy',
    ingredients: [
      '2 cups red lentils',
      '2 large onions, finely chopped',
      '3 tbsp berbere',
      '1/4 cup niter kibbeh',
      '4 cloves garlic, minced',
      '1 tbsp ginger, minced',
      '4 cups water',
      'Salt to taste'
    ],
    instructions: [
      'Rinse lentils and set aside.',
      'Heat niter kibbeh in a pot over medium heat.',
      'Add onions and cook until golden brown.',
      'Add garlic, ginger, and berbere. Cook for 5 minutes.',
      'Add lentils and water. Bring to a boil.',
      'Reduce heat and simmer for 30-40 minutes.',
      'Stir occasionally and add water if needed.',
      'Season with salt and serve hot with injera.'
    ],
    tags: ['vegetarian', 'lentils', 'spicy'],
    featured: false
  },
  {
    id: '7',
    name: 'Gomen Wat',
    nameAmharic: 'ጎመን ወጥ',
    description: 'Collard greens cooked with spices, a healthy and flavorful side dish.',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800&h=600&fit=crop',
    category: 'Side Dish',
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: 'Easy',
    ingredients: [
      '2 bunches collard greens, chopped',
      '1 large onion, chopped',
      '3 tbsp niter kibbeh',
      '2 cloves garlic, minced',
      '1 jalapeño, minced',
      '1 tsp ginger, minced',
      '1/2 tsp turmeric',
      'Salt to taste',
      'Lemon juice'
    ],
    instructions: [
      'Wash and chop collard greens finely.',
      'Heat niter kibbeh in a large pan.',
      'Add onion and cook until soft.',
      'Add garlic, ginger, and jalapeño. Cook for 2 minutes.',
      'Add collard greens and turmeric.',
      'Cook for 15-20 minutes until tender.',
      'Season with salt and lemon juice.',
      'Serve hot as a side dish.'
    ],
    tags: ['vegetarian', 'healthy', 'side dish'],
    featured: false
  },
  {
    id: '8',
    name: 'Atkilt Wat',
    nameAmharic: 'አትክልት ወጥ',
    description: 'Mixed vegetable stew with cabbage, carrots, and potatoes in a mild turmeric sauce.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    category: 'Vegetarian',
    prepTime: 20,
    cookTime: 30,
    servings: 6,
    difficulty: 'Easy',
    ingredients: [
      '1 small cabbage, chopped',
      '3 carrots, sliced',
      '3 potatoes, cubed',
      '1 large onion, chopped',
      '3 tbsp niter kibbeh',
      '2 cloves garlic, minced',
      '1 tsp turmeric',
      '1 tsp cumin',
      'Salt to taste',
      'Water as needed'
    ],
    instructions: [
      'Heat niter kibbeh in a large pot.',
      'Add onion and cook until translucent.',
      'Add garlic and spices. Cook for 2 minutes.',
      'Add potatoes and carrots. Cook for 5 minutes.',
      'Add cabbage and enough water to cover.',
      'Simmer for 20-25 minutes until vegetables are tender.',
      'Season with salt and serve hot.'
    ],
    tags: ['vegetarian', 'mild', 'comfort food'],
    featured: false
  }
];

export const categories = [
  'All',
  'Main Course',
  'Vegetarian',
  'Bread',
  'Side Dish'
];

export const getRecipeById = (id: string): Recipe | undefined => {
  return recipes.find(recipe => recipe.id === id);
};

export const getRecipesByCategory = (category: string): Recipe[] => {
  if (category === 'All') return recipes;
  return recipes.filter(recipe => recipe.category === category);
};

export const searchRecipes = (query: string): Recipe[] => {
  const lowerQuery = query.toLowerCase();
  return recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(lowerQuery) ||
    recipe.nameAmharic.includes(lowerQuery) ||
    recipe.description.toLowerCase().includes(lowerQuery) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};


