import { beforeEach, describe, expect, it } from "vitest";
import { ForbiddenError } from "@/shared/application/errors";
import type { Actor } from "@/shared/application/ports";
import { ConflictError, NotFoundError, ValidationError } from "@/shared/domain/errors";
import { ChangeUserRole, UpdateSiteSettings } from "./admin";
import {
  ChangePageStatus, CreatePage, DeletePage, ListAllPages, ListRevisions, MovePage, RestoreRevision, UpdatePage,
} from "./authoring";
import { ExportPublicDocs, GetNavigation, GetPageByPath, SearchPages, SubmitFeedback } from "./reading";
import { makeDocsDeps } from "./testing/in-memory";

const admin: Actor = { userId: "admin1", role: "admin" };
const teacher: Actor = { userId: "teach1", role: "teacher" };
const student: Actor = { userId: "stud1", role: "student" };
const text = (t: string) => [{ id: "b", type: "paragraph", content: [{ type: "text", text: t }] }];

let d: ReturnType<typeof makeDocsDeps>;
let create: CreatePage, update: UpdatePage, status: ChangePageStatus, move: MovePage;
beforeEach(() => {
  d = makeDocsDeps();
  create = new CreatePage(d); update = new UpdatePage(d); status = new ChangePageStatus(d); move = new MovePage(d);
});

const publish = async (title: string, over: Record<string, unknown> = {}) => {
  const p = await create.execute({ title, content: text(`${title} body`), ...over }, admin);
  await status.execute({ id: p.id, status: "published" }, admin);
  return p;
};

describe("authoring permissions", () => {
  it("only admins can write", async () => {
    await expect(create.execute({ title: "x" }, teacher)).rejects.toBeInstanceOf(ForbiddenError);
    await expect(new ListAllPages(d).execute(undefined, teacher)).rejects.toBeInstanceOf(ForbiddenError);
    await expect(create.execute({ title: "x" }, student)).rejects.toBeInstanceOf(ForbiddenError);
    await expect(new ListAllPages(d).execute(undefined, student)).rejects.toBeInstanceOf(ForbiddenError);
    await expect(create.execute({ title: "x" }, admin)).resolves.toMatchObject({ title: "x", status: "draft" });
  });
});

describe("CreatePage", () => {
  it("derives a unique slug from the title and numbers siblings", async () => {
    const a = await create.execute({ title: "Get Started!" }, admin);
    const b = await create.execute({ title: "Get Started!" }, admin);
    expect([a.slug, b.slug]).toEqual(["get-started", "get-started-2"]);
    expect([a.position, b.position]).toEqual([0, 1]);
  });
  it("rejects a taken explicit slug and an unknown parent", async () => {
    await create.execute({ title: "A", slug: "a" }, admin);
    await expect(create.execute({ title: "B", slug: "a" }, admin)).rejects.toBeInstanceOf(ConflictError);
    await expect(create.execute({ title: "C", parentId: "00000000-0000-4000-8000-0000000000ff" }, admin)).rejects.toBeInstanceOf(NotFoundError);
  });
  it("records a first version", async () => {
    const p = await create.execute({ title: "A" }, admin);
    expect(await new ListRevisions(d).execute({ id: p.id }, admin)).toMatchObject({ revisions: [{ note: "Created", version: 1 }] });
  });
});

describe("UpdatePage and versions", () => {
  it("autosave does not add a version; saveVersion does", async () => {
    const p = await create.execute({ title: "A" }, admin);
    await update.execute({ id: p.id, content: text("draft 1") }, admin);
    expect((await new ListRevisions(d).execute({ id: p.id }, admin)).revisions).toHaveLength(1);
    await update.execute({ id: p.id, content: text("draft 2"), saveVersion: true, note: "tidy" }, admin);
    const { revisions } = await new ListRevisions(d).execute({ id: p.id }, admin);
    expect(revisions.map((r) => r.note)).toEqual(["tidy", "Created"]);
  });
  it("restores an older version as a new one", async () => {
    const p = await create.execute({ title: "A", content: text("one") }, admin);
    await update.execute({ id: p.id, content: text("two"), saveVersion: true }, admin);
    const first = (await new ListRevisions(d).execute({ id: p.id }, admin)).revisions.at(-1)!;
    const restored = await new RestoreRevision(d).execute({ id: p.id, revisionId: first.id }, admin);
    expect(JSON.stringify(restored.content)).toContain("one");
    expect((await new ListRevisions(d).execute({ id: p.id }, admin)).revisions[0].note).toMatch(/Restored version/);
  });
  it("blocks a slug change onto a sibling", async () => {
    await create.execute({ title: "A", slug: "a" }, admin);
    const b = await create.execute({ title: "B", slug: "b" }, admin);
    await expect(update.execute({ id: b.id, slug: "a" }, admin)).rejects.toBeInstanceOf(ConflictError);
  });
});

describe("MovePage and DeletePage", () => {
  it("reorders siblings and renumbers positions", async () => {
    const a = await create.execute({ title: "A" }, admin);
    const b = await create.execute({ title: "B" }, admin);
    const c = await create.execute({ title: "C" }, admin);
    await move.execute({ id: c.id, parentId: null, index: 0 }, admin);
    const { tree } = await new ListAllPages(d).execute(undefined, admin);
    expect(tree.map((n) => n.id)).toEqual([c.id, a.id, b.id]);
  });
  it("nests under another page, refuses cycles", async () => {
    const a = await create.execute({ title: "A" }, admin);
    const b = await create.execute({ title: "B" }, admin);
    await move.execute({ id: b.id, parentId: a.id, index: 0 }, admin);
    await expect(move.execute({ id: a.id, parentId: b.id, index: 0 }, admin)).rejects.toBeInstanceOf(ConflictError);
    expect((await new ListAllPages(d).execute(undefined, admin)).tree[0].children[0].path).toBe("a/b");
  });
  it("refuses to delete a page that has children", async () => {
    const a = await create.execute({ title: "A" }, admin);
    const b = await create.execute({ title: "B", parentId: a.id }, admin);
    await expect(new DeletePage(d).execute({ id: a.id }, admin)).rejects.toBeInstanceOf(ConflictError);
    await new DeletePage(d).execute({ id: b.id }, admin);
    await new DeletePage(d).execute({ id: a.id }, admin);
    expect((await new ListAllPages(d).execute(undefined, admin)).tree).toEqual([]);
  });
  it("rejects an unknown status", async () => {
    const a = await create.execute({ title: "A" }, admin);
    await expect(status.execute({ id: a.id, status: "live" }, admin)).rejects.toBeInstanceOf(ValidationError);
  });
});

describe("reading is filtered by who is looking", () => {
  it("signed-out sees public published pages only; students also see members pages", async () => {
    await publish("Open");
    await publish("Course notes", { visibility: "members" });
    await publish("Staff only", { visibility: "staff" });
    await create.execute({ title: "Draft" }, admin);
    const nav = new GetNavigation(d);
    const titles = async (a: Actor | null) => (await nav.execute(undefined, a)).tree.map((n) => n.title);
    expect(await titles(null)).toEqual(["Open"]);
    expect(await titles(student)).toEqual(["Open", "Course notes"]);
    expect(await titles(admin)).toEqual(["Open", "Course notes", "Staff only", "Draft"]);
  });
  it("a hidden page is 'not found', not 'forbidden'", async () => {
    await publish("Course notes", { visibility: "members" });
    const get = new GetPageByPath(d);
    await expect(get.execute({ segments: ["course-notes"] }, null)).rejects.toBeInstanceOf(NotFoundError);
    await expect(get.execute({ segments: ["course-notes"] }, student)).resolves.toMatchObject({ page: { title: "Course notes" } });
  });
  it("gives headings, breadcrumbs and previous/next", async () => {
    const guide = await publish("Guide");
    const intro = await publish("Intro", { parentId: guide.id, content: [{ id: "h", type: "heading", props: { level: 2 }, content: [{ type: "text", text: "Why" }] }] });
    await publish("Setup", { parentId: guide.id });
    const view = await new GetPageByPath(d).execute({ segments: ["guide", "intro"] }, null);
    expect(view.page.id).toBe(intro.id);
    expect(view.headings).toEqual([{ id: "why", level: 2, text: "Why" }]);
    expect(view.breadcrumbs).toEqual([{ title: "Guide", path: "guide" }]);
    expect(view.prev?.path).toBe("guide");
    expect(view.next?.path).toBe("guide/setup");
  });
  it("scopes search before ranking limits and includes nested visible lessons", async () => {
    for (let i = 0; i < 41; i++) await publish("Other example " + i);
    const math = await publish("Mathematics");
    const unit = await publish("Geometry", { parentId: math.id });
    await publish("Angles", { parentId: unit.id, content: text("Worked example") });
    await publish("Private example", { parentId: math.id, visibility: "staff" });
    const search = new SearchPages(d);
    const input = { query: "example", subject: "mathematics" };
    expect((await search.execute(input, null)).results.map(r => r.path)).toEqual(["mathematics/geometry/angles"]);
    expect((await search.execute(input, admin)).results).toHaveLength(2);
    expect((await search.execute({ ...input, subject: "math" }, null)).results).toEqual([]);
    expect((await search.execute({ query: "example" }, null)).results).toHaveLength(8);
  });
  it("search never returns pages the reader cannot see", async () => {
    await publish("Public lesson", { content: text("photosynthesis basics") });
    await publish("Exam answers", { visibility: "staff", content: text("photosynthesis answers") });
    const search = new SearchPages(d);
    expect((await search.execute({ query: "photosynthesis" }, null)).results.map((r) => r.title)).toEqual(["Public lesson"]);
    expect((await search.execute({ query: "photosynthesis" }, admin)).results).toHaveLength(2);
    expect((await search.execute({ query: "p" }, null)).results).toEqual([]);
  });
  it("public export lists only public published pages", async () => {
    await publish("Open"); await publish("Members", { visibility: "members" });
    const out = await new ExportPublicDocs(d).execute({ withMarkdown: true });
    expect(out.map((e) => e.path)).toEqual(["open"]);
    expect(out[0].markdown).toContain("Open body");
  });
  it("feedback is accepted only for pages the reader can see", async () => {
    const open = await publish("Open"); const closed = await publish("Closed", { visibility: "members" });
    const fb = new SubmitFeedback(d);
    await fb.execute({ pageId: open.id, helpful: true }, null);
    await expect(fb.execute({ pageId: closed.id, helpful: true }, null)).rejects.toBeInstanceOf(NotFoundError);
    expect(await d.feedback.counts(open.id)).toEqual({ helpful: 1, notHelpful: 0 });
  });
});

describe("admin", () => {
  it("only admins change settings", async () => {
    await expect(new UpdateSiteSettings(d).execute({ title: "T" }, teacher)).rejects.toBeInstanceOf(ForbiddenError);
    await expect(new UpdateSiteSettings(d).execute({ title: "T" }, admin)).resolves.toMatchObject({ title: "T" });
  });
  it("cannot demote the owner even with another admin", async () => {
    d.users.add("admin1", "admin"); d.users.add("stud1", "student");
    const change = new ChangeUserRole(d);
    await expect(change.execute({ userId: "admin1", role: "student" }, admin)).rejects.toBeInstanceOf(ConflictError);
    await change.execute({ userId: "stud1", role: "admin" }, admin);
    await expect(change.execute({ userId: "admin1", role: "teacher" }, admin)).rejects.toBeInstanceOf(ConflictError);
    await expect(change.execute({ userId: "stud1", role: "boss" }, admin)).rejects.toBeInstanceOf(ValidationError);
  });
});
