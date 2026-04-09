import { Heart, Sparkles, Soup } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import RecipeModal from "./components/RecipeModal";
import Seo from "./components/Seo";
import { useFavorites } from "./hooks/useFavorites";
import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import { getMealById } from "./services/mealDb";
import type { MealDetail } from "./types/meal";
import "./styles/app.scss";

function App() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const [selectedMealId, setSelectedMealId] = useState<string | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<MealDetail | null>(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedMealId) {
      setSelectedMeal(null);
      setDetailsError(null);
      return;
    }

    const controller = new AbortController();

    const loadMeal = async () => {
      setIsDetailsLoading(true);
      setDetailsError(null);

      try {
        const meal = await getMealById(selectedMealId, controller.signal);

        if (!meal) {
          throw new Error("Recipe not found.");
        }

        setSelectedMeal(meal);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setDetailsError(
          error instanceof Error ? error.message : "Failed to load recipe.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsDetailsLoading(false);
        }
      }
    };

    void loadMeal();

    return () => controller.abort();
  }, [selectedMealId]);

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--ink-900)]">
      <Seo
        description="Harvest Table helps you find recipes by name and category, save favorite dishes, and discover fresh meal ideas for any occasion."
        keywords="Harvest Table, recipes, recipe search, meal ideas, cooking website, favorite recipes"
        title="Recipes and Meal Ideas"
      />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-8 pt-5 sm:px-6 lg:px-8">
        <header className="glass-panel flex flex-col gap-5 rounded-[2rem] px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ink-600)]">
              <Soup className="h-4 w-4 text-[var(--accent-500)]" />
              Recipe Portfolio
            </div>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--ink-950)] sm:text-5xl">
                  Harvest Table
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--ink-600)] sm:text-base">
                  A recipe portfolio project built with React, TailwindCSS, and
                  Sass. Data comes from the public TheMealDB API with no custom
                  backend.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-[1.5rem] bg-[var(--ink-950)] px-4 py-3 text-white shadow-lg shadow-[var(--shadow-color)]">
                <Heart className="h-5 w-5 text-[var(--accent-300)]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/60">
                    Favorites
                  </p>
                  <p className="text-lg font-semibold">
                    {favoriteIds.length} saved meals
                  </p>
                </div>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-3">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-pill ${isActive ? "nav-pill-active" : ""}`
              }
            >
              <Sparkles className="h-4 w-4" />
              Discover
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `nav-pill ${isActive ? "nav-pill-active" : ""}`
              }
            >
              <Heart className="h-4 w-4" />
              Favorites
            </NavLink>
          </nav>
        </header>

        <main className="mt-6 flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  favoriteIds={favoriteIds}
                  onOpenRecipe={setSelectedMealId}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <FavoritesPage
                  favoriteIds={favoriteIds}
                  onOpenRecipe={setSelectedMealId}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
          </Routes>
        </main>

        <footer className="mt-6 rounded-[1.75rem] border border-white/60 bg-white/70 px-5 py-4 text-sm text-[var(--ink-600)] backdrop-blur sm:px-6">
          Ready for deployment on Vercel or GitHub Pages. Data source:{" "}
          <a
            className="font-semibold text-[var(--ink-950)] underline decoration-[var(--accent-300)] underline-offset-4"
            href="https://www.themealdb.com/api.php"
            target="_blank"
            rel="noreferrer"
          >
            TheMealDB API
          </a>
          .
        </footer>
      </div>

      <RecipeModal
        error={detailsError}
        isFavorite={selectedMeal ? isFavorite(selectedMeal.idMeal) : false}
        isLoading={isDetailsLoading}
        meal={selectedMeal}
        onClose={() => setSelectedMealId(null)}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}

export default App;
