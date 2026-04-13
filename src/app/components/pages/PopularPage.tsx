import { Flame } from "lucide-react";
import type { RecipeViewModel } from "../../types/catalog";
import { RecipeGrid } from "../RecipeGrid";
import { PageBadge } from "../shared/PageBlocks";

interface PopularPageProps {
  recipes: RecipeViewModel[];
  isLoading: boolean;
  errorMessage: string | null;
  onOpenRecipe: (recipeId: string) => void;
}

export function PopularPage({
  recipes,
  isLoading,
  errorMessage,
  onOpenRecipe,
}: PopularPageProps) {
  return (
    <main className="pb-20 pt-28">
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <PageBadge className="mb-5 bg-orange-100 text-primary">
            <Flame className="h-4 w-4" />
            <span>Recipe collection</span>
          </PageBadge>
          <h1 className="mb-4 text-5xl font-bold">All recipes</h1>
          <p className="text-lg leading-8 text-muted-foreground">
            A simple overview of the recipes currently available from the API.
          </p>
        </div>

        <RecipeGrid
          items={recipes}
          isLoading={isLoading}
          errorMessage={errorMessage}
          emptyMessage="No recipes are available yet."
          onOpenRecipe={onOpenRecipe}
        />
      </section>
    </main>
  );
}
