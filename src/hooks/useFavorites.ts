import { useEffect, useState } from 'react'

const FAVORITES_STORAGE_KEY = 'harvest-table-favorites'

function readFavorites(): string[] {
  const savedValue = localStorage.getItem(FAVORITES_STORAGE_KEY)

  if (!savedValue) {
    return []
  }

  try {
    const parsedValue = JSON.parse(savedValue)
    return Array.isArray(parsedValue) ? parsedValue.filter(Boolean) : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(readFavorites)

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds))
  }, [favoriteIds])

  const toggleFavorite = (mealId: string) => {
    setFavoriteIds((currentValue) => {
      if (currentValue.includes(mealId)) {
        return currentValue.filter((value) => value !== mealId)
      }

      return [mealId, ...currentValue]
    })
  }

  const isFavorite = (mealId: string) => favoriteIds.includes(mealId)

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
  }
}