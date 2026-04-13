import { randomUUID } from "crypto";
import { pool } from "./pool";
import { schemaSql } from "./schema";
import {
  catalogCategorySeeds,
  catalogMealSeeds,
} from "../modules/catalog/catalog.seed";

async function seed() {
  await pool.query(schemaSql);
  await pool.query("BEGIN");

  try {
    await pool.query("DELETE FROM ingredients");
    await pool.query("DELETE FROM meals");
    await pool.query("DELETE FROM categories");

    for (const category of catalogCategorySeeds) {
      await pool.query(
        `
          INSERT INTO categories (id, name, description, thumbnail_url)
          VALUES ($1, $2, $3, $4)
        `,
        [
          category.id,
          category.name,
          category.description,
          category.thumbnailUrl,
        ],
      );
    }

    for (const meal of catalogMealSeeds) {
      await pool.query(
        `
          INSERT INTO meals (
            id,
            name,
            thumbnail_url,
            area,
            instructions,
            tags,
            youtube_url,
            source_url,
            category_id
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `,
        [
          meal.id,
          meal.name,
          meal.thumbnailUrl,
          meal.area,
          meal.instructions,
          meal.tags,
          meal.youtubeUrl,
          meal.sourceUrl,
          meal.categoryId,
        ],
      );

      for (const [index, ingredient] of meal.ingredients.entries()) {
        await pool.query(
          `
            INSERT INTO ingredients (id, meal_id, name, measure, sort_order)
            VALUES ($1, $2, $3, $4, $5)
          `,
          [
            randomUUID(),
            meal.id,
            ingredient.name,
            ingredient.measure,
            index + 1,
          ],
        );
      }
    }

    await pool.query("COMMIT");
  } catch (error) {
    await pool.query("ROLLBACK");
    throw error;
  }
}

seed()
  .then(async () => {
    console.log("Database seeded successfully.");
    await pool.end();
  })
  .catch(async (error) => {
    console.error(error);
    await pool.end();
    process.exit(1);
  });
