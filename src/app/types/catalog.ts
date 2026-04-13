export interface ApiCategory {
  idCategory: string;
  strCategory: string;
  strCategoryDescription?: string;
  strCategoryThumb?: string;
}

export interface ApiMeal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string | null;
  strInstructions?: string;
  strTags: string | null;
  strYoutube?: string | null;
  strSource?: string | null;
}

export interface ApiMealDetail extends ApiMeal {
  [key: string]: string | null | undefined;
}

export interface RecipeViewModel {
  id: string;
  title: string;
  image: string;
  time?: string;
  difficulty?: string;
  likes?: number;
  category: string;
}

export interface RecipeDetailViewModel extends RecipeViewModel {
  area?: string;
  instructions?: string;
  ingredients: Array<{ name: string; measure: string }>;
  tags: string[];
  sourceUrl: string | null;
  youtubeUrl: string | null;
}

export interface CategoryDetailViewModel {
  category: ApiCategory;
  meals: RecipeViewModel[];
}

export type AppRoute =
  | { page: "home" }
  | { page: "popular" }
  | { page: "categories" }
  | { page: "category"; categoryId: string }
  | { page: "share" }
  | { page: "recipe"; recipeId: string }
  | { page: "not-found" };

export interface VisibleCategory {
  id?: string;
  name: string;
  description?: string;
  image?: string;
  icon: string;
  color: string;
}

function buildStockPhotoUrl(
  width: number,
  height: number,
  tags: string[],
  lock: number,
) {
  return `https://loremflickr.com/${width}/${height}/${tags
    .map((tag) => encodeURIComponent(tag))
    .join(",")}?lock=${lock}`;
}

const categoryImageTags: Record<string, { tags: string[]; lock: number }> = {
  All: { tags: ["food", "table", "kitchen"], lock: 1101 },
  Breakfast: { tags: ["breakfast", "pancakes", "coffee"], lock: 1102 },
  Seafood: { tags: ["seafood", "fish", "dinner"], lock: 1103 },
  Chicken: { tags: ["chicken", "roast", "meal"], lock: 1104 },
  Vegetarian: { tags: ["vegetarian", "salad", "vegetables"], lock: 1105 },
  Beef: { tags: ["beef", "steak", "dinner"], lock: 1106 },
  Dessert: { tags: ["dessert", "cake", "bakery"], lock: 1107 },
};

const recipeImageTags: Record<string, { tags: string[]; lock: number }> = {
  "Lemon Herb Salmon": { tags: ["salmon", "lemon", "seafood"], lock: 2101 },
  "Smoky Chicken Bowl": { tags: ["chicken", "bowl", "rice"], lock: 2102 },
  "Creamy Mushroom Pasta": {
    tags: ["pasta", "mushroom", "italian"],
    lock: 2103,
  },
  "Garlic Beef Stir-Fry": { tags: ["beef", "stirfry", "dinner"], lock: 2104 },
  "Berry Yogurt Parfait": {
    tags: ["parfait", "berries", "dessert"],
    lock: 2105,
  },
  "Roasted Tomato Soup": { tags: ["tomato", "soup", "bowl"], lock: 2106 },
  "Honey Garlic Shrimp": { tags: ["shrimp", "garlic", "seafood"], lock: 2107 },
  "Herb Roast Chicken": { tags: ["roast", "chicken", "herbs"], lock: 2108 },
  "Сливовый пирог из New York Times": {
    tags: ["plum", "cake", "dessert"],
    lock: 2201,
  },
  "Тонкие блины на молоке": {
    tags: ["thin", "crepes", "plate"],
    lock: 2242,
  },
  "Начинка для пирога с голубикой": {
    tags: ["blueberry", "pie", "dessert"],
    lock: 2203,
  },
  "Мафины с беконом и сыром": {
    tags: ["savory", "muffin", "cheese"],
    lock: 2244,
  },
  "Домашний борщ": {
    tags: ["borscht", "ukrainian", "soup"],
    lock: 2245,
  },
};

export function getCategoryArtwork(categoryName: string) {
  const config = categoryImageTags[categoryName] ?? categoryImageTags.All;
  return buildStockPhotoUrl(1600, 1100, config.tags, config.lock);
}

export function getRecipeArtwork(recipeTitle: string, categoryName: string) {
  const specificConfig = recipeImageTags[recipeTitle];

  if (specificConfig) {
    return buildStockPhotoUrl(
      1600,
      1100,
      specificConfig.tags,
      specificConfig.lock,
    );
  }

  const categoryConfig =
    categoryImageTags[categoryName] ?? categoryImageTags.All;
  return buildStockPhotoUrl(
    1600,
    1100,
    categoryConfig.tags,
    categoryConfig.lock + 500,
  );
}

export const heroImage = buildStockPhotoUrl(
  2000,
  1200,
  ["food", "table", "kitchen", "recipe"],
  3101,
);
