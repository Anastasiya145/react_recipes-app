import { motion } from "motion/react";
import { ChefHat } from "lucide-react";
import type { AppRoute } from "../types/catalog";

interface SiteHeaderProps {
  currentPage: AppRoute["page"];
  onBackHome: () => void;
  onNavigate: (path: string, options?: { resetFilters?: boolean }) => void;
  navLinkClass: (isActive: boolean) => string;
}

export function SiteHeader({
  currentPage,
  onBackHome,
  onNavigate,
  navLinkClass,
}: SiteHeaderProps) {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-orange-600">
            <ChefHat className="h-6 w-6 text-white" />
          </div>
          <button
            onClick={onBackHome}
            className="bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-xl font-semibold text-transparent"
          >
            Harvest Table
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-6"
        >
          <button
            onClick={() => onNavigate("/popular", { resetFilters: true })}
            className={navLinkClass(currentPage === "popular")}
          >
            Popular
          </button>
          <button
            onClick={() => onNavigate("/categories", { resetFilters: true })}
            className={navLinkClass(
              currentPage === "categories" || currentPage === "category",
            )}
          >
            Categories
          </button>
        </motion.div>
      </div>
    </nav>
  );
}
