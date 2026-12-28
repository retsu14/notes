import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { pathToFileURL } from "node:url";
import { hashPassword } from "better-auth/crypto";
import pg from "pg";
import { z } from "zod";

export function target(connection, hostname) {
  const url = new URL(connection);
  if (url.protocol !== "postgresql:" || !url.hostname.endsWith(".neon.tech") ||
      url.hostname !== hostname || url.pathname !== "/neondb" ||
      [...url.searchParams.keys()].some(key => !["sslmode", "channel_binding"].includes(key))) {
    throw new Error("Unexpected database target");
  }
  return {
    host: url.hostname, port: 5432, database: "neondb",
    user: decodeURIComponent(url.username), password: decodeURIComponent(url.password),
    ssl: { rejectUnauthorized: true }, enableChannelBinding: true, connectionTimeoutMillis: 10000,
  };
}

// The caller owns the transaction and checks that the account store is empty.
export async function insertOwner(client, id, email, hash) {
  await client.query(
    'INSERT INTO public."user" (id,name,email,role,created_at,updated_at) VALUES ($1,$2,$3,$4,now(),now())',
    [id, "Owner", email, "admin"],
  );
  await client.query(
    "INSERT INTO public.account (id,account_id,provider_id,user_id,password,created_at,updated_at) VALUES ($1,$2,$3,$2,$4,now(),now())",
    [randomUUID(), id, "credential", hash],
  );
}

export async function provision(client, email, password) {
  const address = z.email().parse(email.trim().toLowerCase());
  const hash = await hashPassword(z.string().min(12).max(128).parse(password));
  const id = randomUUID();
  await client.query("BEGIN");
  try {
    await client.query("SELECT id FROM public.docs_pages LIMIT 0");
    await client.query('LOCK TABLE public."user" IN SHARE ROW EXCLUSIVE MODE NOWAIT');
    const users = await client.query('SELECT 1 FROM public."user" LIMIT 1');
    if (users.rowCount !== 0) {
      await client.query("ROLLBACK");
      return null;
    }
    await insertOwner(client, id, address, hash);
    await client.query("COMMIT");
    return id;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}

async function main() {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const env = parseEnv(readFileSync(new URL("../.env.local", import.meta.url), "utf8"));
  const client = new pg.Client(target(env.DATABASE_URL, input.hostname));
  try {
    await client.connect();
    const id = await provision(client, input.email, input.password);
    if (!id) {
      console.error("Accounts already exist. Verify the existing owner privately. No changes made.");
      process.exitCode = 1;
      return;
    }
    console.log("Set this in your private server environment and restart the app:");
    console.log("DOCS_OWNER_ID=" + id);
  } finally {
    await client.end();
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch(() => {
    console.error("Check the hostname, .env.local, account details, migrations and database access.");
    process.exitCode = 1;
  });
}
