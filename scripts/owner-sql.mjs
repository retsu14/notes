import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { hashPassword } from "better-auth/crypto";
import pg from "pg";
import { z } from "zod";
import { promptPassword } from "./setup.mjs";

// Offline only. This command never opens a database connection.
export async function ownerSql(setup, password) {
  const values = {
    ownerId: z.uuid().parse(setup.ownerId),
    email: z.email().parse(setup.email.trim().toLowerCase()),
    hash: await hashPassword(z.string().min(12).max(128).parse(password)),
  };
  const template = readFileSync(new URL("./sql/studio-owner.sql", import.meta.url), "utf8");
  const sql = template.match(/\/\* OWNER_SQL\s+([\s\S]*?)\*\//)?.[1];
  if (!sql) throw new Error("Missing owner SQL");
  return sql.replace(/\{\{(\w+)\}\}/g, (_, key) => pg.escapeLiteral(values[key]));
}

async function main() {
  const directory = new URL("../.notebook/", import.meta.url);
  const setup = JSON.parse(readFileSync(new URL("setup.json", directory), "utf8"));
  if (!setup.ownerId || setup.ownerId !== process.env.DOCS_OWNER_ID) {
    throw new Error("Owner mismatch");
  }
  const sql = await ownerSql(setup, await promptPassword());
  const file = "studio-owner-" + Date.now() + ".sql";
  writeFileSync(new URL(file, directory), sql, { flag: "wx", mode: 0o600 });
  console.log("Private SQL file: .notebook/" + file);
  console.log("Set DOCS_OWNER_ID=" + setup.ownerId + " in the production app.");
  console.log("Run the complete file in the production SQL editor. No database was contacted.");
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch(() => {
    console.error("No SQL generated. Check the private owner setup, interactive terminal and password length.");
    process.exitCode = 1;
  });
}
