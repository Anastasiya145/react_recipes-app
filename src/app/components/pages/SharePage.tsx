import { PenSquare } from "lucide-react";
import { PageBadge } from "../shared/PageBlocks";

export function SharePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-32">
      <section className="rounded-[2rem] border border-border bg-white p-10 shadow-sm">
        <PageBadge className="mb-4 bg-rose-100 text-rose-700">
          <PenSquare className="h-4 w-4" />
          Import recipe
        </PageBadge>
        <h1 className="mb-4 text-5xl font-bold">
          Add a recipe from the internet
        </h1>
        <p className="mb-10 max-w-3xl text-lg leading-8 text-muted-foreground">
          This page is prepared for a future flow where you paste a recipe link,
          AI reads the page, extracts ingredients and steps, and saves a clean
          structured recipe to your database.
        </p>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <form
            className="space-y-6"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Recipe link
              </label>
              <input
                type="url"
                placeholder="https://example.com/recipe"
                className="w-full rounded-2xl border border-border px-4 py-3 outline-none transition-colors focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Notes for AI
              </label>
              <textarea
                rows={6}
                placeholder="Например: переведи на русский, раздели на шаги, сохрани короткое описание."
                className="w-full rounded-2xl border border-border px-4 py-3 outline-none transition-colors focus:border-primary"
              />
            </div>
            <button className="rounded-2xl bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600">
              Analyze and prepare recipe
            </button>
          </form>

          <div className="rounded-[1.75rem] bg-stone-50 p-6">
            <h2 className="mb-4 text-2xl font-bold">Expected result</h2>
            <div className="space-y-4 text-sm leading-7 text-stone-600">
              <p>1. You paste a source link from any recipe website.</p>
              <p>
                2. AI extracts title, ingredients, and clear human-readable
                steps.
              </p>
              <p>
                3. The recipe is converted to your format and saved to the
                database.
              </p>
              <p>4. You review the result before final save.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
