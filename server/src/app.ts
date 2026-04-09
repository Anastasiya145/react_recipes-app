import cors from "cors";
import express from "express";
import { ZodError } from "zod";
import { env } from "./config/env";
import { apiRouter } from "./routes";

export const app = express();

app.use(
  cors({
    origin: env.CLIENT_ORIGIN.split(",").map((value) => value.trim()),
  }),
);
app.use(express.json());

app.use("/api", apiRouter);

app.use((_request, response) => {
  response.status(404).json({ message: "Route not found." });
});

app.use(
  (
    error: unknown,
    _request: express.Request,
    response: express.Response,
    _next: express.NextFunction,
  ) => {
    if (error instanceof ZodError) {
      response.status(400).json({
        message: "Invalid request.",
        issues: error.flatten(),
      });
      return;
    }

    console.error(error);
    response.status(500).json({
      message: "Internal server error.",
    });
  },
);
