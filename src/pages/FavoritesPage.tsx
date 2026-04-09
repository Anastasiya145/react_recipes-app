import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import { getMealById } from "../services/mealDb";
import type { MealSummary } from "../types/meal";

interface FavoritesPageProps {
  favoriteIds: string[];
  onOpenRecipe: (mealId: string) => void;
  onToggleFavorite: (mealId: string) => void;
}

function FavoritesPage({
  favoriteIds,
  onOpenRecipe,
  onToggleFavorite,
}: FavoritesPageProps) {
  const [meals, setMeals] = useState<MealSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (favoriteIds.length === 0) {
      setMeals([]);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const loadFavorites = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const favoriteMeals = await Promise.all(
          favoriteIds.map((mealId) => getMealById(mealId, controller.signal)),
        );

        if (!controller.signal.aborted) {
          setMeals(
            favoriteMeals.filter(
              (item): item is NonNullable<typeof item> => item !== null,
            ),
          );
        }
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "Failed to load favorite recipes.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadFavorites();

    return () => controller.abort();
  }, [favoriteIds]);

  if (favoriteIds.length === 0) {
    return (
      <section className="glass-panel rounded-[2rem] px-5 py-16 text-center sm:px-6">
        <div className="mx-auto flex max-w-xl flex-col items-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-100)] text-[var(--accent-600)]">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-display text-4xl text-[var(--ink-950)]">
            Nothing saved yet
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--ink-600)] sm:text-base">
            Add a few recipes from the main catalog and this page will become
            your personal collection of ideas for dinner, brunch, or a festive
            table.
          </p>
          <Link
            className="mt-8 inline-flex items-center rounded-full bg-[var(--ink-950)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--ink-800)]"
            to="/"
          >
            Back to catalog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="glass-panel rounded-[2rem] px-5 py-5 sm:px-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-500)]">
            Saved recipes
          </p>
          <h2 className="mt-2 font-display text-4xl text-[var(--ink-950)]">
            Favorites
          </h2>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-[var(--ink-600)]">
          All meals you marked are collected here. The list is stored in
          localStorage, so it stays available after the page reloads.
        </p>
      </div>

      {error ? (
        <div className="mt-5 rounded-[1.5rem] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      {isLoading ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: favoriteIds.length }, (_, index) => (
            <div
              className="h-[27rem] animate-pulse rounded-[1.75rem] bg-[var(--sand-200)]"
              key={index}
            />
          ))}
        </div>
      ) : null}

      {!isLoading ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {meals.map((meal) => (
            <RecipeCard
              isFavorite={favoriteIds.includes(meal.idMeal)}
              key={meal.idMeal}
              meal={meal}
              onOpen={onOpenRecipe}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default FavoritesPage;
