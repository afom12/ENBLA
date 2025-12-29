# Ethiopian Food Recipes Website

A beautiful, modern food recipe website dedicated to authentic Ethiopian cuisine. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

✨ **Full-Featured Recipe Website**
- 🏠 Beautiful homepage with hero section and featured recipes
- 📖 Complete recipe listings with categories and filters
- 🔍 Advanced search functionality
- 📝 Detailed recipe pages with ingredients and step-by-step instructions
- 🎨 Modern, responsive UI design
- 📱 Mobile-friendly interface
- 🏷️ Category filtering (Main Course, Vegetarian, Bread, Side Dish)
- ⭐ Featured recipes highlighting
- 🕐 Cooking time and difficulty indicators

## Ethiopian Recipes Included

- **Doro Wat** (ዶሮ ወጥ) - Spicy chicken stew with hard-boiled eggs
- **Injera** (እንጀራ) - Traditional sourdough flatbread
- **Tibs** (ጥብስ) - Sautéed meat with onions and peppers
- **Shiro Wat** (ሽሮ ወጥ) - Creamy chickpea flour stew
- **Kitfo** (ክትፎ) - Traditional raw minced beef
- **Misir Wat** (ምስር ወጥ) - Spicy red lentil stew
- **Gomen Wat** (ጎመን ወጥ) - Collard greens with spices
- **Atkilt Wat** (አትክልት ወጥ) - Mixed vegetable stew

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── recipes/            # Recipe listing page
│   ├── recipe/[id]/        # Individual recipe pages
│   ├── search/             # Search page
│   ├── categories/         # Categories page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── RecipeCard.tsx      # Recipe card component
│   ├── SearchBar.tsx       # Search functionality
│   └── CategoryFilter.tsx  # Category filtering
├── data/
│   └── recipes.ts          # Recipe data and utilities
└── public/                 # Static assets
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Features in Detail

### Homepage
- Hero section with search bar
- Featured recipes showcase
- Why choose us section
- Footer with links

### Recipe Listings
- Grid layout with beautiful recipe cards
- Category filtering
- Search functionality
- Responsive design

### Recipe Details
- Large hero image
- Recipe information (prep time, cook time, servings)
- Ingredients list
- Step-by-step instructions
- Tags and categories

### Search
- Real-time recipe search
- Search by name, description, or tags
- Results display with recipe cards

## Customization

### Adding New Recipes

Edit `data/recipes.ts` and add new recipe objects following the `Recipe` interface:

```typescript
{
  id: 'unique-id',
  name: 'Recipe Name',
  nameAmharic: 'አማርኛ ስም',
  description: 'Recipe description',
  image: 'image-url',
  category: 'Main Course',
  prepTime: 30,
  cookTime: 60,
  servings: 4,
  difficulty: 'Medium',
  ingredients: ['ingredient 1', 'ingredient 2'],
  instructions: ['step 1', 'step 2'],
  tags: ['tag1', 'tag2'],
  featured: false
}
```

### Styling

The project uses Tailwind CSS. Customize colors in `tailwind.config.js`:

```javascript
colors: {
  primary: { /* your colors */ },
  ethiopian: {
    gold: '#f59e0b',
    red: '#dc2626',
    green: '#16a34a',
  }
}
```

## Contributing

Feel free to add more Ethiopian recipes, improve the UI, or add new features!

## License

This project is open source and available for personal and commercial use.

## Acknowledgments

- Ethiopian cuisine and traditional recipes
- Modern web design inspiration from food recipe websites

---

Made with ❤️ for Ethiopian food lovers

