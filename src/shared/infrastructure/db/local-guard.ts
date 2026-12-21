const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]", "host.docker.internal"]);

/**
 * Tooling guard: migrations, studio and integration tests run only against a local database.
 * A deployed database (Neon) is migrated by its owner, who sets ALLOW_REMOTE_DB=1 on purpose.
 * Never prints the connection string.
 */
export function assertLocalDatabase(url: string): void {
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch {
    throw new Error("Database URL is not a valid URL");
  }
  if (LOCAL_HOSTS.has(host) || process.env.ALLOW_REMOTE_DB === "1") return;
  throw new Error(
    `Refusing to run against non-local database host "${host}". ` +
      "Use the local Docker database (npm run db:up). The owner sets ALLOW_REMOTE_DB=1 to migrate a deployed database.",
  );
}

export function isNeonUrl(url: string): boolean {
  return new URL(url).hostname.endsWith(".neon.tech");
}
