import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../lib/asyncHandler";
import {
  getCatalogCategoryById,
  getCatalogCategories,
  getCatalogMealById,
  getCatalogMeals,
  getCatalogRandomMeal,
} from "./catalog.service";

const listMealsQuerySchema = z.object({
  category: z.string().trim().min(1).optional(),
  search: z.string().trim().min(1).optional(),
});

const mealParamsSchema = z.object({
  mealId: z.string().trim().min(1),
});

const categoryParamsSchema = z.object({
  categoryId: z.string().trim().min(1),
});

export const catalogRouter = Router();

catalogRouter.get(
  "/categories",
  asyncHandler(async (_request, response) => {
    const categories = await getCatalogCategories();
    response.json({ categories });
  }),
);

catalogRouter.get(
  "/categories/:categoryId",
  asyncHandler(async (request, response) => {
    const { categoryId } = categoryParamsSchema.parse(request.params);
    const result = await getCatalogCategoryById(categoryId);

    if (!result) {
      response.status(404).json({ message: "Category not found." });
      return;
    }

    response.json(result);
  }),
);

catalogRouter.get(
  "/meals/random",
  asyncHandler(async (_request, response) => {
    const meal = await getCatalogRandomMeal();
    response.json({ meal });
  }),
);

catalogRouter.get(
  "/meals/:mealId",
  asyncHandler(async (request, response) => {
    const { mealId } = mealParamsSchema.parse(request.params);
    const meal = await getCatalogMealById(mealId);

    if (!meal) {
      response.status(404).json({ message: "Recipe not found." });
      return;
    }

    response.json({ meal });
  }),
);

catalogRouter.get(
  "/meals",
  asyncHandler(async (request, response) => {
    const { category, search } = listMealsQuerySchema.parse(request.query);
    const meals = await getCatalogMeals(search, category);
    response.json({ meals });
  }),
);
