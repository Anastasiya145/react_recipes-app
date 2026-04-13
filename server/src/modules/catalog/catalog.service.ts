import {
  findCategoryById,
  findCategories,
  findMealById,
  findMeals,
  findRandomMeal,
} from "./catalog.repository";
import {
  mapCategory,
  mapMealDetail,
  mapMealSummary,
  type CategoryRecord,
  type MealDetailRecord,
  type MealSummaryRecord,
} from "./catalog.mapper";

export async function getCatalogCategories() {
  const categories = (await findCategories()) as unknown as CategoryRecord[];
  return categories.map(mapCategory);
}

export async function getCatalogCategoryById(categoryId: string) {
  const category = (await findCategoryById(
    categoryId,
  )) as CategoryRecord | null;

  if (!category) {
    return null;
  }

  const meals = (await findMeals({
    category: category.name,
  })) as unknown as MealSummaryRecord[];

  return {
    category: mapCategory(category),
    meals: meals.map(mapMealSummary),
  };
}

export async function getCatalogMeals(search?: string, category?: string) {
  const meals = (await findMeals({
    category,
    search,
  })) as unknown as MealSummaryRecord[];
  return meals.map(mapMealSummary);
}

export async function getCatalogMealById(mealId: string) {
  const meal = (await findMealById(mealId)) as MealDetailRecord | null;
  return meal ? mapMealDetail(meal) : null;
}

export async function getCatalogRandomMeal() {
  const meal = (await findRandomMeal()) as MealDetailRecord | null;
  return meal ? mapMealDetail(meal) : null;
}
