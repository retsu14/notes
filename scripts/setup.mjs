import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { pathToFileURL } from "node:url";
import { hashPassword, verifyPassword } from "better-auth/crypto";
import pg from "pg";
import { z } from "zod";
import { insertOwner, target } from "./provision-owner.mjs";

class SetupError extends Error {}

export function readSetup(env) {
  const read = name => JSON.parse(readFileSync(new URL("../.notebook/" + name, import.meta.url), "utf8"));
  const config = read("setup.json");
  const ownerId = z.uuid().parse(config.ownerId);
  if (env.NODE_ENV !== "development" || env.DOCS_OWNER_ID !== ownerId) {
    throw new SetupError("The running development app does not have the expected owner ID.");
  }
  const connection = target(env.DATABASE_URL, config.hostname);
  const email = z.email().parse(config.email);
  const { pages, revisions } = read("lessons.json");
  const ids = new Set(pages.map(p => p.id));
  if (pages.length !== 8 || ids.size !== 8 || revisions.length !== 16 ||
      new Set(revisions.map(r => r.id)).size !== 16 ||
      pages.some(p => p.status !== "published" || p.visibility !== "public" ||
        (p.parent_id && !ids.has(p.parent_id)) || revisions.filter(r => r.page_id === p.id).length !== 2)) {
    throw new SetupError("Unexpected sample lesson data.");
  }
  return { connection, ownerId, email, pages, revisions };
}

export async function promptPassword() {
  if (!process.stdin.isTTY || !process.stderr.isTTY) throw new SetupError("Use an interactive Docker terminal.");
  const output = new Writable({ write(_data, _encoding, done) { done(); } });
  const rl = createInterface({ input: process.stdin, output, terminal: true, historySize: 0 });
  const cancel = new AbortController();
  rl.once("SIGINT", () => cancel.abort());
  process.stderr.write("New admin password (12-128 characters, input hidden): ");
  try {
    const password = await rl.question("", { signal: cancel.signal });
    if (password.length < 12 || password.length > 128) throw new SetupError("Use 12-128 characters.");
    return password;
  } finally {
    rl.close();
    process.stderr.write("\n");
  }
}

async function verifyOwner(client, id, email, password) {
  const { rows } = await client.query(
    'SELECT a.password FROM public."user" u JOIN public.account a ON a.user_id=u.id ' +
    "WHERE u.id=$1 AND u.email=$2 AND u.role='admin' AND a.provider_id='credential'", [id, email],
  );
  if (rows.length !== 1 || !rows[0].password || !await verifyPassword({hash: rows[0].password, password})) {
    throw new SetupError("Owner verification failed. Existing credentials were not changed.");
  }
}

export async function setup(client, { ownerId, email, pages, revisions }, password) {
  const hash = await hashPassword(password);
  await client.query("BEGIN");
  try {
    await client.query('LOCK TABLE public."user", public.account, public.docs_pages, public.docs_page_revisions IN SHARE ROW EXCLUSIVE MODE NOWAIT');
    const users = await client.query('SELECT 1 FROM public."user" LIMIT 1');
    if (!users.rowCount) await insertOwner(client, ownerId, email, hash);
    await verifyOwner(client, ownerId, email, password);

    const counts = async () => (await client.query(
      "SELECT (SELECT count(*)::int FROM public.docs_pages) AS pages, " +
      "(SELECT count(*)::int FROM public.docs_page_revisions) AS revisions, " +
      "(SELECT count(*)::int FROM public.docs_pages WHERE id=ANY($1::uuid[])) AS matched, " +
      "(SELECT count(*)::int FROM public.docs_page_revisions WHERE id=ANY($2::uuid[]) AND page_id=ANY($1::uuid[])) AS linked",
      [pages.map(p => p.id), revisions.map(r => r.id)],
    )).rows[0];
    let state = await counts();
    if (!state.pages && !state.revisions) {
      await client.query(
        "INSERT INTO public.docs_pages SELECT * FROM jsonb_populate_recordset(NULL::public.docs_pages,$1::jsonb) ORDER BY parent_id NULLS FIRST",
        [JSON.stringify(pages)],
      );
      await client.query(
        "INSERT INTO public.docs_page_revisions SELECT * FROM jsonb_populate_recordset(NULL::public.docs_page_revisions,$1::jsonb)",
        [JSON.stringify(revisions)],
      );
      state = await counts();
    }
    if (state.matched !== 8 || state.linked !== 16) {
      throw new SetupError("The destination contains different lessons or revisions. No changes saved.");
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}

async function main() {
  const config = readSetup(process.env);
  const password = await promptPassword();
  const client = new pg.Client(config.connection);
  try {
    await client.connect();
    await setup(client, config, password);
    console.log("Verified 8 lessons, 16 revisions and the owner credential. Sign in at http://localhost:3000/studio");
  } finally {
    await client.end();
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch(error => {
    console.error(error instanceof SetupError ? error.message :
      error.code === "55P03" ? "Database busy. Try again shortly." :
      "Setup failed. Check the private setup files, development endpoint and schema.");
    process.exitCode = 1;
  });
}
