import type { RecipeViewModel } from "../types/catalog";
import { RecipeCard } from "./RecipeCard";

interface RecipeGridProps {
  items: RecipeViewModel[];
  isLoading: boolean;
  errorMessage: string | null;
  emptyMessage: string;
  onOpenRecipe: (recipeId: string) => void;
}

export function RecipeGrid({
  items,
  isLoading,
  errorMessage,
  emptyMessage,
  onOpenRecipe,
}: RecipeGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-[360px] animate-pulse rounded-2xl border border-border bg-white/70"
          />
        ))}
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-5 text-red-700">
        {errorMessage}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-border bg-white px-6 py-12 text-center text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {items.map((recipe, index) => (
        <RecipeCard
          key={recipe.id}
          id={recipe.id}
          title={recipe.title}
          image={recipe.image}
          time={recipe.time}
          difficulty={recipe.difficulty}
          category={recipe.category}
          delay={index * 0.08}
          onClick={() => onOpenRecipe(recipe.id)}
        />
      ))}
    </div>
  );
}
