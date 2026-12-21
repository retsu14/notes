import { describe, expect, it } from "vitest";
import { ValidationError } from "@/shared/domain/errors";
import type { Block } from "./blocks";
import { Page } from "./page";
import { pageId } from "./page-id";

const ID = pageId("00000000-0000-4000-8000-000000000001");
const T0 = new Date("2026-01-01T00:00:00Z");
const T1 = new Date("2026-01-02T00:00:00Z");
const body = (text: string): Block[] => [{ id: "b1", type: "paragraph", content: [{ type: "text", text }] }];

const make = (over: Partial<Parameters<typeof Page.create>[0]> = {}) =>
  Page.create({ id: ID, parentId: null, slug: "get-started", title: " Get started ", position: 0, authorId: "u1", now: T0, ...over });

describe("Page", () => {
  it("starts as a public draft at version 1 and records page.created", () => {
    const p = make();
    const s = p.toSnapshot();
    expect(s).toMatchObject({ title: "Get started", status: "draft", visibility: "public", version: 1, publishedAt: null });
    expect(p.pullEvents().map((e) => e.name)).toEqual(["page.created"]);
  });

  it("validates title, slug, summary and visibility", () => {
    expect(() => make({ title: "  " })).toThrow(ValidationError);
    expect(() => make({ slug: "Not A Slug" })).toThrow(ValidationError);
    expect(() => make({ slug: "search" })).toThrow(/reserved/);
    expect(() => make({ summary: "x".repeat(301) })).toThrow(ValidationError);
    expect(() => make({ visibility: "everyone" })).toThrow(ValidationError);
  });

  it("edit bumps the version, derives search text and records page.updated", () => {
    const p = make();
    p.pullEvents();
    expect(p.edit({ content: body("hello docs") }, T1)).toBe(true);
    const s = p.toSnapshot();
    expect(s.version).toBe(2);
    expect(s.contentText).toBe("hello docs");
    expect(s.updatedAt).toEqual(T1);
    expect(p.pullEvents().map((e) => e.name)).toEqual(["page.updated"]);
  });

  it("edit with no real change does nothing", () => {
    const p = make({ content: body("same") });
    p.pullEvents();
    expect(p.edit({ title: "Get started", content: body("same") }, T1)).toBe(false);
    expect(p.version).toBe(1);
    expect(p.pullEvents()).toEqual([]);
  });

  it("edit changes nothing when one value is invalid", () => {
    const p = make();
    expect(() => p.edit({ title: "New", visibility: "nope" }, T1)).toThrow(ValidationError);
    expect(p.title).toBe("Get started");
  });

  it("publishing sets publishedAt once and records page.published", () => {
    const p = make();
    p.pullEvents();
    p.changeStatus("published", T1);
    expect(p.toSnapshot().publishedAt).toEqual(T1);
    p.changeStatus("draft", new Date("2026-01-03T00:00:00Z"));
    p.changeStatus("published", new Date("2026-01-04T00:00:00Z"));
    expect(p.toSnapshot().publishedAt).toEqual(T1);
    expect(p.pullEvents().filter((e) => e.name === "page.published")).toHaveLength(2);
  });
});
