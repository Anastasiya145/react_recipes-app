import { ChefHat } from "lucide-react";
import type { ApiCategory } from "../types/catalog";

interface SiteFooterProps {
  categories: ApiCategory[];
  onOpenCategory: (categoryId: string) => void;
  onNavigate: (path: string, options?: { resetFilters?: boolean }) => void;
}

export function SiteFooter({
  categories,
  onOpenCategory,
  onNavigate,
}: SiteFooterProps) {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 py-16 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-orange-600">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-semibold">Harvest Table</span>
            </div>
            <p className="text-sm text-gray-400">
              A personal recipe space for saving, reading, and organizing
              dishes.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {categories.slice(0, 4).map((category) => (
                <li key={category.idCategory}>
                  <button
                    onClick={() => onOpenCategory(category.idCategory)}
                    className="transition-colors hover:text-primary"
                  >
                    {category.strCategory}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Pages</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button
                  onClick={() => onNavigate("/popular", { resetFilters: true })}
                  className="transition-colors hover:text-primary"
                >
                  Popular
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onNavigate("/categories", { resetFilters: true })
                  }
                  className="transition-colors hover:text-primary"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("/share", { resetFilters: true })}
                  className="transition-colors hover:text-primary"
                >
                  Import recipe
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Notes</h4>
            <p className="text-sm leading-7 text-gray-400">
              Recipes can be added manually now, and the import page is ready
              for a future AI flow that turns links into structured entries.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-800 pt-8 text-sm text-gray-400">
          <p>© 2026 Harvest Table. Personal recipe archive.</p>
          <div className="flex items-center gap-6">
            <button className="transition-colors hover:text-primary">
              Privacy policy
            </button>
            <button className="transition-colors hover:text-primary">
              Terms of service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
