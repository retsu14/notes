import path from "node:path";
import { defineConfig } from "vitest/config";

// Integration tests: real SQL against the LOCAL Docker database `notes_test` only.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: { "server-only": path.resolve(__dirname, "vitest.server-only.ts") },
  },
  test: {
    environment: "node",
    include: ["src/**/*.int.test.ts"],
    setupFiles: ["./vitest.int.setup.ts"],
    fileParallelism: false,
    testTimeout: 20_000,
  },
});
