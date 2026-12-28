import type { Row } from "./organizer";

export function placement(source: Row, target: Row, fraction: number) {
  if (source.node.id === target.node.id || target.node.path.startsWith(source.node.path + "/")) return null;
  const root = source.depth === 0;
  const inside = !root && (target.kind === "subject" ||
    (target.kind === "unit" && source.kind === "lesson" && fraction > .23 && fraction < .77));
  const parent = inside ? target.node : target.parent;
  if (root !== !parent) return null;
  if (source.kind === "unit" && !inside && target.depth !== 1 && source.parent !== target.parent) return null;
  const zone = inside ? "inside" : fraction < .5 ? "before" : "after";
  // MovePage removes the source before applying the requested insertion index.
  const slot = inside ? target.node.children.length : target.index + Number(zone === "after");
  const same = source.parent === parent;
  const index = slot - Number(same && source.index < slot);
  if (same && index === source.index) return null;
  return {
    target: target.node.id, zone,
    label: (inside ? "Into" : zone === "before" ? "Before" : "After") + " “" + target.node.title + "”",
    move: { id: source.node.id, parentId: parent?.id ?? null, index },
  };
}
