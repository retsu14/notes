import { drizzle as drizzleNeon } from "drizzle-orm/neon-serverless";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { DbContext } from "./db-context";
import { isNeonUrl } from "./local-guard";

/** Local and test databases use `pg`; Neon uses its serverless Pool (supports transactions). */
export function createDb(url: string): DbContext {
  if (isNeonUrl(url)) {
    const db = drizzleNeon(url);
    return new DbContext(db, async () => db.$client.end());
  }
  const db = drizzlePg(url);
  return new DbContext(db, async () => db.$client.end());
}
