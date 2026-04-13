import { useEffect, useMemo, useState } from "react";
import {
  type ApiCategory,
  type ApiMeal,
  type ApiMealDetail,
  type AppRoute,
  type CategoryDetailViewModel,
  getCategoryArtwork,
  getRecipeArtwork,
  heroImage,
  type RecipeDetailViewModel,
  type RecipeViewModel,
  type VisibleCategory,
} from "./types/catalog";
import { categoryVisuals } from "./types/category-theme";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import {
  CategoriesPage,
  CategoryPage,
  HomePage,
  NotFoundPage,
  PopularPage,
  RecipeDetailPage,
  SharePage,
} from "./components/pages/AppPages";

function getCurrentPath() {
  return window.location.pathname || "/";
}

function parseRoute(pathname: string): AppRoute {
  const recipeMatch = pathname.match(/^\/recipes\/([^/]+)$/);

  if (recipeMatch) {
    return { page: "recipe", recipeId: decodeURIComponent(recipeMatch[1]) };
  }

  const categoryMatch = pathname.match(/^\/categories\/([^/]+)$/);

  if (categoryMatch) {
    return {
      page: "category",
      categoryId: decodeURIComponent(categoryMatch[1]),
    };
  }

  if (pathname === "/popular") {
    return { page: "popular" };
  }

  if (pathname === "/categories") {
    return { page: "categories" };
  }

  if (pathname === "/share") {
    return { page: "share" };
  }

  if (pathname === "/") {
    return { page: "home" };
  }

  return { page: "not-found" };
}

function extractTags(value: string | null | undefined) {
  return value
    ? value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];
}

function extractIngredients(meal: ApiMealDetail) {
  const ingredients: Array<{ name: string; measure: string }> = [];

  for (let index = 1; index <= 20; index += 1) {
    const name = meal[`strIngredient${index}`]?.trim();
    const measure = meal[`strMeasure${index}`]?.trim() ?? "";

    if (name) {
      ingredients.push({ name, measure });
    }
  }

  return ingredients;
}

function hasImage(value: string | null | undefined) {
  return Boolean(value?.trim());
}

function normalizeCategory(category: ApiCategory): ApiCategory {
  return {
    ...category,
    strCategoryThumb: hasImage(category.strCategoryThumb)
      ? category.strCategoryThumb
      : getCategoryArtwork(category.strCategory),
  };
}

function toRecipeViewModel(meal: ApiMeal): RecipeViewModel {
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: hasImage(meal.strMealThumb)
      ? meal.strMealThumb
      : getRecipeArtwork(meal.strMeal, meal.strCategory),
    category: meal.strCategory,
  };
}

function toRecipeDetailViewModel(meal: ApiMealDetail): RecipeDetailViewModel {
  const tags = extractTags(meal.strTags);
  const ingredients = extractIngredients(meal);

  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: hasImage(meal.strMealThumb)
      ? meal.strMealThumb
      : getRecipeArtwork(meal.strMeal, meal.strCategory),
    category: meal.strCategory,
    area: meal.strArea ?? undefined,
    instructions: meal.strInstructions ?? undefined,
    ingredients,
    tags,
    sourceUrl: meal.strSource ?? null,
    youtubeUrl: meal.strYoutube ?? null,
  };
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function navLinkClass(isActive: boolean) {
  return `rounded-full px-4 py-2 text-sm font-medium transition-all ${
    isActive
      ? "bg-orange-100 text-primary shadow-sm"
      : "text-gray-700 hover:bg-stone-100 hover:text-primary"
  }`;
}

export default function AppShell() {
  const [pathname, setPathname] = useState(() => getCurrentPath());
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [recipes, setRecipes] = useState<RecipeViewModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedRecipe, setSelectedRecipe] =
    useState<RecipeDetailViewModel | null>(null);
  const [isRecipeLoading, setIsRecipeLoading] = useState(false);
  const [recipeErrorMessage, setRecipeErrorMessage] = useState<string | null>(
    null,
  );
  const [selectedCategoryDetail, setSelectedCategoryDetail] =
    useState<CategoryDetailViewModel | null>(null);
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [categoryErrorMessage, setCategoryErrorMessage] = useState<
    string | null
  >(null);

  const route = useMemo(() => parseRoute(pathname), [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(getCurrentPath());
      window.scrollTo({ top: 0, behavior: "auto" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function loadCategories() {
      try {
        const data = await fetchJson<{ categories: ApiCategory[] }>(
          "/api/categories",
        );

        if (!isCancelled) {
          setCategories(data.categories.map(normalizeCategory));
        }
      } catch (error) {
        if (!isCancelled) {
          console.error(error);
        }
      }
    }

    loadCategories();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function loadMeals() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const query = new URLSearchParams();

        if (selectedCategory !== "All") {
          query.set("category", selectedCategory);
        }

        if (searchQuery.trim()) {
          query.set("search", searchQuery.trim());
        }

        const data = await fetchJson<{ meals: ApiMeal[] }>(
          `/api/meals${query.toString() ? `?${query.toString()}` : ""}`,
        );

        if (!isCancelled) {
          setRecipes(data.meals.map(toRecipeViewModel));
        }
      } catch (error) {
        if (!isCancelled) {
          console.error(error);
          setErrorMessage("Unable to load recipes from the server.");
          setRecipes([]);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadMeals();

    return () => {
      isCancelled = true;
    };
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    if (route.page !== "recipe") {
      setSelectedRecipe(null);
      setRecipeErrorMessage(null);
      setIsRecipeLoading(false);
      return;
    }

    const recipeId = route.recipeId;
    let isCancelled = false;

    async function loadRecipe() {
      setIsRecipeLoading(true);
      setRecipeErrorMessage(null);

      try {
        const data = await fetchJson<{ meal: ApiMealDetail }>(
          `/api/meals/${recipeId}`,
        );

        if (!isCancelled) {
          setSelectedRecipe(toRecipeDetailViewModel(data.meal));
        }
      } catch (error) {
        if (!isCancelled) {
          console.error(error);
          setRecipeErrorMessage("Unable to load this recipe.");
          setSelectedRecipe(null);
        }
      } finally {
        if (!isCancelled) {
          setIsRecipeLoading(false);
        }
      }
    }

    loadRecipe();

    return () => {
      isCancelled = true;
    };
  }, [route]);

  useEffect(() => {
    if (route.page !== "category") {
      setSelectedCategoryDetail(null);
      setCategoryErrorMessage(null);
      setIsCategoryLoading(false);
      return;
    }

    const categoryId = route.categoryId;
    let isCancelled = false;

    async function loadCategoryDetail() {
      setIsCategoryLoading(true);
      setCategoryErrorMessage(null);

      try {
        const data = await fetchJson<{
          category: ApiCategory;
          meals: ApiMeal[];
        }>(`/api/categories/${categoryId}`);

        if (!isCancelled) {
          setSelectedCategoryDetail({
            category: normalizeCategory(data.category),
            meals: data.meals.map(toRecipeViewModel),
          });
        }
      } catch (error) {
        if (!isCancelled) {
          console.error(error);
          setCategoryErrorMessage("Unable to load this category.");
          setSelectedCategoryDetail(null);
        }
      } finally {
        if (!isCancelled) {
          setIsCategoryLoading(false);
        }
      }
    }

    loadCategoryDetail();

    return () => {
      isCancelled = true;
    };
  }, [route]);

  const visibleCategories = useMemo<VisibleCategory[]>(
    () => [
      { name: "All", ...(categoryVisuals.All ?? categoryVisuals.All) },
      ...categories.map((category) => ({
        id: category.idCategory,
        name: category.strCategory,
        description: category.strCategoryDescription ?? "",
        image: category.strCategoryThumb ?? heroImage,
        ...(categoryVisuals[category.strCategory] ?? {
          icon: "🍴",
          color: "bg-stone-100 text-stone-700 hover:bg-stone-200",
        }),
      })),
    ],
    [categories],
  );

  const popularRecipes = useMemo(() => recipes, [recipes]);

  function resetCatalogFilters() {
    setSelectedCategory("All");
    setSearchQuery("");
  }

  function navigateTo(path: string, options?: { resetFilters?: boolean }) {
    if (options?.resetFilters) {
      resetCatalogFilters();
    }

    if (path === pathname) {
      return;
    }

    window.history.pushState({}, "", path);
    setPathname(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleBackHome() {
    navigateTo("/");
  }

  function handleOpenRecipe(recipeId: string) {
    navigateTo(`/recipes/${encodeURIComponent(recipeId)}`);
  }

  function handleOpenCategory(categoryId: string) {
    navigateTo(`/categories/${encodeURIComponent(categoryId)}`);
  }

  function renderPageContent() {
    if (route.page === "recipe") {
      return (
        <RecipeDetailPage
          recipe={selectedRecipe}
          isLoading={isRecipeLoading}
          errorMessage={recipeErrorMessage}
          onBackHome={handleBackHome}
        />
      );
    }

    if (route.page === "popular") {
      return (
        <PopularPage
          recipes={popularRecipes}
          isLoading={isLoading}
          errorMessage={errorMessage}
          onOpenRecipe={handleOpenRecipe}
        />
      );
    }

    if (route.page === "categories") {
      return (
        <CategoriesPage
          categories={categories}
          onOpenCategory={handleOpenCategory}
        />
      );
    }

    if (route.page === "category") {
      return (
        <CategoryPage
          detail={selectedCategoryDetail}
          isLoading={isCategoryLoading}
          errorMessage={categoryErrorMessage}
          onBackToCategories={() =>
            navigateTo("/categories", { resetFilters: true })
          }
          onOpenRecipe={handleOpenRecipe}
        />
      );
    }

    if (route.page === "share") {
      return <SharePage />;
    }

    if (route.page === "not-found") {
      return (
        <NotFoundPage
          onBackHome={handleBackHome}
          onBrowseCategories={() =>
            navigateTo("/categories", { resetFilters: true })
          }
        />
      );
    }

    return (
      <HomePage
        recipes={recipes}
        categories={categories}
        visibleCategories={visibleCategories}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        onOpenRecipe={handleOpenRecipe}
        onNavigate={navigateTo}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader
        currentPage={route.page}
        onBackHome={handleBackHome}
        onNavigate={navigateTo}
        navLinkClass={navLinkClass}
      />

      {renderPageContent()}

      <SiteFooter
        categories={categories}
        onOpenCategory={handleOpenCategory}
        onNavigate={navigateTo}
      />
    </div>
  );
}
