import assert from "node:assert/strict";
import { test } from "node:test";
import { setup } from "./setup.mjs";

const fixture = {
  ownerId: "fixture", email: "owner@example.test",
  pages: Array.from({length: 8}, (_, id) => ({id})),
  revisions: Array.from({length: 16}, (_, id) => ({id})),
};
const password = "test fixture only";
const empty = { pages: 0, revisions: 0, matched: 0, linked: 0 };

function memoryClient() {
  return {
    calls: [], state: empty,
    async query(sql, values) {
      this.calls.push(sql);
      if (sql.startsWith("SELECT 1")) return { rowCount: this.hash ? 1 : 0 };
      if (sql.startsWith("INSERT INTO public.account")) this.hash = values[3];
      if (sql.startsWith("SELECT a.password")) return { rows: [{password: this.hash}] };
      if (sql.startsWith("SELECT (SELECT")) return { rows: [this.state] };
      if (sql.startsWith("INSERT INTO public.docs_pages")) {
        assert.deepEqual(JSON.parse(values[0]), fixture.pages);
      }
      if (sql.startsWith("INSERT INTO public.docs_page_revisions")) {
        assert.deepEqual(JSON.parse(values[0]), fixture.revisions);
        if (this.fail) throw Error("test failure");
        this.state = {pages: 8, revisions: 16, matched: 8, linked: 16};
      }
    },
  };
}

test("one commit for both credentials and lessons, repeat does not insert", async () => {
  const db = memoryClient();
  await setup(db, fixture, password);
  assert.equal(db.calls.at(-1), "COMMIT");
  assert.equal(db.calls.filter(q => q.startsWith("INSERT")).length, 4);
  db.calls = [];
  await setup(db, fixture, password);
  assert.equal(db.calls.at(-1), "COMMIT");
  assert.ok(!db.calls.some(q => q.startsWith("INSERT")));
  await assert.rejects(setup(db, fixture, "wrong password"), /verification failed/);
  assert.equal(db.calls.at(-1), "ROLLBACK");
});

test("conflicts preserve existing content and roll back owner insertion", async () => {
  const db = memoryClient();
  db.state = {...empty, pages: 1};
  await assert.rejects(setup(db, fixture, password), /different lessons/);
  assert.ok(!db.calls.some(q => q.startsWith("INSERT INTO public.docs")));
  assert.equal(db.calls.at(-1), "ROLLBACK");
});

test("failure during revision import rolls back the whole transaction", async () => {
  const db = memoryClient();
  db.fail = true;
  await assert.rejects(setup(db, fixture, password), /test failure/);
  assert.equal(db.calls.at(-1), "ROLLBACK");
});
