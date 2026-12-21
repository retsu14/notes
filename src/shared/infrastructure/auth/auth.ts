import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import type { Actor } from "@/shared/application/ports";
import { getDbContext } from "../db";
import { getEnv } from "../env";
import * as schema from "./auth.schema";

function createAuth() {
  const env = getEnv();
  return betterAuth({
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(getDbContext().db, { provider: "pg", schema }),
    emailAndPassword: { enabled: true },
    plugins: [nextCookies()], // keep last
  });
}

type Auth = ReturnType<typeof createAuth>;
const globalForAuth = globalThis as unknown as { __notesAuth?: Auth };

export function getAuth(): Auth {
  globalForAuth.__notesAuth ??= createAuth();
  return globalForAuth.__notesAuth;
}

/** The CurrentUser port: signed-in user from the Better Auth session cookie, or null. */
export async function getActorFromRequest(request: Request): Promise<Actor | null> {
  const session = await getAuth().api.getSession({ headers: request.headers });
  return session ? { userId: session.user.id } : null;
}
