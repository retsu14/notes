import { expect, it } from "vitest";
import type { NavDto } from "../../../application/dto";
import { outline } from "./organizer";
import { placement } from "./drop";

function node(path: string, children: NavDto[] = []): NavDto {
  return { id:path, parentId:null, path, children, title:path, summary:"", visibility:"public", status:"draft", updatedAt:"" };
}
const [math, algebra, x, y, geometry, art, paint, note] = outline([
  node("m", [node("m/a", [node("m/a/x"),node("m/a/y")]), node("m/unit-g")]),
  node("art", [node("art/unit-p")]), node("note"),
]);

it("reorders at every level using the post-removal index", () => {
  expect(placement(math, art, .9)?.move).toEqual({id:"m", parentId:null, index:1});
  expect(placement(geometry, algebra, .1)?.move.index).toBe(0);
  expect(placement(x, y, .8)?.move.index).toBe(1);
  expect(placement(x, y, .1)).toBeNull();
});
it("moves units and lessons between branches and makes edge drops siblings", () => {
  expect(placement(algebra, art, .5)?.move).toEqual({id:"m/a", parentId:"art", index:1});
  expect(placement(y, paint, .5)?.move.parentId).toBe(paint.node.id);
  expect(placement(y, paint, .1)?.move.parentId).toBe(art.node.id);
  expect(placement(x, math, .5)?.move.index).toBe(2);
});
it("rejects cycles and implicit changes of kind", () => {
  for (const [a,b] of [[math,x],[algebra,y],[x,note],[art,algebra],[geometry,x],[x,x]]) {
    expect(placement(a,b,.5)).toBeNull();
  }
});
