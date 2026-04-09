export interface MealCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface MealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  strTags?: string | null;
  strYoutube?: string | null;
  strSource?: string | null;
}

export type MealDetail = MealSummary &
  Record<string, string | null | undefined>;

export interface IngredientMeasure {
  ingredient: string;
  measure: string;
}

export function extractMealIngredients(meal: MealDetail): IngredientMeasure[] {
  return Array.from({ length: 20 }, (_, index) => index + 1)
    .map((position) => {
      const ingredient = meal[`strIngredient${position}`]?.trim();
      const measure = meal[`strMeasure${position}`]?.trim();

      if (!ingredient) {
        return null;
      }

      return {
        ingredient,
        measure: measure || "To taste",
      };
    })
    .filter((item): item is IngredientMeasure => item !== null);
}
