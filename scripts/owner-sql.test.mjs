import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { verifyPassword } from "better-auth/crypto";
import { ownerSql } from "./owner-sql.mjs";

test("manual migration uses the configured owner and a Better Auth hash only", async () => {
  const ownerId = randomUUID();
  const password = randomUUID();
  const sql = await ownerSql({ ownerId, email: "Owner@example.test" }, password);
  assert.doesNotMatch(sql, /\{\{|\}\}|TEMPLATE ONLY|OWNER_SQL/);
  assert.match(sql, /BEGIN;[\s\S]+COMMIT;\s*$/);
  assert.ok(sql.includes(ownerId));
  assert.ok(sql.includes("owner@example.test"));
  assert.ok(!sql.includes(password));
  const hash = sql.match(/[a-f0-9]{32}:[a-f0-9]{128}/)?.[0];
  assert.ok(hash);
  assert.ok(await verifyPassword({ hash, password }));
});

test("rejects invalid setup data and short passwords", async () => {
  const setup = { ownerId: randomUUID(), email: "teacher@example.test" };
  await assert.rejects(ownerSql(setup, "short"));
  await assert.rejects(ownerSql({ ...setup, ownerId: "" }, randomUUID()));
  await assert.rejects(ownerSql({ ...setup, email: "invalid" }, randomUUID()));
});
