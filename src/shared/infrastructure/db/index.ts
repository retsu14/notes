import "server-only";
import { getEnv } from "../env";
import { createDb } from "./create-db";
import type { DbContext } from "./db-context";

const globalForDb = globalThis as unknown as { __notesDb?: DbContext };

/** One pool per process; kept on globalThis so dev hot reloads do not open a new pool each time. */
export function getDbContext(): DbContext {
  globalForDb.__notesDb ??= createDb(getEnv().DATABASE_URL);
  return globalForDb.__notesDb;
}
