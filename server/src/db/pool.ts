import { Pool as NeonPool, neonConfig } from "@neondatabase/serverless";
import { Pool as PostgresPool } from "pg";
import WebSocket from "ws";
import { env } from "../config/env";

export interface SqlQueryResult<TRow = Record<string, unknown>> {
  rows: TRow[];
}

export interface SqlPool {
  end: () => Promise<void>;
  query: <TRow = Record<string, unknown>>(
    text: string,
    params?: unknown[],
  ) => Promise<SqlQueryResult<TRow>>;
}

declare global {
  var __harvestTablePool__: SqlPool | undefined;
}

function usesNeon(connectionString: string) {
  return connectionString.includes("neon.tech");
}

function createPool() {
  if (usesNeon(env.DATABASE_URL)) {
    if (env.PG_TLS_INSECURE) {
      neonConfig.webSocketConstructor = class extends WebSocket {
        constructor(address: string | URL, protocols?: string | string[]) {
          super(address, protocols, { rejectUnauthorized: false });
        }
      } as unknown as typeof WebSocket;
    } else {
      neonConfig.webSocketConstructor =
        WebSocket as unknown as typeof WebSocket;
    }

    return new NeonPool({
      connectionString: env.DATABASE_URL,
    }) as unknown as SqlPool;
  }

  return new PostgresPool({
    connectionString: env.DATABASE_URL,
  }) as unknown as SqlPool;
}

export const pool = global.__harvestTablePool__ ?? createPool();

if (process.env.NODE_ENV !== "production") {
  global.__harvestTablePool__ = pool;
}
