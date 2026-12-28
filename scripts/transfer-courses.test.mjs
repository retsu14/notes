import assert from "node:assert/strict";
import { test } from "node:test";
import { PassThrough } from "node:stream";
import { connections, describe, plan, roots, pendingMigrations, projectMigrations, readProductionUrl } from "./transfer-courses.mjs";

test("a pasted URL and a single Enter complete the hidden prompt", { timeout: 1500 }, async () => {
  const input = new PassThrough();
  const output = new PassThrough();
  const result = readProductionUrl(input, output);
  const value = "postgresql://fixture:fixture@example.invalid/neondb";
  input.write(value + "\r\n");
  assert.equal(await result, value);
  const prompt = output.read().toString();
  assert.match(prompt, /Enter starts migrations/);
  assert.ok(!prompt.includes("fixture"));
  assert.ok(input.isPaused());
});

test("plans only missing project migrations for empty, partial and current production", () => {
  const files = projectMigrations();
  const history = files.map(f => ({ hash: f.hash, created_at: String(f.folderMillis) }));
  const base = ["notes", "account", "user", "session", "verification"];
  const all = [...base, "docs_pages", "docs_feedback", "docs_page_revisions", "docs_settings"];
  assert.equal(pendingMigrations(files, [], []).length, 2);
  assert.deepEqual(pendingMigrations(files, history.slice(0, 1), base), files.slice(1));
  assert.deepEqual(pendingMigrations(files, history, all), []);
  assert.throws(() => pendingMigrations(files, [], all), /schema/);
  assert.throws(() => pendingMigrations(files, history, base), /schema/);
  assert.throws(() => pendingMigrations(files, history.slice(1), base), /history/);
  assert.throws(() => pendingMigrations(files, [...history, history[1]], all), /history/);
  assert.throws(() => pendingMigrations(files, [{ ...history[0], hash: "different" }], base), /history/);
});

function fixture() {
  const pages = roots.flatMap((course, i) => [
    { course, id: course, parent_id: null, data: "root" + i },
    { course, id: "topic" + i, parent_id: course, data: "section" + i },
    { course, id: "lesson" + i, parent_id: "topic" + i, data: "autosave" + i, status: "draft" },
  ]);
  const revisions = pages.flatMap(p => [1, 2].map(n => ({ id: p.id + n, page_id: p.id, data: "history" + n })));
  return { pages, revisions };
}

test("preserves drafts, current autosaves and every historical version", () => {
  const data = fixture();
  assert.deepEqual(describe(data).map(r => [r.pages, r.leaves, r.revisions]), [[3, 1, 6], [3, 1, 6]]);
  assert.deepEqual(plan(data, { pages: [], revisions: [] }), data);
  assert.deepEqual(plan(data, fixture()), { pages: [], revisions: [] });
  const partial = fixture();
  const absent = partial.revisions.pop();
  assert.deepEqual(plan(data, partial), { pages: [], revisions: [absent] });
});

test("stops on missing source, conflicting edits, extra children or different history", () => {
  assert.throws(() => plan({ pages: [], revisions: [] }, fixture()), /Missing/);
  for (const key of ["pages", "revisions"]) {
    const other = fixture();
    other[key][1].data = "production edit";
    assert.throws(() => plan(fixture(), other), /different/);
    const extra = fixture();
    extra[key].push({ id: "unexpected", data: "production only" });
    assert.throws(() => plan(fixture(), extra), /different/);
  }
});

test("pins development, rejects direct and pooled aliases, requires a separate Neon endpoint", () => {
  const host = "ep-source-pooler.test.neon.tech";
  const url = name => "postgresql://fixture:fixture@" + name + "/neondb";
  assert.throws(() => connections(url(host), host, url(host)));
  assert.throws(() => connections(url(host), host, url("ep-source.test.neon.tech")));
  assert.throws(() => connections(url(host), "ep-other.test.neon.tech", url("ep-prod.test.neon.tech")));
  assert.throws(() => connections(url(host), host, url("localhost")));
  const { production } = connections(url(host), host, url("ep-prod.test.neon.tech"));
  assert.equal(production.ssl.rejectUnauthorized, true);
});
