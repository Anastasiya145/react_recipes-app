import { Clock, Flame, Globe2, Star } from "lucide-react";
import type { RecipeDetailViewModel } from "../../types/catalog";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { PageBackButton } from "../shared/PageBlocks";
import { getDifficultyStars, parseInstructionContent } from "./page-utils";

interface RecipeDetailPageProps {
  recipe: RecipeDetailViewModel | null;
  isLoading: boolean;
  errorMessage: string | null;
  onBackHome: () => void;
}

export function RecipeDetailPage({
  recipe,
  isLoading,
  errorMessage,
  onBackHome,
}: RecipeDetailPageProps) {
  const instructionContent = recipe
    ? parseInstructionContent(recipe.instructions ?? "")
    : { description: "", steps: [] as string[] };
  const difficultyStars = recipe?.difficulty
    ? getDifficultyStars(recipe.difficulty)
    : 0;

  return (
    <main className="pb-20 pt-28">
      <section className="mx-auto max-w-6xl px-6">
        <PageBackButton label="Back to recipes" onClick={onBackHome} />

        {isLoading ? (
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="h-[460px] rounded-[2rem] bg-white/70 animate-pulse" />
            <div className="h-[460px] rounded-[2rem] bg-white/70 animate-pulse" />
          </div>
        ) : errorMessage ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 px-8 py-12 text-red-700">
            {errorMessage}
          </div>
        ) : recipe ? (
          <section className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm">
            <div className="relative aspect-[16/10] overflow-hidden">
              <ImageWithFallback
                src={recipe.image}
                alt={recipe.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-gray-900 shadow-sm">
                {recipe.category}
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="max-w-3xl text-4xl font-bold text-white md:text-5xl">
                  {recipe.title}
                </h1>
              </div>
            </div>

            <div className="p-8 md:p-10">
              <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-stone-600">
                {recipe.time ? (
                  <span className="inline-flex items-center gap-3 rounded-full border border-stone-200 bg-stone-50 px-4 py-2.5 shadow-sm">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                      <Clock className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="font-medium text-stone-900">Время:</span>{" "}
                      {recipe.time}
                    </span>
                  </span>
                ) : null}
                {recipe.difficulty ? (
                  <span className="inline-flex items-center gap-3 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 shadow-sm">
                    <span className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: difficultyStars }).map(
                        (_, index) => (
                          <Star
                            key={`${recipe.id}-difficulty-star-${index + 1}`}
                            className="h-4 w-4 fill-current"
                          />
                        ),
                      )}
                    </span>
                    <span>
                      <span className="font-medium text-stone-900">
                        Сложность:
                      </span>{" "}
                      {recipe.difficulty}
                    </span>
                  </span>
                ) : null}
                {recipe.area ? (
                  <span className="inline-flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50 px-4 py-2.5 shadow-sm">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sky-700">
                      <Globe2 className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="font-medium text-stone-900">Кухня:</span>{" "}
                      {recipe.area}
                    </span>
                  </span>
                ) : null}
                {recipe.sourceUrl ? (
                  <a
                    href={recipe.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 font-medium text-emerald-800 shadow-sm transition-colors hover:text-emerald-600"
                  >
                    <Flame className="h-4 w-4" />
                    Original source
                  </a>
                ) : null}
              </div>

              {recipe.tags.length > 0 ? (
                <div className="mb-8 flex flex-wrap gap-3">
                  {recipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <h2 className="mb-4 text-2xl font-bold">Ingredients</h2>
                  <div className="space-y-1">
                    {recipe.ingredients.map((ingredient) => (
                      <div
                        key={`${ingredient.name}-${ingredient.measure}`}
                        className="flex items-start justify-between gap-4 border-b border-stone-200/80 py-3"
                      >
                        <span className="font-medium text-gray-900">
                          {ingredient.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {ingredient.measure}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {recipe.instructions ? (
                  <div>
                    <h2 className="mb-4 text-2xl font-bold">Instructions</h2>
                    {instructionContent.description ? (
                      <p className="mb-6 text-lg leading-8 text-muted-foreground">
                        {instructionContent.description}
                      </p>
                    ) : null}
                    <ol className="space-y-4">
                      {instructionContent.steps.map((step, index) => (
                        <li
                          key={`${recipe.id}-step-${index + 1}`}
                          className="flex gap-4 border-b border-stone-200/80 pb-4"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
                            {index + 1}
                          </span>
                          <p className="pt-1 text-base leading-7 text-stone-700">
                            {step.replace(/^\d+\.\s*/, "")}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}
      </section>
    </main>
  );
}
