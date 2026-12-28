import { describe, expect, it } from "vitest";
import { buildTree, neighbours, pathSegments, resolvePath, visibleNodes, wouldCreateCycle, type PageNode } from "./page-tree";

const n = (id: string, parentId: string | null, over: Partial<PageNode> = {}): PageNode => ({
  id, parentId, slug: id, title: id, summary: "", status: "published", visibility: "public", position: 0, updatedAt: new Date(0), ...over,
});
const nodes = [n("guide", null), n("intro", "guide", { position: 0 }), n("setup", "guide", { position: 1 }), n("ref", null, { position: 1 })];

describe("page tree", () => {
  it("builds paths and orders siblings by position", () => {
    const tree = buildTree(nodes);
    expect(tree.map((t) => t.path)).toEqual(["guide", "ref"]);
    expect(tree[0].children.map((c) => c.path)).toEqual(["guide/intro", "guide/setup"]);
  });

  it("resolves url segments to a page and back", () => {
    expect(resolvePath(["guide", "setup"], nodes)?.id).toBe("setup");
    expect(resolvePath(["guide", "nope"], nodes)).toBeNull();
    expect(pathSegments("setup", nodes)).toEqual(["guide", "setup"]);
  });

  it("detects moves that would create a cycle", () => {
    expect(wouldCreateCycle("guide", "setup", nodes)).toBe(true);
    expect(wouldCreateCycle("guide", "guide", nodes)).toBe(true);
    expect(wouldCreateCycle("setup", "ref", nodes)).toBe(false);
    expect(wouldCreateCycle("setup", null, nodes)).toBe(false);
  });

  it("hides drafts, members-only and staff-only pages from the right viewers, with their subtree", () => {
    const mixed = [
      n("a", null), n("a1", "a", { status: "draft" }), n("a1x", "a1"),
      n("m", null, { visibility: "members" }), n("s", null, { visibility: "staff" }),
    ];
    const ids = (v: Parameters<typeof visibleNodes>[1]) => visibleNodes(mixed, v).map((x) => x.id);
    expect(ids({ role: null })).toEqual(["a"]);
    expect(ids({ role: "student" })).toEqual(["a", "m"]);
    expect(ids({ role: "teacher" })).toEqual(["a", "m"]);
    expect(ids({ role: "admin" })).toEqual(["a", "a1", "a1x", "m", "s"]);
  });

  it("finds previous and next page in reading order", () => {
    const tree = buildTree(nodes);
    expect(neighbours("intro", tree)).toMatchObject({ prev: { id: "guide" }, next: { id: "setup" } });
    expect(neighbours("guide", tree).prev).toBeNull();
    expect(neighbours("ref", tree).next).toBeNull();
  });
});
