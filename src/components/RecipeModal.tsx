import { ExternalLink, Heart, Play, X } from "lucide-react";
import { useEffect } from "react";
import { extractMealIngredients, type MealDetail } from "../types/meal";

interface RecipeModalProps {
  error: string | null;
  isFavorite: boolean;
  isLoading: boolean;
  meal: MealDetail | null;
  onClose: () => void;
  onToggleFavorite: (mealId: string) => void;
}

function RecipeModal({
  error,
  isFavorite,
  isLoading,
  meal,
  onClose,
  onToggleFavorite,
}: RecipeModalProps) {
  useEffect(() => {
    if (!meal && !isLoading && !error) {
      return undefined;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [error, isLoading, meal, onClose]);

  if (!meal && !isLoading && !error) {
    return null;
  }

  const ingredients = meal ? extractMealIngredients(meal) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(17,24,39,0.45)] p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="modal-panel w-full max-w-5xl overflow-hidden rounded-t-[2rem] bg-[var(--panel)] shadow-2xl shadow-[var(--shadow-color)] sm:rounded-[2rem]">
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-500)]">
              Recipe details
            </p>
            <h2 className="mt-1 font-display text-3xl text-[var(--ink-950)]">
              {meal?.strMeal || "Loading..."}
            </h2>
          </div>
          <button
            aria-label="Close"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[var(--ink-700)] transition hover:bg-[var(--sand-100)]"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isLoading ? (
          <div className="grid gap-6 px-5 py-8 sm:px-7 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="h-80 animate-pulse rounded-[1.75rem] bg-[var(--sand-200)]" />
            <div className="space-y-4">
              <div className="h-8 w-2/3 animate-pulse rounded-full bg-[var(--sand-200)]" />
              <div className="h-4 w-1/2 animate-pulse rounded-full bg-[var(--sand-200)]" />
              <div className="h-32 animate-pulse rounded-[1.5rem] bg-[var(--sand-200)]" />
              <div className="h-40 animate-pulse rounded-[1.5rem] bg-[var(--sand-200)]" />
            </div>
          </div>
        ) : null}

        {!isLoading && error ? (
          <div className="px-5 py-10 sm:px-7">
            <div className="rounded-[1.5rem] border border-rose-200 bg-rose-50 px-5 py-4 text-rose-700">
              {error}
            </div>
          </div>
        ) : null}

        {!isLoading && !error && meal ? (
          <div className="grid gap-6 px-5 py-6 sm:px-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-8">
            <div>
              <div className="relative overflow-hidden rounded-[1.75rem]">
                <img
                  alt={meal.strMeal}
                  className="h-full max-h-[32rem] w-full object-cover"
                  src={meal.strMealThumb}
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-black/80 via-black/10 to-transparent px-5 pb-5 pt-12 text-white">
                  {meal.strCategory ? (
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
                      {meal.strCategory}
                    </span>
                  ) : null}
                  {meal.strArea ? (
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
                      {meal.strArea}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-3">
                <button
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isFavorite
                      ? "bg-[var(--accent-500)] text-white"
                      : "bg-[var(--sand-100)] text-[var(--ink-800)] hover:bg-[var(--sand-200)]"
                  }`}
                  onClick={() => onToggleFavorite(meal.idMeal)}
                  type="button"
                >
                  <Heart
                    className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`}
                  />
                  {isFavorite ? "Saved" : "Save"}
                </button>
                {meal.strYoutube ? (
                  <a
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-950)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--ink-800)]"
                    href={meal.strYoutube}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Play className="h-4 w-4" />
                    Video
                  </a>
                ) : null}
                {meal.strSource ? (
                  <a
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[var(--ink-800)] transition hover:border-[var(--accent-200)] hover:text-[var(--accent-500)]"
                    href={meal.strSource}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Source
                  </a>
                ) : null}
              </div>

              <section className="rounded-[1.5rem] bg-[var(--sand-100)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-500)]">
                  Ingredients
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ingredients.map((item) => (
                    <div
                      className="rounded-[1.1rem] bg-white px-4 py-3 shadow-sm shadow-[var(--shadow-color)]"
                      key={`${item.ingredient}-${item.measure}`}
                    >
                      <p className="font-semibold text-[var(--ink-900)]">
                        {item.ingredient}
                      </p>
                      <p className="mt-1 text-sm text-[var(--ink-600)]">
                        {item.measure}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[1.5rem] border border-black/5 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink-500)]">
                  Instructions
                </p>
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[var(--ink-700)]">
                  {meal.strInstructions}
                </p>
              </section>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default RecipeModal;
