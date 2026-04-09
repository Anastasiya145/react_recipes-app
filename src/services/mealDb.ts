import type { MealCategory, MealDetail, MealSummary } from "../types/meal";

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(
    /\/$/,
    "",
  ) || "/api";

async function request<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, { signal });

  if (!response.ok) {
    throw new Error(
      "The local recipe API is unavailable. Start the Node.js server and PostgreSQL.",
    );
  }

  return (await response.json()) as T;
}

export async function getCategories(
  signal?: AbortSignal,
): Promise<MealCategory[]> {
  const data = await request<{ categories: MealCategory[] }>(
    "/categories",
    signal,
  );

  return data.categories ?? [];
}

export async function searchMeals(
  query: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }

  const data = await request<{ meals: MealSummary[] | null }>(
    `/meals?search=${encodeURIComponent(normalizedQuery)}`,
    signal,
  );

  return data.meals ?? [];
}

export async function getMealsByCategory(
  category: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const data = await request<{ meals: MealSummary[] | null }>(
    `/meals?category=${encodeURIComponent(category)}`,
    signal,
  );

  return data.meals ?? [];
}

export async function getMealById(
  mealId: string,
  signal?: AbortSignal,
): Promise<MealDetail | null> {
  const data = await request<{ meal: MealDetail | null }>(
    `/meals/${encodeURIComponent(mealId)}`,
    signal,
  );

  return data.meal ?? null;
}

export async function getRandomMeal(
  signal?: AbortSignal,
): Promise<MealDetail | null> {
  const data = await request<{ meal: MealDetail | null }>(
    "/meals/random",
    signal,
  );

  return data.meal ?? null;
}
