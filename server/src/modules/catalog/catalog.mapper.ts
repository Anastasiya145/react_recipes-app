export interface CategoryRecord {
  id: string;
  name: string;
  description: string;
  thumbnail_url: string;
}

export interface MealSummaryRecord {
  id: string;
  name: string;
  thumbnail_url: string;
  area: string | null;
  instructions: string;
  tags: string[];
  youtube_url: string | null;
  source_url: string | null;
  category_name: string;
}

export interface IngredientRecord {
  name: string;
  measure: string;
  sort_order: number;
}

export interface MealDetailRecord extends MealSummaryRecord {
  ingredients: IngredientRecord[];
}

export function mapCategory(category: CategoryRecord) {
  return {
    idCategory: category.id,
    strCategory: category.name,
    strCategoryDescription: category.description,
    strCategoryThumb: category.thumbnail_url,
  };
}

export function mapMealSummary(meal: MealSummaryRecord) {
  return {
    idMeal: meal.id,
    strMeal: meal.name,
    strMealThumb: meal.thumbnail_url,
    strCategory: meal.category_name,
    strArea: meal.area,
    strInstructions: meal.instructions,
    strTags: meal.tags.join(","),
    strYoutube: meal.youtube_url,
    strSource: meal.source_url,
  };
}

export function mapMealDetail(meal: MealDetailRecord) {
  const base = {
    idMeal: meal.id,
    strMeal: meal.name,
    strMealThumb: meal.thumbnail_url,
    strCategory: meal.category_name,
    strArea: meal.area,
    strInstructions: meal.instructions,
    strTags: meal.tags.join(","),
    strYoutube: meal.youtube_url,
    strSource: meal.source_url,
  } as Record<string, string | null | undefined>;

  meal.ingredients.forEach((ingredient, index) => {
    const position = index + 1;
    base[`strIngredient${position}`] = ingredient.name;
    base[`strMeasure${position}`] = ingredient.measure;
  });

  return base;
}
