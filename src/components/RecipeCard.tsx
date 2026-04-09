import { Heart, MapPin, Tags } from "lucide-react";
import type { MealSummary } from "../types/meal";

interface RecipeCardProps {
  isFavorite: boolean;
  meal: MealSummary;
  onOpen: (mealId: string) => void;
  onToggleFavorite: (mealId: string) => void;
}

function RecipeCard({
  isFavorite,
  meal,
  onOpen,
  onToggleFavorite,
}: RecipeCardProps) {
  return (
    <article className="recipe-card group flex h-full flex-col rounded-[1.75rem] border border-white/65 bg-white/80 p-3 shadow-xl shadow-[var(--shadow-color)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <button
        className="relative overflow-hidden rounded-[1.25rem] text-left"
        onClick={() => onOpen(meal.idMeal)}
        type="button"
      >
        <img
          alt={meal.strMeal}
          className="h-60 w-full rounded-[1.25rem] object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          src={meal.strMealThumb}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-4 pb-4 pt-10 text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-white/70">
            Open recipe
          </p>
          <h3 className="mt-2 font-display text-2xl leading-tight">
            {meal.strMeal}
          </h3>
        </div>
      </button>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-[var(--ink-700)]">
          {meal.strCategory ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-100)] px-3 py-1">
              <Tags className="h-3.5 w-3.5" />
              {meal.strCategory}
            </span>
          ) : null}
          {meal.strArea ? (
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--sand-200)] px-3 py-1">
              <MapPin className="h-3.5 w-3.5" />
              {meal.strArea}
            </span>
          ) : null}
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-6 text-[var(--ink-600)]">
          {meal.strInstructions ||
            "A featured meal from the public recipe catalog. Open the card to see ingredients and cooking instructions."}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-950)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--ink-800)]"
            onClick={() => onOpen(meal.idMeal)}
            type="button"
          >
            View
          </button>
          <button
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${
              isFavorite
                ? "border-transparent bg-[var(--accent-500)] text-white"
                : "border-[var(--sand-300)] bg-white text-[var(--ink-700)] hover:border-[var(--accent-200)] hover:text-[var(--accent-500)]"
            }`}
            onClick={() => onToggleFavorite(meal.idMeal)}
            type="button"
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;
