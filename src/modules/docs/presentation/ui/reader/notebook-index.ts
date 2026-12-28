import type { NavDto } from "../../../application/dto";

export function sameSubject(path: string, other: string) {
  return path.split("/", 1)[0] === other.split("/", 1)[0];
}

export function collectPages(tree: NavDto[]) {
  const entries: { node: NavDto; trail: string; group: string }[] = [];
  const groups: { key: string; title: string; count: number }[] = [];
  function visit(node: NavDto, group: string, trail: string) {
    entries.push({ node, group, trail });
    const prefix = trail ? trail + " / " + node.title : node.title;
    for (const child of node.children) visit(child, group, prefix);
  }
  let singles = 0;
  for (const root of tree) {
    if (root.children.length || root.path.startsWith("subject-")) {
      const start = entries.length;
      visit(root, root.path, "");
      groups.push({ key: root.path, title: root.title, count: entries.length - start });
    } else {
      visit(root, "@notes", "");
      singles++;
    }
  }
  if (singles) groups.push({ key: "@notes", title: "Standalone notes", count: singles });
  return { groups, entries };
}

export function selectPages(index: ReturnType<typeof collectPages>, subject: string, latest: boolean, requested: number) {
  const group = index.groups.find(g => g.key === subject);
  const rows = group ? index.entries.filter(e => e.group === subject) : index.entries;
  const ordered = latest ? [...rows].sort((a, b) => b.node.updatedAt.localeCompare(a.node.updatedAt)) : rows;
  const size = 10;
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const page = Number.isSafeInteger(requested) ? Math.min(pages, Math.max(1, requested)) : 1;
  return { group, page, pages, rows: ordered.slice((page - 1) * size, page * size) };
}
