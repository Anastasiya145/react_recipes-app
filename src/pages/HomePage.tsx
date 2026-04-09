import { Search, Sparkles, WandSparkles } from "lucide-react";
import { useDeferredValue, useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import {
  getCategories,
  getMealsByCategory,
  getRandomMeal,
  searchMeals,
} from "../services/mealDb";
import type { MealCategory, MealDetail, MealSummary } from "../types/meal";

interface HomePageProps {
  favoriteIds: string[];
  onOpenRecipe: (mealId: string) => void;
  onToggleFavorite: (mealId: string) => void;
}

function HomePage({
  favoriteIds,
  onOpenRecipe,
  onToggleFavorite,
}: HomePageProps) {
  const [categories, setCategories] = useState<MealCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState("Seafood");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim());
  const [meals, setMeals] = useState<MealSummary[]>([]);
  const [spotlight, setSpotlight] = useState<MealDetail | null>(null);
  const [isSpotlightLoading, setIsSpotlightLoading] = useState(true);
  const [isMealsLoading, setIsMealsLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadCategories = async () => {
      try {
        const nextCategories = await getCategories(controller.signal);
        setCategories(nextCategories);

        if (
          !nextCategories.some((item) => item.strCategory === activeCategory)
        ) {
          setActiveCategory(nextCategories[0]?.strCategory || "Seafood");
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setPageError(
            error instanceof Error
              ? error.message
              : "Failed to load categories.",
          );
        }
      }
    };

    void loadCategories();

    return () => controller.abort();
  }, [activeCategory]);

  useEffect(() => {
    const controller = new AbortController();

    const loadSpotlight = async () => {
      setIsSpotlightLoading(true);

      try {
        const randomMeal = await getRandomMeal(controller.signal);
        setSpotlight(randomMeal);
      } catch (error) {
        if (!controller.signal.aborted) {
          setPageError(
            error instanceof Error
              ? error.message
              : "Failed to load a random recipe.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSpotlightLoading(false);
        }
      }
    };

    void loadSpotlight();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      const loadMeals = async () => {
        setIsMealsLoading(true);
        setPageError(null);

        try {
          const nextMeals = deferredQuery
            ? await searchMeals(deferredQuery, controller.signal)
            : await getMealsByCategory(activeCategory, controller.signal);

          setMeals(nextMeals);
        } catch (error) {
          if (!controller.signal.aborted) {
            setPageError(
              error instanceof Error
                ? error.message
                : "Failed to load recipes.",
            );
          }
        } finally {
          if (!controller.signal.aborted) {
            setIsMealsLoading(false);
          }
        }
      };

      void loadMeals();
    }, 250);

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [activeCategory, deferredQuery]);

  const refreshSpotlight = async () => {
    setIsSpotlightLoading(true);
    setPageError(null);

    try {
      const randomMeal = await getRandomMeal();
      setSpotlight(randomMeal);
    } catch (error) {
      setPageError(
        error instanceof Error
          ? error.message
          : "Failed to refresh the random recipe.",
      );
    } finally {
      setIsSpotlightLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="hero-panel overflow-hidden rounded-[2rem] px-5 py-6 sm:px-7 sm:py-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-600)]">
            <Sparkles className="h-4 w-4 text-[var(--accent-500)]" />
            Curated meal ideas
          </div>

          <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[0.95] tracking-[-0.045em] text-[var(--ink-950)] sm:text-6xl">
            Find the right recipe for the mood, the season, and the table.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--ink-700)] sm:text-base">
            Search meals by name, switch categories, and collect your favorite
            recipes in one personal shortlist. No backend, just React and a
            public API.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-[1fr_auto]">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ink-500)]" />
              <input
                className="w-full rounded-[1.3rem] border border-white/70 bg-white/85 py-4 pl-12 pr-4 text-sm text-[var(--ink-900)] shadow-lg shadow-[var(--shadow-color)] outline-none ring-0 placeholder:text-[var(--ink-400)] focus:border-[var(--accent-300)]"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="For example, pasta, chicken, salmon..."
                type="search"
                value={query}
              />
            </label>
            <button
              className="inline-flex items-center justify-center gap-2 rounded-[1.3rem] bg-[var(--ink-950)] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[var(--ink-800)]"
              onClick={refreshSpotlight}
              type="button"
            >
              <WandSparkles className="h-4 w-4" />
              Random recipe
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="stat-card">
              <p className="stat-value">{categories.length || "..."}</p>
              <p className="stat-label">categories</p>
            </div>
            <div className="stat-card">
              <p className="stat-value">{meals.length}</p>
              <p className="stat-label">meals shown</p>
            </div>
            <div className="stat-card">
              <p className="stat-value">{favoriteIds.length}</p>
              <p className="stat-label">saved</p>
            </div>
          </div>
        </div>

        <aside className="glass-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-500)]">
            In the spotlight
          </p>

          {isSpotlightLoading ? (
            <div className="mt-5 space-y-4">
              <div className="h-64 animate-pulse rounded-[1.6rem] bg-[var(--sand-200)]" />
              <div className="h-6 w-2/3 animate-pulse rounded-full bg-[var(--sand-200)]" />
              <div className="h-4 w-1/2 animate-pulse rounded-full bg-[var(--sand-200)]" />
            </div>
          ) : null}

          {!isSpotlightLoading && spotlight ? (
            <>
              <div className="mt-5 overflow-hidden rounded-[1.6rem]">
                <img
                  alt={spotlight.strMeal}
                  className="h-72 w-full object-cover"
                  src={spotlight.strMealThumb}
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[var(--ink-700)]">
                {spotlight.strCategory ? (
                  <span className="rounded-full bg-[var(--accent-100)] px-3 py-1">
                    {spotlight.strCategory}
                  </span>
                ) : null}
                {spotlight.strArea ? (
                  <span className="rounded-full bg-[var(--sand-200)] px-3 py-1">
                    {spotlight.strArea}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-4 font-display text-3xl leading-tight text-[var(--ink-950)]">
                {spotlight.strMeal}
              </h3>
              <p className="mt-3 line-clamp-4 text-sm leading-7 text-[var(--ink-600)]">
                {spotlight.strInstructions}
              </p>
              <button
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--accent-500)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-600)]"
                onClick={() => onOpenRecipe(spotlight.idMeal)}
                type="button"
              >
                View recipe
              </button>
            </>
          ) : null}
        </aside>
      </section>

      <section className="glass-panel rounded-[2rem] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-500)]">
              Categories
            </p>
            <h3 className="mt-2 font-display text-3xl text-[var(--ink-950)]">
              {deferredQuery
                ? `Results for "${deferredQuery}"`
                : activeCategory}
            </h3>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--ink-600)]">
            Switch between cuisines or type your own query. When search is
            active, the category works as a starting point, but results are
            matched by meal name.
          </p>
        </div>

        <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              className={`category-chip ${
                activeCategory === category.strCategory
                  ? "category-chip-active"
                  : ""
              }`}
              key={category.idCategory}
              onClick={() => setActiveCategory(category.strCategory)}
              type="button"
            >
              {category.strCategory}
            </button>
          ))}
        </div>

        {pageError ? (
          <div className="mt-5 rounded-[1.5rem] border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700">
            {pageError}
          </div>
        ) : null}

        {isMealsLoading ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                className="h-[27rem] animate-pulse rounded-[1.75rem] bg-[var(--sand-200)]"
                key={index}
              />
            ))}
          </div>
        ) : null}

        {!isMealsLoading && meals.length === 0 ? (
          <div className="mt-6 rounded-[1.75rem] border border-dashed border-[var(--sand-300)] bg-[var(--sand-100)] px-5 py-12 text-center">
            <p className="font-display text-3xl text-[var(--ink-900)]">
              Nothing found
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[var(--ink-600)]">
              Try a different query or go back to browsing categories. For
              example: `beef`, `salad`, `cake`.
            </p>
          </div>
        ) : null}

        {!isMealsLoading && meals.length > 0 ? (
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
    </div>
  );
}

export default HomePage;
