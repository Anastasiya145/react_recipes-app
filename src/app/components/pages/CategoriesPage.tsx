import { motion } from "motion/react";
import { Layers3 } from "lucide-react";
import type { ApiCategory } from "../../types/catalog";
import { heroImage } from "../../types/catalog";
import { categoryVisuals } from "../../types/category-theme";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { PageBadge } from "../shared/PageBlocks";

interface CategoriesPageProps {
  categories: ApiCategory[];
  onOpenCategory: (categoryId: string) => void;
}

export function CategoriesPage({
  categories,
  onOpenCategory,
}: CategoriesPageProps) {
  return (
    <main className="pb-20 pt-28">
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <PageBadge className="mb-5 bg-amber-100 text-amber-700">
            <Layers3 className="h-4 w-4" />
            <span>Browse by category</span>
          </PageBadge>
          <h1 className="mb-4 text-5xl font-bold">Recipe categories</h1>
          <p className="text-lg leading-8 text-muted-foreground">
            Open a category to see a focused list of recipes without extra UI
            noise.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => {
            const visual =
              categoryVisuals[category.strCategory] ?? categoryVisuals.All;

            return (
              <motion.button
                key={category.idCategory}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenCategory(category.idCategory)}
                className="overflow-hidden rounded-[2rem] border border-border bg-white text-left shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={category.strCategoryThumb ?? heroImage}
                    alt={category.strCategory}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-gray-900">
                    <span className="mr-2">{visual.icon}</span>
                    <span>{category.strCategory}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="mb-3 text-2xl font-bold">
                    {category.strCategory}
                  </h2>
                  {category.strCategoryDescription ? (
                    <p className="mb-6 line-clamp-3 text-muted-foreground">
                      {category.strCategoryDescription}
                    </p>
                  ) : null}
                  <span className="font-medium text-primary">
                    Open category →
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
