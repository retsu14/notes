import { describe, expect, it } from "vitest";
import type { NavDto } from "../../../application/dto";
import { collectPages, sameSubject, selectPages } from "./notebook-index";

function page(path: string, children: NavDto[] = []): NavDto {
  return {
    id: path, path, title: path.split("/").pop()!, parentId: null, children,
    status: "published", visibility: "public", summary: "", updatedAt: "2026-01-01",
  };
}

describe("notebook index", () => {
  it("scopes navigation to the exact root, including nested units and sibling lessons", () => {
    expect(sameSubject("math", "math/geometry/angles")).toBe(true);
    expect(sameSubject("math/algebra", "math/geometry/angles")).toBe(true);
    expect(sameSubject("math/algebra", "math")).toBe(true);
    expect(sameSubject("math", "mathematics/geometry")).toBe(false);
    expect(sameSubject("math/probability", "writing")).toBe(false);
  });

  it("keeps all nested lessons in teaching order across pages", () => {
    const tree = Array.from({ length: 24 }, (_, i) => page("class" + i, [
      page("class" + i + "/unit", Array.from({ length: 45 }, (_, j) => page("class" + i + "/unit/topic" + j))),
    ]));
    const index = collectPages(tree);
    expect(index.entries).toHaveLength(1128);
    const last = selectPages(index, "class23", false, 999);
    expect(last.pages).toBe(5);
    expect(last.rows).toHaveLength(7);
    expect(last.rows.at(-1)?.trail).toBe("class23 / unit");
    expect(last.rows.at(-1)?.node.title).toBe("topic44");
    expect(selectPages(index, "missing", false, NaN).page).toBe(1);
  });

  it("keeps a newly published subject in the index before its first lesson", () => {
    expect(collectPages([page("subject-history")]).groups[0].key).toBe("subject-history");
  });

  it("keeps standalone notes and sorts a copy for latest first", () => {
    const index = collectPages([page("course", [page("course/topic")]), { ...page("journal"), updatedAt: "2026-02-05" }]);
    expect(selectPages(index, "", true, 1).rows[0].node.title).toBe("journal");
    expect(selectPages(index, "", false, 1).rows[0].node.title).toBe("course");
    expect(selectPages(index, "@notes", false, 1).rows).toHaveLength(1);
  });
});
