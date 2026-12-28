import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { readMigrationFiles } from "drizzle-orm/migrator";
import { verifyPassword } from "better-auth/crypto";
import pg from "pg";
import { z } from "zod";
import { provision, target } from "./provision-owner.mjs";

let stage = "private input";
async function start() {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const email = z.email().parse(input.email.trim().toLowerCase());
  const password = z.string().min(12).max(128).parse(input.password);
  const host = process.argv[2];
  const connection = input.connection.trim();
  stage = "development endpoint check";
  const options = target(connection, host);
  const parsed = new URL(connection);
  if (parsed.port && parsed.port !== "5432" || parsed.searchParams.get("sslmode") !== "require" ||
      parsed.searchParams.get("channel_binding") !== "require" || !options.password) throw Error();
  const client = new pg.Client(options);
  let owner;
  try {
    stage = "database connection";
    await client.connect();
    stage = "migration history check";
    const config = { migrationsFolder: "./drizzle" };
    const files = readMigrationFiles(config);
    if (files.length !== 2) throw Error();
    const { rows: [schema] } = await client.query(
      "SELECT to_regclass('drizzle.__drizzle_migrations') AS history, to_regclass('public.user') AS users"
    );
    const history = schema.history
      ? (await client.query("SELECT hash, created_at FROM drizzle.__drizzle_migrations ORDER BY created_at")).rows : [];
    if (history.some((row, i) => row.hash !== files[i]?.hash || Number(row.created_at) !== files[i]?.folderMillis)
      || (!history.length && schema.users)) throw Error();
    stage = "project migrations";
    if (history.length < files.length) await migrate(drizzle(client), config);
    console.log("Development schema verified through migration 0001.");
    stage = "owner setup";
    const created = await provision(client, email, password);
    stage = "owner credential verification";
    const { rows } = await client.query(
      'SELECT u.id, a.password FROM public."user" u JOIN public.account a ON a.user_id = u.id WHERE u.email = $1 AND u.role = $2 AND a.provider_id = $3',
      [email, "admin", "credential"],
    );
    if (rows.length !== 1 || (created && created !== rows[0].id) ||
        !await verifyPassword({ hash: rows[0].password, password })) throw Error();
    owner = rows[0].id;
    console.log(created ? "Created and verified owner." : "Verified existing owner. No account changes.");
  } finally {
    await client.end();
  }
  stage = "local server startup";
  const require = createRequire(import.meta.url);
  const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "-H", "127.0.0.1", "-p", "3100"], {
    env: { ...process.env, DATABASE_URL: connection, DOCS_OWNER_ID: owner,
      BETTER_AUTH_SECRET: randomBytes(48).toString("hex"), BETTER_AUTH_URL: "http://127.0.0.1:3100" },
    stdio: "ignore", windowsHide: true,
  });
  child.once("spawn", () => console.log("Starting private app on 127.0.0.1:3100, PID", child.pid));
  child.once("exit", code => { process.exitCode = code ?? 1; });
}

start().catch(() => {
  console.error("Stopped during " + stage + ". No existing account is overwritten.");
  process.exitCode = 1;
});
