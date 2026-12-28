import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { pathToFileURL } from "node:url";
import { parseEnv } from "node:util";
import pg from "pg";
import { readMigrationFiles } from "drizzle-orm/migrator";
import { target } from "./provision-owner.mjs";

// Permanent IDs survive Studio title, URL and ordering changes.
export const roots = [
  "abca0001-0000-4000-8000-000000000001",
  "abca0002-0000-4000-8000-000000000001",
];

class TransferError extends Error {}

const tables = [
  ["notes", "account", "user", "session", "verification"],
  ["docs_feedback", "docs_page_revisions", "docs_pages", "docs_settings"],
];

export function projectMigrations() {
  const files = readMigrationFiles({ migrationsFolder: "./drizzle" });
  if (files.length !== tables.length || files.some((f, i) =>
    f.folderMillis !== [1797822619465, 1797825349292][i])) {
    throw new TransferError("Unexpected migration set. Review the project migrations first.");
  }
  return files;
}

export function pendingMigrations(files, history, present) {
  if (history.some((row, i) => row.hash !== files[i]?.hash ||
      Number(row.created_at) !== files[i]?.folderMillis)) {
    throw new TransferError("Production migration history differs from the project.");
  }
  if (tables.some((group, i) => group.some(name => present.includes(name) !== (i < history.length)))) {
    throw new TransferError("Production schema and migration history disagree. Check the database first.");
  }
  return files.slice(history.length);
}

async function inspectSchema(db, files) {
  const { rows: [state] } = await db.query(`
    SELECT to_regclass('drizzle.__drizzle_migrations') AS journal,
      ARRAY(SELECT relname::text FROM pg_catalog.pg_class
            WHERE relnamespace = 'public'::regnamespace) AS present`);
  const history = state.journal
    ? (await db.query("SELECT hash, created_at FROM drizzle.__drizzle_migrations ORDER BY created_at")).rows
    : [];
  return pendingMigrations(files, history, state.present);
}

// Drizzle's pg migrator opens its own transaction. Use its parsed statements and
// journal format on the same client so failed course verification rolls back DDL too.
async function applyMigrations(db, files, expected) {
  const pending = await inspectSchema(db, files);
  if (pending.length !== expected) throw new TransferError("Schema changed after preview. Start again.");
  if (!pending.length) return;
  await db.query("SET LOCAL search_path = public");
  await db.query("CREATE SCHEMA IF NOT EXISTS drizzle");
  await db.query(`CREATE TABLE IF NOT EXISTS drizzle.__drizzle_migrations (
    id serial PRIMARY KEY, hash text NOT NULL, created_at bigint
  )`);
  for (const file of pending) {
    for (const statement of file.sql) {
      if (statement.trim()) await db.query(statement);
    }
    await db.query("INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ($1, $2)",
      [file.hash, file.folderMillis]);
  }
  if ((await inspectSchema(db, files)).length) throw new TransferError("Migration verification failed.");
}

function endpoint(host) {
  return host.split(".")[0].replace(/-pooler$/, "");
}

export function connections(sourceUrl, expectedHost, destinationUrl) {
  const destination = new URL(destinationUrl);
  const source = target(sourceUrl, expectedHost);
  const production = target(destinationUrl, destination.hostname);
  for (const config of [source, production]) {
    if (!/^ep-[a-z0-9-]+(?:\.[a-z0-9-]+)+\.neon\.tech$/.test(config.host) ||
        !config.user || !config.password) throw new TransferError("Expected a Neon endpoint with credentials.");
  }
  if (endpoint(source.host) === endpoint(production.host)) {
    throw new TransferError("Source and destination must be different endpoints.");
  }
  return { source, production };
}

// Keep PostgreSQL JSON text intact, including timestamp precision and numeric values.
async function snapshot(db) {
  const pages = await db.query(`
    WITH RECURSIVE tree AS (
      SELECT p.*, p.id AS course, 0 AS depth FROM public.docs_pages p
      WHERE p.id = ANY($1::uuid[]) AND p.parent_id IS NULL
      UNION ALL
      SELECT p.*, t.course, t.depth + 1 FROM public.docs_pages p
      JOIN tree t ON p.parent_id = t.id
    )
    SELECT course, id, parent_id, slug, title, status, visibility,
           (to_jsonb(tree) - 'course' - 'depth')::text AS data
    FROM tree ORDER BY depth, id`, [roots]);
  const revisions = await db.query(`
    SELECT id, page_id, to_jsonb(r)::text AS data
    FROM public.docs_page_revisions r
    WHERE page_id = ANY($1::uuid[]) ORDER BY id`, [pages.rows.map(p => p.id)]);
  return { pages: pages.rows, revisions: revisions.rows };
}

export function describe(snapshot) {
  const parents = new Set(snapshot.pages.map(p => p.parent_id));
  return roots.map((id, i) => {
    const pages = snapshot.pages.filter(p => p.course === id);
    const ids = new Set(pages.map(p => p.id));
    if (!ids.has(id) || pages.length < 2) throw new TransferError("Missing or empty IM" + (i + 1) + " root.");
    const revisions = snapshot.revisions.filter(r => ids.has(r.page_id));
    return {
      course: "IM" + (i + 1), pages: pages.length,
      leaves: pages.filter(p => !parents.has(p.id)).length,
      publishedPublic: pages.filter(p => p.status === "published" && p.visibility === "public").length,
      revisions: revisions.length,
    };
  });
}

export function plan(source, existing) {
  describe(source);
  function missing(rows, stored) {
    const wanted = new Map(rows.map(row => [row.id, row.data]));
    for (const row of stored) {
      if (wanted.get(row.id) !== row.data) {
        throw new TransferError("Production contains different pages or history. Resolve conflicts before retrying.");
      }
      wanted.delete(row.id);
    }
    return rows.filter(row => wanted.has(row.id));
  }
  return {
    pages: missing(source.pages, existing.pages),
    revisions: missing(source.revisions, existing.revisions),
  };
}

async function checkDestination(db, source) {
  const subjects = source.pages.filter(p => roots.includes(p.id));
  const conflicts = await db.query(`
    SELECT 1 FROM public.docs_pages
    WHERE (id = ANY($1::uuid[]) AND parent_id IS NOT NULL)
       OR (parent_id IS NULL AND NOT (id = ANY($1::uuid[]))
           AND (slug = ANY($2::text[]) OR lower(trim(title)) = ANY($3::text[])))
    LIMIT 1`, [roots, subjects.map(p => p.slug), subjects.map(p => p.title.trim().toLowerCase())]);
  if (conflicts.rowCount) throw new TransferError("A production subject conflicts with an imported course.");
  return plan(source, await snapshot(db));
}

function records(rows) {
  return "[" + rows.map(row => row.data).join(",") + "]";
}

async function transaction(db, mode, work) {
  await db.query("BEGIN ISOLATION LEVEL REPEATABLE READ " + mode);
  try {
    await db.query("SET LOCAL TIME ZONE 'UTC'");
    await db.query("SET LOCAL lock_timeout = '5s'");
    const result = await work();
    await db.query("COMMIT");
    return result;
  } catch (error) {
    await db.query("ROLLBACK").catch(() => {});
    throw error;
  }
}

async function transfer(db, source, preview, files) {
  await transaction(db, "READ WRITE", async () => {
    await applyMigrations(db, files, preview.migrations);
    const pending = await checkDestination(db, source);
    if (records(pending.pages) !== records(preview.pages) ||
        records(pending.revisions) !== records(preview.revisions)) {
      throw new TransferError("Production changed after preview. Review a fresh preview.");
    }
    if (pending.pages.length) {
      await db.query(`INSERT INTO public.docs_pages
        SELECT * FROM jsonb_populate_recordset(NULL::public.docs_pages, $1::jsonb)`,
        [records(pending.pages)]);
    }
    if (pending.revisions.length) {
      await db.query(`INSERT INTO public.docs_page_revisions
        SELECT * FROM jsonb_populate_recordset(NULL::public.docs_page_revisions, $1::jsonb)`,
        [records(pending.revisions)]);
    }
    const remaining = await checkDestination(db, source);
    if (remaining.pages.length || remaining.revisions.length) throw new TransferError("Verification failed.");
  });
}

async function ask(message, hidden = false) {
  const discard = new Writable({ write(_chunk, _encoding, done) { done(); } });
  const rl = createInterface({
    input: process.stdin, output: hidden ? discard : process.stderr, terminal: true, historySize: 0,
  });
  const cancel = new AbortController();
  rl.once("SIGINT", () => cancel.abort());
  process.stderr.write(message);
  try {
    return (await rl.question("", { signal: cancel.signal })).trim();
  } finally {
    rl.close();
    if (hidden) process.stderr.write("\n");
  }
}

async function main() {
  if (!process.stdin.isTTY || !process.stderr.isTTY) throw new TransferError("Use an interactive Docker terminal.");
  const env = parseEnv(readFileSync("/run/development.env", "utf8"));
  const { hostname } = JSON.parse(readFileSync("/run/development.json", "utf8"));
  const url = await ask("Production Neon URL (hidden): ", true);
  const { source, production } = connections(env.DATABASE_URL, hostname, url);
  console.log("Development:", source.host, "Production:", production.host);
  const dev = new pg.Client(source);
  const prod = new pg.Client(production);
  try {
    await dev.connect();
    const data = await transaction(dev, "READ ONLY", () => snapshot(dev));
    console.table(describe(data));
    await prod.connect();
    const files = projectMigrations();
    const preview = await transaction(prod, "READ ONLY", async () => {
      const migrations = (await inspectSchema(prod, files)).length;
      // The second migration creates the course tables. Avoid querying absent tables.
      const rows = migrations ? data : await checkDestination(prod, data);
      return { ...rows, migrations };
    });
    console.log("Pending production migrations:", preview.migrations);
    console.log("To insert:", preview.pages.length, "pages and", preview.revisions.length, "revisions.");
    if (!preview.pages.length && !preview.revisions.length) {
      console.log("Both courses already match. Nothing written.");
      return;
    }
    console.log("Check the branch in Neon. Published pages will be public immediately.");
    if (await ask("Type the production endpoint ID " + endpoint(production.host) + " to apply pending migrations and copy both courses: ") !== endpoint(production.host)) {
      console.log("Cancelled. Nothing written.");
      return;
    }
    await transfer(prod, data, preview, files);
    console.log("Both courses and their revision histories verified and committed.");
  } finally {
    await Promise.allSettled([dev.end(), prod.end()]);
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch(error => {
    console.error(error instanceof TransferError ? error.message :
      error.code === "23505" ? "A page, slug or revision already exists. No rows were replaced." :
      "Transfer failed. Check endpoints, schema and permissions. Review the preview before retrying.");
    process.exitCode = 1;
  });
}
