import { sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { user } from "@/shared/infrastructure/auth/auth.schema";
import { createDb } from "@/shared/infrastructure/db/create-db";
import type { DbContext } from "@/shared/infrastructure/db/db-context";
import { assertLocalDatabase } from "@/shared/infrastructure/db/local-guard";
import { coursePages } from "../../application/courses/catalog";
import { im1 } from "../../application/courses/im1";
import { im2 } from "../../application/courses/im2";
import { ImportCourse } from "../../application/courses/import-course";
import { makeDocsDeps } from "../../application/testing/in-memory";
import { Page } from "../../domain/page";
import { pageId } from "../../domain/page-id";
import { parseSettings } from "../../domain/site-settings";
import {
  DrizzleCourseWriter, DrizzleFeedbackRepository, DrizzlePageRepository, DrizzlePageSearch, DrizzleRevisionRepository,
  DrizzleSettingsRepository, DrizzleUserDirectory,
} from "./drizzle-docs-repositories";

const url = process.env.TEST_DATABASE_URL ?? "";
let ctx: DbContext;
let pages: DrizzlePageRepository;

const id = (n: number) => pageId(`00000000-0000-4000-8000-${String(n).padStart(12, "0")}`);
const t0 = new Date("2026-01-01T00:00:00Z");
const text = (t: string) => [{ id: "b", type: "paragraph", content: [{ type: "text" as const, text: t }] }];
const make = (n: number, over: Partial<Parameters<typeof Page.create>[0]> = {}) =>
  Page.create({ id: id(n), parentId: null, slug: `p${n}`, title: `Page ${n}`, position: n, authorId: "u1", now: t0, ...over });

beforeAll(async () => {
  if (!url) throw new Error("TEST_DATABASE_URL is not set (see .env.development.example)");
  assertLocalDatabase(url);
  if (!new URL(url).pathname.endsWith("_test")) throw new Error("TEST_DATABASE_URL must point at a *_test database");
  ctx = createDb(url);
  await migrate(ctx.db as unknown as NodePgDatabase, { migrationsFolder: "./drizzle" });
  pages = new DrizzlePageRepository(ctx);
});

beforeEach(async () => {
  await ctx.db.execute(sql`truncate table docs_pages, docs_settings, "user" cascade`);
});

afterAll(async () => {
  await ctx?.close();
});

describe("DrizzlePageRepository", () => {
  it("round-trips a page including its content", async () => {
    await pages.save(make(1, { content: text("hello"), summary: "s", visibility: "members" }));
    const back = (await pages.findById(id(1)))!.toSnapshot();
    expect(back).toMatchObject({ title: "Page 1", summary: "s", visibility: "members", contentText: "hello", status: "draft" });
    expect(back.content).toEqual(text("hello"));
  });

  it("upsert keeps tree position: an autosave cannot undo a move", async () => {
    await pages.save(make(1));
    await pages.save(make(2));
    await pages.updateOrder([{ id: id(1), parentId: id(2), position: 5 }]);
    const p = (await pages.findById(id(1)))!;
    p.edit({ title: "Renamed" }, t0);
    await pages.save(p);
    expect((await pages.findById(id(1)))!.toSnapshot()).toMatchObject({ title: "Renamed", parentId: id(2), position: 5 });
  });

  it("refuses two top-level pages, or two siblings, with the same slug", async () => {
    await pages.save(make(1, { slug: "same" }));
    await expect(pages.save(make(2, { slug: "same" }))).rejects.toThrow();
    await pages.save(make(3, { slug: "child", parentId: id(1) }));
    await expect(pages.save(make(4, { slug: "child", parentId: id(1) }))).rejects.toThrow();
    await pages.save(make(5, { slug: "same", parentId: id(1) })); // same slug under another parent is fine
  });

  it("lists nodes without content and deletes", async () => {
    await pages.save(make(1));
    expect(await pages.findAllNodes()).toHaveLength(1);
    await pages.delete(id(1));
    expect(await pages.findAllNodes()).toEqual([]);
  });

  it("will not delete a page that still has children (database backstop)", async () => {
    await pages.save(make(1));
    await pages.save(make(2, { slug: "c", parentId: id(1) }));
    await expect(pages.delete(id(1))).rejects.toThrow();
  });
});

describe("revisions, feedback, settings", () => {
  it("lists revisions newest first and deletes them with their page", async () => {
    await pages.save(make(1));
    const revs = new DrizzleRevisionRepository(ctx);
    const rev = (n: number) => ({
      id: `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`, pageId: id(1), version: n, title: "T", summary: "",
      content: text(`v${n}`), authorId: "u1", note: `n${n}`, createdAt: new Date(t0.getTime() + n * 1000),
    });
    await revs.add(rev(1));
    await revs.add(rev(2));
    expect((await revs.listForPage(id(1), 10)).map((r) => r.note)).toEqual(["n2", "n1"]);
    expect((await revs.findById(rev(1).id))?.content).toEqual(text("v1"));
    await pages.delete(id(1));
    expect(await revs.listForPage(id(1), 10)).toEqual([]);
  });

  it("counts feedback", async () => {
    await pages.save(make(1));
    const fb = new DrizzleFeedbackRepository(ctx);
    await fb.add({ pageId: id(1), userId: null, helpful: true, comment: "", createdAt: t0 });
    await fb.add({ pageId: id(1), userId: "u", helpful: true, comment: "", createdAt: t0 });
    await fb.add({ pageId: id(1), userId: "u", helpful: false, comment: "x", createdAt: t0 });
    expect(await fb.counts(id(1))).toEqual({ helpful: 2, notHelpful: 1 });
  });

  it("stores settings as one row and falls back to null when empty", async () => {
    const repo = new DrizzleSettingsRepository(ctx);
    expect(await repo.get()).toBeNull();
    await repo.save(parseSettings({ title: "A", accent: "#112233" }));
    await repo.save(parseSettings({ title: "B", accent: "#112233", links: [{ label: "x", href: "/x" }] }));
    expect(await repo.get()).toMatchObject({ title: "B", links: [{ label: "x", href: "/x" }] });
  });
});

describe("Course import", () => {
  it("inserts the entire hierarchy with revisions and rejects duplicate imports", async () => {
    const courses = [im1, im2].map(coursePages);
    const deps = { ...makeDocsDeps(), pages, courses };
    const writer = new DrizzleCourseWriter(ctx);
    const importer = new ImportCourse(deps, writer);
    const actor = { role: "admin", userId: "test-owner" };
    await importer.execute({ slug: "im1" }, actor);
    await importer.execute({ slug: "im2" }, actor);
    expect(await pages.findAllNodes()).toHaveLength(54);
    const lessons = courses.flat().filter(p => p.slug.startsWith("week-"));
    expect(lessons).toHaveLength(36);
    for (const lesson of lessons) {
      const stored = await pages.findById(lesson.id);
      expect(stored?.toSnapshot().content).toEqual(lesson.content);
      expect(stored?.status).toBe("published");
    }
    const last = courses[0][26];
    const revisions = await new DrizzleRevisionRepository(ctx).listForPage(last.id, 2);
    expect(revisions).toHaveLength(1);
    expect(revisions[0].content).toEqual(last.content);
    await expect(importer.execute({ slug: "im1" }, actor)).rejects.toThrow();
    expect((await pages.findById(last.id))?.status).toBe("published");
  });
});

describe("DrizzlePageSearch", () => {
  it("finds by whole word, by title fragment, and ranks title matches first", async () => {
    await pages.save(make(1, { title: "Photosynthesis", content: text("plants make sugar") }));
    await pages.save(make(2, { title: "Biology notes", content: text("chapter on photosynthesis in leaves") }));
    await pages.save(make(3, { title: "Chemistry", content: text("acids and bases") }));
    const search = new DrizzlePageSearch(ctx);
    const hits = await search.search("photosynthesis", 10);
    expect(hits.map((h) => h.id)).toEqual([id(1), id(2)]);
    expect((await search.search("photosynthesis", 1, [id(2)])).map(h => h.id)).toEqual([id(2)]);
    expect(await search.search("photosynthesis", 1, [])).toEqual([]);
    expect((await search.search("chem", 10)).map((h) => h.id)).toEqual([id(3)]);
    expect(await search.search("100%_", 10)).toEqual([]);
  });
});

describe("DrizzleUserDirectory", () => {
  it("lists users with roles, changes a role and counts admins", async () => {
    const row = (n: string, role: string) => ({ id: n, name: n, email: `${n}@example.test`, role });
    await ctx.db.insert(user).values([row("a", "admin"), row("b", "student")]);
    const dir = new DrizzleUserDirectory(ctx);
    expect((await dir.list()).map((u) => [u.id, u.role])).toEqual([["a", "admin"], ["b", "student"]]);
    expect(await dir.countAdmins()).toBe(1);
    await dir.setRole("b", "teacher");
    expect((await dir.find("b"))?.role).toBe("teacher");
    expect(await dir.find("missing")).toBeNull();
  });
});
