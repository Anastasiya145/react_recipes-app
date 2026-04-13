import { pool } from "../../db/pool";
import { catalogCategorySeeds, catalogMealSeeds } from "./catalog.seed";

interface ListMealsOptions {
  category?: string;
  search?: string;
}

const databaseFallbackErrorCodes = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "3D000",
  "42P01",
]);

let hasLoggedFallbackNotice = false;

function logFallbackNotice(error: unknown) {
  if (hasLoggedFallbackNotice) {
    return;
  }

  hasLoggedFallbackNotice = true;
  console.warn(
    "PostgreSQL is unavailable. Harvest Table API is serving catalog seed data.",
    error,
  );
}

function collectErrorCodes(error: unknown): string[] {
  if (!error || typeof error !== "object") {
    return [];
  }

  const candidate = error as {
    code?: string;
    errors?: Array<{ code?: string }>;
  };

  const codes = new Set<string>();

  if (candidate.code) {
    codes.add(candidate.code);
  }

  for (const nestedError of candidate.errors ?? []) {
    if (nestedError?.code) {
      codes.add(nestedError.code);
    }
  }

  return Array.from(codes);
}

function shouldUseFallback(error: unknown) {
  return collectErrorCodes(error).some((code) =>
    databaseFallbackErrorCodes.has(code),
  );
}

async function withCatalogFallback<T>(
  dbLoader: () => Promise<T>,
  fallbackLoader: () => T,
): Promise<T> {
  try {
    return await dbLoader();
  } catch (error) {
    if (!shouldUseFallback(error)) {
      throw error;
    }

    logFallbackNotice(error);
    return fallbackLoader();
  }
}

function mapSeedCategoryToRow(category: (typeof catalogCategorySeeds)[number]) {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    thumbnail_url: category.thumbnailUrl,
  };
}

function mapSeedMealToSummaryRow(meal: (typeof catalogMealSeeds)[number]) {
  const category = catalogCategorySeeds.find(
    (item) => item.id === meal.categoryId,
  );

  return {
    id: meal.id,
    name: meal.name,
    thumbnail_url: meal.thumbnailUrl,
    area: meal.area,
    instructions: meal.instructions,
    tags: meal.tags,
    youtube_url: meal.youtubeUrl,
    source_url: meal.sourceUrl,
    category_name: category?.name ?? null,
  };
}

function mapSeedMealToDetailRow(meal: (typeof catalogMealSeeds)[number]) {
  return {
    ...mapSeedMealToSummaryRow(meal),
    ingredients: meal.ingredients.map((ingredient, index) => ({
      name: ingredient.name,
      measure: ingredient.measure,
      sort_order: index + 1,
    })),
  };
}

export async function findCategories() {
  return withCatalogFallback(
    async () => {
      const result = await pool.query(
        `
          SELECT id, name, description, thumbnail_url
          FROM categories
          ORDER BY name ASC
        `,
      );

      return result.rows;
    },
    () => catalogCategorySeeds.map(mapSeedCategoryToRow),
  );
}

export async function findCategoryById(categoryId: string) {
  return withCatalogFallback(
    async () => {
      const result = await pool.query(
        `
          SELECT id, name, description, thumbnail_url
          FROM categories
          WHERE id = $1
          LIMIT 1
        `,
        [categoryId],
      );

      return result.rows[0] ?? null;
    },
    () => {
      const category = catalogCategorySeeds.find(
        (item) => item.id === categoryId,
      );
      return category ? mapSeedCategoryToRow(category) : null;
    },
  );
}

export async function findMeals(options: ListMealsOptions) {
  const search = options.search?.trim();
  return withCatalogFallback(
    async () => {
      const values: string[] = [];
      const conditions: string[] = [];

      if (options.category) {
        values.push(options.category);
        conditions.push(`c.name = $${values.length}`);
      }

      if (search) {
        values.push(`%${search}%`);
        conditions.push(
          `(
            m.name ILIKE $${values.length}
            OR COALESCE(m.area, '') ILIKE $${values.length}
            OR c.name ILIKE $${values.length}
            OR array_to_string(m.tags, ' ') ILIKE $${values.length}
          )`,
        );
      }

      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

      const result = await pool.query(
        `
          SELECT
            m.id,
            m.name,
            m.thumbnail_url,
            m.area,
            m.instructions,
            m.tags,
            m.youtube_url,
            m.source_url,
            c.name AS category_name
          FROM meals m
          INNER JOIN categories c ON c.id = m.category_id
          ${whereClause}
          ORDER BY m.name ASC
        `,
        values,
      );

      return result.rows;
    },
    () => {
      const normalizedSearch = search?.toLowerCase();

      return catalogMealSeeds
        .filter((meal) => {
          const category = catalogCategorySeeds.find(
            (item) => item.id === meal.categoryId,
          );

          const matchesCategory = options.category
            ? category?.name === options.category
            : true;

          const matchesSearch = normalizedSearch
            ? [
                meal.name,
                meal.area,
                category?.name ?? "",
                meal.tags.join(" "),
              ].some((value) => value.toLowerCase().includes(normalizedSearch))
            : true;

          return matchesCategory && matchesSearch;
        })
        .map(mapSeedMealToSummaryRow)
        .sort((left, right) => left.name.localeCompare(right.name));
    },
  );
}

export async function findMealById(mealId: string) {
  return withCatalogFallback(
    async () => {
      const mealResult = await pool.query(
        `
          SELECT
            m.id,
            m.name,
            m.thumbnail_url,
            m.area,
            m.instructions,
            m.tags,
            m.youtube_url,
            m.source_url,
            c.name AS category_name
          FROM meals m
          INNER JOIN categories c ON c.id = m.category_id
          WHERE m.id = $1
          LIMIT 1
        `,
        [mealId],
      );

      const meal = mealResult.rows[0];

      if (!meal) {
        return null;
      }

      const ingredientsResult = await pool.query(
        `
          SELECT name, measure, sort_order
          FROM ingredients
          WHERE meal_id = $1
          ORDER BY sort_order ASC
        `,
        [mealId],
      );

      return {
        ...meal,
        ingredients: ingredientsResult.rows,
      };
    },
    () => {
      const meal = catalogMealSeeds.find((item) => item.id === mealId);
      return meal ? mapSeedMealToDetailRow(meal) : null;
    },
  );
}

export async function findRandomMeal() {
  return withCatalogFallback(
    async () => {
      const countResult = await pool.query<{ count: string }>(
        "SELECT COUNT(*)::text AS count FROM meals",
      );
      const total = Number(countResult.rows[0]?.count ?? 0);

      if (total === 0) {
        return null;
      }

      const skip = Math.floor(Math.random() * total);
      const mealResult = await pool.query(
        `
          SELECT
            m.id,
            m.name,
            m.thumbnail_url,
            m.area,
            m.instructions,
            m.tags,
            m.youtube_url,
            m.source_url,
            c.name AS category_name
          FROM meals m
          INNER JOIN categories c ON c.id = m.category_id
          ORDER BY m.name ASC
          OFFSET $1
          LIMIT 1
        `,
        [skip],
      );

      const meal = mealResult.rows[0];

      if (!meal) {
        return null;
      }

      const ingredientsResult = await pool.query(
        `
          SELECT name, measure, sort_order
          FROM ingredients
          WHERE meal_id = $1
          ORDER BY sort_order ASC
        `,
        [meal.id],
      );

      return {
        ...meal,
        ingredients: ingredientsResult.rows,
      };
    },
    () => {
      if (catalogMealSeeds.length === 0) {
        return null;
      }

      const randomIndex = Math.floor(Math.random() * catalogMealSeeds.length);
      const meal = catalogMealSeeds[randomIndex];
      return meal ? mapSeedMealToDetailRow(meal) : null;
    },
  );
}
