import type { MealCategory, MealDetail, MealSummary } from '../types/meal'

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1'

async function request<T>(endpoint: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/${endpoint}`, { signal })

  if (!response.ok) {
    throw new Error('Сервис рецептов временно недоступен.')
  }

  return (await response.json()) as T
}

export async function getCategories(signal?: AbortSignal): Promise<MealCategory[]> {
  const data = await request<{ categories: MealCategory[] }>('categories.php', signal)
  return data.categories ?? []
}

export async function searchMeals(
  query: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const normalizedQuery = query.trim()

  if (!normalizedQuery) {
    return []
  }

  const data = await request<{ meals: MealSummary[] | null }>(
    `search.php?s=${encodeURIComponent(normalizedQuery)}`,
    signal,
  )

  return data.meals ?? []
}

export async function getMealsByCategory(
  category: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const data = await request<{ meals: MealSummary[] | null }>(
    `filter.php?c=${encodeURIComponent(category)}`,
    signal,
  )

  return data.meals ?? []
}

export async function getMealById(
  mealId: string,
  signal?: AbortSignal,
): Promise<MealDetail | null> {
  const data = await request<{ meals: MealDetail[] | null }>(
    `lookup.php?i=${encodeURIComponent(mealId)}`,
    signal,
  )

  return data.meals?.[0] ?? null
}

export async function getRandomMeal(signal?: AbortSignal): Promise<MealDetail | null> {
  const data = await request<{ meals: MealDetail[] | null }>('random.php', signal)
  return data.meals?.[0] ?? null
}