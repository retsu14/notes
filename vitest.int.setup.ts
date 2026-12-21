// Integration tests read the same development env files as `next dev`; no deployed credentials here.
for (const file of [".env.local", ".env.development"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // File missing: skip it.
  }
}
