import { Router } from "express";
import { pool } from "../db/pool";
import { catalogRouter } from "../modules/catalog/catalog.router";

export const apiRouter = Router();

apiRouter.get("/health", async (_request, response, next) => {
  try {
    await pool.query("SELECT 1");
    response.json({
      ok: true,
      service: "harvest-table-api",
      database: "connected",
    });
  } catch (error) {
    const errorCode =
      error && typeof error === "object" && "code" in error
        ? String((error as { code?: unknown }).code ?? "")
        : "";

    if (errorCode === "ECONNREFUSED") {
      response.json({
        ok: true,
        service: "harvest-table-api",
        database: "fallback",
      });
      return;
    }

    next(error);
  }
});

apiRouter.use("/", catalogRouter);
