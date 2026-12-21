import path from "node:path";
import { defineConfig } from "vitest/config";

// Unit tests: domain, application and http. No database, no Next.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: { "server-only": path.resolve(__dirname, "vitest.server-only.ts") },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    exclude: ["src/**/*.int.test.ts", "node_modules/**"],
  },
});
