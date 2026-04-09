import {
  findCategories,
  findMealById,
  findMeals,
  findRandomMeal,
} from "./catalog.repository";
import { mapCategory, mapMealDetail, mapMealSummary } from "./catalog.mapper";

export async function getCatalogCategories() {
  const categories = await findCategories();
  return categories.map(mapCategory);
}

export async function getCatalogMeals(search?: string, category?: string) {
  const meals = await findMeals({ category, search });
  return meals.map(mapMealSummary);
}

export async function getCatalogMealById(mealId: string) {
  const meal = await findMealById(mealId);
  return meal ? mapMealDetail(meal) : null;
}

export async function getCatalogRandomMeal() {
  const meal = await findRandomMeal();
  return meal ? mapMealDetail(meal) : null;
}
