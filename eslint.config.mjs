import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Architecture rules (docs/architecture/README.md): imports point inward only.
const FRAMEWORKS = [
  "next",
  "next/*",
  "react",
  "react/*",
  "react-dom",
  "react-dom/*",
  "drizzle-orm",
  "drizzle-orm/*",
  "better-auth",
  "better-auth/*",
  "pg",
  "@neondatabase/*",
  "@tanstack/*",
  "zustand",
  "zustand/*",
  "server-only",
];

const layer = (files, patterns, message) => ({
  files,
  rules: {
    "no-restricted-imports": ["error", { patterns: [{ group: patterns, message }] }],
  },
});

const architecture = [
  layer(
    ["src/modules/*/domain/**", "src/shared/domain/**"],
    [
      "**/application/**",
      "**/infrastructure/**",
      "**/presentation/**",
      "**/composition/**",
      "**/shared/http/**",
      "**/shared/ui/**",
      "**/app/**",
      "zod",
      "zod/*",
      ...FRAMEWORKS,
    ],
    "domain is pure TypeScript: it may import only the domain layer (own module and src/shared/domain).",
  ),
  layer(
    ["src/modules/*/application/**", "src/shared/application/**"],
    [
      "**/infrastructure/**",
      "**/presentation/**",
      "**/composition/**",
      "**/shared/http/**",
      "**/shared/ui/**",
      "**/app/**",
      ...FRAMEWORKS,
    ],
    "application may import domain and ports only; frameworks and infrastructure are injected from the composition root.",
  ),
  layer(
    ["src/modules/*/infrastructure/**", "src/shared/infrastructure/**"],
    ["**/presentation/**", "**/composition/**", "**/shared/http/**", "**/shared/ui/**", "**/app/**"],
    "infrastructure implements ports; it must not depend on presentation, composition or app.",
  ),
  layer(
    ["src/modules/*/presentation/**", "src/shared/http/**", "src/shared/ui/**"],
    ["**/infrastructure/**", "**/composition/**", "**/app/**"],
    "presentation talks to use cases through the composition root, never to infrastructure.",
  ),
  layer(
    ["src/app/**"],
    ["**/domain/**", "**/infrastructure/**", "**/application/**"],
    "src/app is thin: call presentation or src/composition only.",
  ),
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...architecture,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored agent skills, not project code.
    ".agents/**",
    "drizzle/**",
  ]),
]);

export default eslintConfig;
