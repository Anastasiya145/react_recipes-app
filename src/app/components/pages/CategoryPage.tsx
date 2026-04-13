import type { CategoryDetailViewModel } from "../../types/catalog";
import { heroImage } from "../../types/catalog";
import { categoryVisuals } from "../../types/category-theme";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { RecipeGrid } from "../RecipeGrid";
import { PageBackButton, StatCard } from "../shared/PageBlocks";

interface CategoryPageProps {
  detail: CategoryDetailViewModel | null;
  isLoading: boolean;
  errorMessage: string | null;
  onBackToCategories: () => void;
  onOpenRecipe: (recipeId: string) => void;
}

export function CategoryPage({
  detail,
  isLoading,
  errorMessage,
  onBackToCategories,
  onOpenRecipe,
}: CategoryPageProps) {
  return (
    <main className="pb-20 pt-28">
      <section className="mx-auto max-w-7xl px-6">
        <PageBackButton
          label="Back to categories"
          onClick={onBackToCategories}
        />

        {isLoading ? (
          <div className="h-[520px] rounded-[2rem] bg-white/70 animate-pulse" />
        ) : errorMessage ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 px-8 py-12 text-red-700">
            {errorMessage}
          </div>
        ) : detail ? (
          <>
            <section className="mb-16 overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm">
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[360px] overflow-hidden">
                  <ImageWithFallback
                    src={detail.category.strCategoryThumb ?? heroImage}
                    alt={detail.category.strCategory}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute left-8 top-8 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-gray-900">
                    {categoryVisuals[detail.category.strCategory]?.icon ?? "🍴"}{" "}
                    {detail.category.strCategory}
                  </div>
                </div>

                <div className="flex flex-col justify-center p-8 lg:p-10">
                  <h1 className="mb-4 text-5xl font-bold">
                    {detail.category.strCategory}
                  </h1>
                  {detail.category.strCategoryDescription ? (
                    <p className="mb-8 text-lg leading-8 text-muted-foreground">
                      {detail.category.strCategoryDescription}
                    </p>
                  ) : null}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <StatCard
                      label="Recipes inside"
                      value={detail.meals.length}
                    />
                    <StatCard label="Page type" value="Category" />
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <h2 className="mb-2 text-4xl font-bold">
                    Recipes in this category
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Click any card to open its full recipe page.
                  </p>
                </div>
              </div>

              <RecipeGrid
                items={detail.meals}
                isLoading={false}
                errorMessage={null}
                emptyMessage="There are no recipes in this category yet."
                onOpenRecipe={onOpenRecipe}
              />
            </section>
          </>
        ) : null}
      </section>
    </main>
  );
}
