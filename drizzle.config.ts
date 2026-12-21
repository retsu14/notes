import { defineConfig } from "drizzle-kit";
// Relative import on purpose: drizzle-kit does not resolve the "@/" alias.
import { assertLocalDatabase } from "./src/shared/infrastructure/db/local-guard";

// Same precedence as `next dev`: real environment > .env.local > .env.development.
for (const file of [".env.local", ".env.development"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // File missing: skip it.
  }
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set (copy .env.example to .env.local)");
assertLocalDatabase(url);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/**/*.schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
});
