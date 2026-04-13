import { Sparkles } from "lucide-react";
import { heroImage } from "../../types/catalog";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { PageBadge } from "../shared/PageBlocks";

interface NotFoundPageProps {
  onBackHome: () => void;
  onBrowseCategories: () => void;
}

export function NotFoundPage({
  onBackHome,
  onBrowseCategories,
}: NotFoundPageProps) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl items-center px-6 pb-20 pt-32">
      <section className="grid w-full gap-8 overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center p-10 lg:p-12">
          <PageBadge className="mb-4 w-fit bg-stone-100 text-stone-700">
            <Sparkles className="h-4 w-4" />
            Lost in the kitchen
          </PageBadge>
          <h1 className="mb-4 text-5xl font-bold">Page not found</h1>
          <p className="mb-8 max-w-xl text-lg leading-8 text-muted-foreground">
            This route does not exist in the current front-end map. Use the
            navigation to go back to the catalog or jump into a category page.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onBackHome}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
            >
              Back home
            </button>
            <button
              onClick={onBrowseCategories}
              className="rounded-full border border-border bg-white px-6 py-3 text-sm font-medium text-gray-800 transition-colors hover:text-primary"
            >
              Browse categories
            </button>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden bg-stone-50">
          <ImageWithFallback
            src={heroImage}
            alt="Kitchen counter with plated food"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
        </div>
      </section>
    </main>
  );
}
