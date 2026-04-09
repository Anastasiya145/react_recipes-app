import { Pool } from "pg";
import { env } from "../config/env";

declare global {
  var __harvestTablePool__: Pool | undefined;
}

export const pool =
  global.__harvestTablePool__ ??
  new Pool({
    connectionString: env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") {
  global.__harvestTablePool__ = pool;
}
