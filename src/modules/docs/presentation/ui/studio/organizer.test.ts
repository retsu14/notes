import { describe, expect, it } from "vitest";
import type { NavDto } from "../../../application/dto";
import { destinations, draft, outline } from "./organizer";

function node(path: string, children: NavDto[] = []): NavDto {
  return { id: path, parentId: null, path, title: path.split("/").at(-1)!, children,
    status: "draft", visibility: "public", updatedAt: "", summary: "" };
}

describe("Studio organizer", () => {
  const rows = outline([node("math", [node("math/direct"), node("math/algebra", [node("math/algebra/slope")])]), node("diary")]);
  it("recognizes legacy pages without rewriting them", () => {
    expect(rows.map(r => r.kind)).toEqual(["subject", "lesson", "unit", "lesson", "note"]);
    expect(rows[3].trail).toBe("math / algebra");
  });
  it("keeps empty containers distinct and avoids collisions", () => {
    const subject = draft("subject", "Physics", null, []);
    const unit = draft("unit", "Unit 1", "physics", []);
    expect(outline([node(subject.slug), node("physics", [node("physics/" + unit.slug)])]).map(r => r.kind)).toEqual(["subject","subject","unit"]);
    expect(draft("lesson", "Unit 1", "physics", []).slug).not.toMatch(/^unit-/);
    expect(draft("note", "Diary", null, rows)).toMatchObject({ slug: "diary-2", visibility: "staff", parentId: null });
  });
  it("offers only compatible destinations", () => {
    expect(destinations(rows, "unit")).toEqual([rows[0]]);
    expect(destinations(rows, "lesson")).toEqual([rows[0],rows[2]]);
    expect(destinations(rows, "lesson", rows[0])).toEqual([]);
    expect(destinations(rows, "note")).toEqual([]);
  });
});
