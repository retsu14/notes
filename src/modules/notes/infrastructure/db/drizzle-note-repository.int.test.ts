import { sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createDb } from "@/shared/infrastructure/db/create-db";
import type { DbContext } from "@/shared/infrastructure/db/db-context";
import { assertLocalDatabase } from "@/shared/infrastructure/db/local-guard";
import { Note } from "../../domain/note";
import { noteId } from "../../domain/note-id";
import { DrizzleNoteRepository } from "./drizzle-note-repository";

const url = process.env.TEST_DATABASE_URL ?? "";
let ctx: DbContext;
let repo: DrizzleNoteRepository;

const t0 = new Date("2026-01-01T00:00:00Z");
const make = (n: number, ownerId = "alice") =>
  Note.create({
    id: noteId(`00000000-0000-4000-8000-${String(n).padStart(12, "0")}`),
    ownerId,
    title: `note ${n}`,
    body: "body",
    now: new Date(t0.getTime() + n * 1000),
  });

beforeAll(async () => {
  if (!url) throw new Error("TEST_DATABASE_URL is not set (see .env.development.example)");
  assertLocalDatabase(url);
  if (!new URL(url).pathname.endsWith("_test")) throw new Error("TEST_DATABASE_URL must point at a *_test database");
  ctx = createDb(url);
  await migrate(ctx.db as unknown as NodePgDatabase, { migrationsFolder: "./drizzle" });
  repo = new DrizzleNoteRepository(ctx);
});

beforeEach(async () => {
  await ctx.db.execute(sql`truncate table notes`);
});

afterAll(async () => {
  await ctx?.close();
});

describe("DrizzleNoteRepository (real Postgres, notes_test)", () => {
  it("saves and loads a note unchanged", async () => {
    const note = make(1);
    await repo.save(note);
    const loaded = await repo.findById(note.id);
    expect(loaded?.toSnapshot()).toEqual(note.toSnapshot());
  });

  it("returns null for an unknown id", async () => {
    expect(await repo.findById(noteId("11111111-1111-4111-8111-111111111111"))).toBeNull();
  });

  it("save updates an existing note instead of inserting a duplicate", async () => {
    const note = make(1);
    await repo.save(note);
    note.edit({ title: "renamed" }, new Date("2026-02-01T00:00:00Z"));
    await repo.save(note);
    const all = await repo.findByOwner("alice");
    expect(all).toHaveLength(1);
    expect(all[0].title.value).toBe("renamed");
  });

  it("lists only the owner's notes, newest first", async () => {
    await repo.save(make(1));
    await repo.save(make(2));
    await repo.save(make(3, "bob"));
    const titles = (await repo.findByOwner("alice")).map((n) => n.title.value);
    expect(titles).toEqual(["note 2", "note 1"]);
  });

  it("deletes a note", async () => {
    const note = make(1);
    await repo.save(note);
    await repo.delete(note.id);
    expect(await repo.findById(note.id)).toBeNull();
  });

  it("commits everything inside tx.run when it succeeds", async () => {
    await ctx.run(async () => {
      await repo.save(make(1));
      await repo.save(make(2));
    });
    expect(await repo.findByOwner("alice")).toHaveLength(2);
  });

  it("rolls everything back when tx.run throws", async () => {
    await expect(
      ctx.run(async () => {
        await repo.save(make(1));
        throw new Error("boom");
      }),
    ).rejects.toThrow("boom");
    expect(await repo.findByOwner("alice")).toHaveLength(0);
  });
});
