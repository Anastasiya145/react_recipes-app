import { motion } from "motion/react";
import { Search, TrendingUp } from "lucide-react";
import type {
  ApiCategory,
  RecipeViewModel,
  VisibleCategory,
} from "../../types/catalog";
import { heroImage } from "../../types/catalog";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { RecipeGrid } from "../RecipeGrid";
import { PageBadge } from "../shared/PageBlocks";

interface HomePageProps {
  recipes: RecipeViewModel[];
  categories: ApiCategory[];
  visibleCategories: VisibleCategory[];
  selectedCategory: string;
  searchQuery: string;
  isLoading: boolean;
  errorMessage: string | null;
  onSearchChange: (value: string) => void;
  onSelectCategory: (categoryName: string) => void;
  onOpenRecipe: (recipeId: string) => void;
  onNavigate: (path: string, options?: { resetFilters?: boolean }) => void;
}

export function HomePage({
  recipes,
  categories: _categories,
  visibleCategories,
  selectedCategory,
  searchQuery,
  isLoading,
  errorMessage,
  onSearchChange,
  onSelectCategory,
  onOpenRecipe,
  onNavigate,
}: HomePageProps) {
  return (
    <>
      <section className="relative flex h-[90vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroImage}
            alt="Harvest Table home hero"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-900/50 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {recipes.length ? (
              <PageBadge className="mb-6 border border-white/20 bg-white/10 text-white/90 backdrop-blur-md">
                <TrendingUp className="h-4 w-4" />
                <span>{recipes.length}+ рецептов в личной базе</span>
              </PageBadge>
            ) : null}

            <h1 className="mb-6 text-7xl font-bold leading-tight tracking-tight text-white md:text-8xl">
              Моя домашняя
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                книга рецептов
              </span>
            </h1>
            <p className="mx-auto mb-12 max-w-2xl text-xl leading-relaxed text-white/90">
              Здесь я храню свои рецепты, раскладываю их по категориям и держу
              ингредиенты и шаги в удобном, читаемом виде.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative mx-auto max-w-2xl"
            >
              <div className="relative">
                <Search className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Поиск по рецепту, категории или кухне..."
                  className="w-full rounded-2xl border-2 border-transparent bg-white py-5 pl-14 pr-6 text-lg shadow-2xl transition-all focus:border-primary focus:outline-none"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-10 top-8 h-40 w-40 rounded-full bg-orange-300 blur-3xl" />
          <div className="absolute bottom-0 right-10 h-52 w-52 rounded-full bg-amber-300 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="mx-auto max-w-4xl">
            <PageBadge className="mb-6 bg-orange-100 text-primary">
              <span>✨</span>
              <span>Идея проекта</span>
            </PageBadge>

            <h2 className="mb-6 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
              Спокойное личное пространство для моих рецептов
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">
              Идея сайта в том, чтобы хранить свои рецепты вручную или добавлять
              ссылку из интернета, а потом превращать ее в понятный рецепт для
              моей базы.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("/popular", { resetFilters: true })}
                className="rounded-full bg-gradient-to-r from-primary to-orange-600 px-8 py-4 font-medium text-white shadow-lg transition-all hover:shadow-xl"
              >
                Открыть рецепты
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate("/share", { resetFilters: true })}
                className="rounded-full border-2 border-gray-200 bg-white px-8 py-4 font-medium text-gray-800 shadow-lg transition-all hover:shadow-xl"
              >
                Импорт по ссылке
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-bold">Категории</h2>
          </div>

          <div className="scrollbar-hide flex items-center gap-3 overflow-x-auto pb-2">
            {visibleCategories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectCategory(category.name)}
                className={`whitespace-nowrap rounded-full px-5 py-3 text-sm font-medium transition-all ${
                  selectedCategory === category.name
                    ? "bg-primary text-white shadow-lg"
                    : category.color
                }`}
              >
                <span className="mr-2 text-lg">{category.icon}</span>
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-5xl font-bold">
              {selectedCategory === "All" ? "Мои рецепты" : selectedCategory}
            </h2>
            <button
              onClick={() => onNavigate("/popular", { resetFilters: true })}
              className="group inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium text-primary transition-all hover:bg-orange-50 hover:text-orange-600 hover:shadow-sm"
            >
              <span>Смотреть все</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
          <p className="text-lg text-muted-foreground">
            {selectedCategory === "All"
              ? "Личный каталог рецептов с понятными шагами, ингредиентами и местом для будущего импорта по ссылке."
              : `${recipes.length} рецептов в этой категории`}
          </p>
        </div>

        <RecipeGrid
          items={recipes}
          isLoading={isLoading}
          errorMessage={errorMessage}
          emptyMessage="No recipes matched your filters."
          onOpenRecipe={onOpenRecipe}
        />
      </section>
    </>
  );
}
