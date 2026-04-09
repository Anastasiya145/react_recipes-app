export interface CatalogCategorySeed {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
}

export interface CatalogMealSeed {
  id: string;
  name: string;
  thumbnailUrl: string;
  categoryId: string;
  area: string;
  instructions: string;
  tags: string[];
  youtubeUrl: string | null;
  sourceUrl: string | null;
  ingredients: Array<{ name: string; measure: string }>;
}

function createThumb(label: string, background: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${background}" />
          <stop offset="100%" stop-color="#1f1a17" />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg)" rx="32" />
      <circle cx="520" cy="96" r="72" fill="rgba(255,255,255,0.14)" />
      <circle cx="126" cy="390" r="92" fill="rgba(255,255,255,0.1)" />
      <text x="52" y="248" fill="#fffaf3" font-family="Georgia, serif" font-size="42" font-weight="700">${label}</text>
      <text x="52" y="292" fill="rgba(255,250,243,0.82)" font-family="Arial, sans-serif" font-size="22">Harvest Table recipe</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const catalogCategorySeeds: CatalogCategorySeed[] = [
  {
    id: "cat-seafood",
    name: "Seafood",
    description: "Fish, shellfish, and bright coastal meals.",
    thumbnailUrl: createThumb("Seafood", "#2c7da0"),
  },
  {
    id: "cat-chicken",
    name: "Chicken",
    description: "Comforting chicken dishes for lunch and dinner.",
    thumbnailUrl: createThumb("Chicken", "#b5651d"),
  },
  {
    id: "cat-vegetarian",
    name: "Vegetarian",
    description: "Vegetable-forward meals with rich textures and flavor.",
    thumbnailUrl: createThumb("Vegetarian", "#6a994e"),
  },
  {
    id: "cat-beef",
    name: "Beef",
    description: "Hearty beef recipes with bold sauces and spices.",
    thumbnailUrl: createThumb("Beef", "#8d0801"),
  },
  {
    id: "cat-dessert",
    name: "Dessert",
    description: "Sweet finishes, baked favorites, and creamy treats.",
    thumbnailUrl: createThumb("Dessert", "#c77dff"),
  },
];

export const catalogMealSeeds: CatalogMealSeed[] = [
  {
    id: "meal-lemon-herb-salmon",
    name: "Lemon Herb Salmon",
    thumbnailUrl: createThumb("Lemon Herb Salmon", "#3a86ff"),
    categoryId: "cat-seafood",
    area: "Mediterranean",
    instructions:
      "Season the salmon with salt, pepper, and lemon zest. Roast until just tender, then finish with olive oil, parsley, and a squeeze of lemon. Serve with warm potatoes or greens.",
    tags: ["Seafood", "Dinner", "Quick"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Salmon fillet", measure: "2 fillets" },
      { name: "Lemon", measure: "1" },
      { name: "Parsley", measure: "2 tbsp" },
      { name: "Olive oil", measure: "1 tbsp" },
      { name: "Baby potatoes", measure: "300 g" },
    ],
  },
  {
    id: "meal-smoky-chicken-bowl",
    name: "Smoky Chicken Bowl",
    thumbnailUrl: createThumb("Smoky Chicken Bowl", "#ff7b00"),
    categoryId: "cat-chicken",
    area: "American",
    instructions:
      "Rub chicken with smoked paprika and garlic, then pan-sear until golden. Slice and serve over rice with corn, avocado, and a yogurt-lime drizzle.",
    tags: ["Chicken", "Bowl", "Meal Prep"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Chicken breast", measure: "2 pieces" },
      { name: "Smoked paprika", measure: "1 tsp" },
      { name: "Cooked rice", measure: "2 cups" },
      { name: "Corn kernels", measure: "1 cup" },
      { name: "Avocado", measure: "1" },
    ],
  },
  {
    id: "meal-creamy-mushroom-pasta",
    name: "Creamy Mushroom Pasta",
    thumbnailUrl: createThumb("Creamy Mushroom Pasta", "#6a994e"),
    categoryId: "cat-vegetarian",
    area: "Italian",
    instructions:
      "Cook pasta until al dente. Saute mushrooms with garlic and butter, stir in cream and parmesan, then toss with pasta and black pepper.",
    tags: ["Pasta", "Vegetarian", "Comfort Food"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Pasta", measure: "250 g" },
      { name: "Mushrooms", measure: "300 g" },
      { name: "Garlic", measure: "2 cloves" },
      { name: "Cream", measure: "200 ml" },
      { name: "Parmesan", measure: "50 g" },
    ],
  },
  {
    id: "meal-garlic-beef-stir-fry",
    name: "Garlic Beef Stir-Fry",
    thumbnailUrl: createThumb("Garlic Beef Stir-Fry", "#9d0208"),
    categoryId: "cat-beef",
    area: "Asian Fusion",
    instructions:
      "Sear thin slices of beef over high heat. Add garlic, soy sauce, and honey, then toss with bell peppers until glossy and just crisp.",
    tags: ["Beef", "Stir-Fry", "Weeknight"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Beef sirloin", measure: "300 g" },
      { name: "Garlic", measure: "3 cloves" },
      { name: "Soy sauce", measure: "2 tbsp" },
      { name: "Honey", measure: "1 tbsp" },
      { name: "Bell peppers", measure: "2" },
    ],
  },
  {
    id: "meal-berry-yogurt-parfait",
    name: "Berry Yogurt Parfait",
    thumbnailUrl: createThumb("Berry Yogurt Parfait", "#c77dff"),
    categoryId: "cat-dessert",
    area: "French",
    instructions:
      "Layer Greek yogurt with berries, granola, and honey. Chill for a few minutes and finish with fresh mint before serving.",
    tags: ["Dessert", "Breakfast", "No Bake"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Greek yogurt", measure: "2 cups" },
      { name: "Mixed berries", measure: "1.5 cups" },
      { name: "Granola", measure: "1 cup" },
      { name: "Honey", measure: "2 tbsp" },
      { name: "Mint", measure: "A few leaves" },
    ],
  },
  {
    id: "meal-roasted-tomato-soup",
    name: "Roasted Tomato Soup",
    thumbnailUrl: createThumb("Roasted Tomato Soup", "#d00000"),
    categoryId: "cat-vegetarian",
    area: "European",
    instructions:
      "Roast tomatoes, onion, and garlic until caramelized. Blend with stock and basil, then simmer briefly and serve with toasted bread.",
    tags: ["Soup", "Vegetarian", "Cozy"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Tomatoes", measure: "700 g" },
      { name: "Onion", measure: "1" },
      { name: "Garlic", measure: "4 cloves" },
      { name: "Vegetable stock", measure: "500 ml" },
      { name: "Basil", measure: "1 handful" },
    ],
  },
  {
    id: "meal-honey-garlic-shrimp",
    name: "Honey Garlic Shrimp",
    thumbnailUrl: createThumb("Honey Garlic Shrimp", "#118ab2"),
    categoryId: "cat-seafood",
    area: "Asian",
    instructions:
      "Saute shrimp quickly in a hot pan, then glaze with garlic, soy sauce, honey, and lime. Serve immediately over rice or noodles.",
    tags: ["Shrimp", "Seafood", "Fast"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Shrimp", measure: "400 g" },
      { name: "Garlic", measure: "3 cloves" },
      { name: "Honey", measure: "2 tbsp" },
      { name: "Soy sauce", measure: "2 tbsp" },
      { name: "Lime", measure: "1" },
    ],
  },
  {
    id: "meal-herb-roast-chicken",
    name: "Herb Roast Chicken",
    thumbnailUrl: createThumb("Herb Roast Chicken", "#a47148"),
    categoryId: "cat-chicken",
    area: "European",
    instructions:
      "Coat the chicken with butter, garlic, rosemary, and thyme. Roast until crisp-skinned and juicy, then rest before carving.",
    tags: ["Chicken", "Roast", "Family Dinner"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Whole chicken", measure: "1.4 kg" },
      { name: "Butter", measure: "50 g" },
      { name: "Rosemary", measure: "2 sprigs" },
      { name: "Thyme", measure: "4 sprigs" },
      { name: "Garlic", measure: "1 bulb" },
    ],
  },
];
