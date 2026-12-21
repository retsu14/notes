import "server-only";
import { sql } from "drizzle-orm";
import { getContainer, reportError } from "./container";

export async function checkHealth(): Promise<{ ok: boolean }> {
  try {
    await getContainer().ctx.db.execute(sql`select 1`);
    return { ok: true };
  } catch (error) {
    reportError(error);
    return { ok: false };
  }
}
