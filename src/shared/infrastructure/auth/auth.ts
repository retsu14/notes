import "server-only";
import { count } from "drizzle-orm";
import { APIError, betterAuth } from "better-auth";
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
    user: {
      // `input: false`: nobody can pick their own role at sign-up.
      additionalFields: { role: { type: "string", defaultValue: "student", input: false } },
    },
    databaseHooks: {
      user: {
        create: {
          // Readers never need an account. Sign-up is open only until the owner's account exists
          // (it becomes the admin); after that it is closed.
          before: async (u) => {
            const [row] = await getDbContext().db.select({ n: count() }).from(schema.user);
            if ((row?.n ?? 0) > 0) throw new APIError("FORBIDDEN", { message: "Sign-up is closed. Only the site owner has an account." });
            return { data: { ...u, role: "admin" } };
          },
        },
      },
    },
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
  return getActorFromHeaders(request.headers);
}

/** Same, from bare headers: Server Components pass `await headers()`. */
export async function getActorFromHeaders(headers: Headers): Promise<Actor | null> {
  const session = await getAuth().api.getSession({ headers });
  if (!session) return null;
  const role = (session.user as { role?: unknown }).role;
  return { userId: session.user.id, role: typeof role === "string" ? role : "student" };
}
