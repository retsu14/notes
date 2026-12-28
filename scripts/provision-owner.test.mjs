import assert from "node:assert/strict";
import { test } from "node:test";
import { verifyPassword } from "better-auth/crypto";
import { provision, target } from "./provision-owner.mjs";

const email = "fixture@example.test";
const password = "local test fixture";
const db = (existing = false, fail = false) => ({
  calls: [],
  async query(sql, args) {
    this.calls.push({ sql, args });
    if (fail && sql.includes("INSERT INTO public.account")) throw Error("fixture");
    return { rowCount: existing ? 1 : 0 };
  },
});

test("only accepts a matching Neon host without connection overrides", () => {
  const host = "example.neon.tech";
  const url = "postgresql://" + host + "/neondb";
  assert.equal(target(url, host).ssl.rejectUnauthorized, true);
  assert.throws(() => target(url, "different.neon.tech"));
  assert.throws(() => target(url + "?host=localhost", host));
});

test("creates one owner and a matching Better Auth credential", async () => {
  const client = db();
  const id = await provision(client, email, password);
  const [user, account] = client.calls.filter(c => c.sql.startsWith("INSERT"));
  assert.deepEqual(user.args, [id, "Owner", email, "admin"]);
  assert.deepEqual(account.args.slice(1, 3), [id, "credential"]);
  assert.ok(await verifyPassword({ hash: account.args[3], password }));
  assert.equal(client.calls.at(-1).sql, "COMMIT");
});

test("leaves existing accounts alone and rolls back failed creation", async () => {
  const existing = db(true);
  assert.equal(await provision(existing, email, password), null);
  assert.ok(!existing.calls.some(c => c.sql.startsWith("INSERT")));
  const failing = db(false, true);
  await assert.rejects(provision(failing, email, password), /fixture/);
  assert.equal(failing.calls.at(-1).sql, "ROLLBACK");
});
