import type { NavDto } from "../../../application/dto";
import { slugify } from "../../../domain/slug";

export const types = {
  subject: { name: "Subject", plural: "Subjects", icon: "book" },
  unit: { name: "Unit", plural: "Units", icon: "folder" },
  lesson: { name: "Lesson", plural: "Lessons", icon: "page" },
  note: { name: "Personal note", plural: "Personal notes", icon: "edit" },
} as const;
export type Kind = keyof typeof types;
export const kinds = Object.keys(types) as Kind[];
export type Row = {
  node: NavDto; kind: Kind; depth: number; parent: NavDto | null;
  siblings: NavDto[]; index: number; trail: string; subjectId: string;
};

export function outline(tree: NavDto[]): Row[] {
  const rows: Row[] = [];
  function walk(siblings: NavDto[], parent: NavDto | null, depth: number, trail: string, subject: string) {
    siblings.forEach((node, index) => {
      const slug = node.path.split("/").at(-1)!;
      const kind = parent
        ? node.children.length || slug.startsWith("unit-") ? "unit" : "lesson"
        : node.children.length || slug.startsWith("subject-") ? "subject" : "note";
      const subjectId = subject || node.id;
      rows.push({ node, kind, depth, parent, index, siblings, trail, subjectId });
      if (node.children.length) walk(node.children, node, depth + 1, trail ? trail + " / " + node.title : node.title, subjectId);
    });
  }
  walk(tree, null, 0, "", "");
  return rows;
}

// The hierarchy identifies populated containers. Give newly created empty
// containers a readable slug so they remain identifiable across sessions.
export function draft(kind: Kind, title: string, parentId: string | null, rows: Row[]) {
  const base = slugify(title) || "page";
  const prefix = kind === "unit" || kind === "subject" ? kind + "-" : "";
  const address = prefix && !base.startsWith(prefix) ? prefix + base : base;
  const stem = (!prefix && /^(unit|subject)-/.test(base) ? kind + "-" + base : address)
    .slice(0, 72).replace(/-+$/, "");
  const taken = new Set(rows.filter(r => (r.parent?.id ?? null) === parentId).map(r => r.node.path.split("/").at(-1)));
  let slug = stem;
  for (let n = 2; taken.has(slug) || ["new", "search", "api"].includes(slug); n++) slug = stem + "-" + n;
  return { title: title.trim(), parentId, slug, visibility: kind === "note" ? "staff" : "public" };
}

export function destinations(rows: Row[], kind: Kind, moving?: Row) {
  return rows.filter(r => {
    if (moving && (r.node.id === moving.node.id || r.node.path.startsWith(moving.node.path + "/"))) return false;
    return (kind === "lesson" || kind === "unit") && (r.kind === "subject" || (kind === "lesson" && r.kind === "unit"));
  });
}
