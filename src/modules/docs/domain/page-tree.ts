import { canSee, type Viewer } from "./access";
import type { PageStatus, Visibility } from "./page";

/** A page without its content: enough to build navigation and resolve URLs. */
export interface PageNode {
  id: string;
  parentId: string | null;
  slug: string;
  title: string;
  summary: string;
  status: PageStatus;
  visibility: Visibility;
  position: number;
  updatedAt: Date;
}

export interface TreeNode extends PageNode {
  /** URL path below /docs, for example "architecture/layers". */
  path: string;
  children: TreeNode[];
}

const bySiblingOrder = (a: PageNode, b: PageNode) => a.position - b.position || a.title.localeCompare(b.title);

export function childrenOf(parentId: string | null, nodes: readonly PageNode[]): PageNode[] {
  return nodes.filter((n) => n.parentId === parentId).sort(bySiblingOrder);
}

/** Slugs from the root down to the page. Stops if the data contains a cycle. */
export function pathSegments(id: string, nodes: readonly PageNode[]): string[] {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const out: string[] = [];
  const seen = new Set<string>();
  let cur = byId.get(id);
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    out.unshift(cur.slug);
    cur = cur.parentId ? byId.get(cur.parentId) : undefined;
  }
  return out;
}

export function resolvePath(segments: readonly string[], nodes: readonly PageNode[]): PageNode | null {
  let parent: string | null = null;
  let found: PageNode | null = null;
  for (const seg of segments) {
    found = nodes.find((n) => n.parentId === parent && n.slug === seg) ?? null;
    if (!found) return null;
    parent = found.id;
  }
  return found;
}

/** True when making `newParentId` the parent of `id` would put a page below itself. */
export function wouldCreateCycle(id: string, newParentId: string | null, nodes: readonly PageNode[]): boolean {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const seen = new Set<string>();
  let cur = newParentId;
  while (cur && !seen.has(cur)) {
    if (cur === id) return true;
    seen.add(cur);
    cur = byId.get(cur)?.parentId ?? null;
  }
  return false;
}

export function buildTree(nodes: readonly PageNode[], parentId: string | null = null, prefix = ""): TreeNode[] {
  return childrenOf(parentId, nodes).map((n) => {
    const path = prefix ? `${prefix}/${n.slug}` : n.slug;
    return { ...n, path, children: buildTree(nodes, n.id, path) };
  });
}

/** Only what this viewer may see. A hidden page hides everything below it too. */
export function visibleNodes(nodes: readonly PageNode[], viewer: Viewer): PageNode[] {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const ok = new Map<string, boolean>();
  const visible = (n: PageNode, depth = 0): boolean => {
    const cached = ok.get(n.id);
    if (cached !== undefined) return cached;
    const parent = n.parentId ? byId.get(n.parentId) : undefined;
    const result = canSee(n, viewer) && (!parent || (depth < 50 && visible(parent, depth + 1)));
    ok.set(n.id, result);
    return result;
  };
  return nodes.filter((n) => visible(n));
}

/** Previous and next readable page in reading order (depth-first). */
export function neighbours(id: string, tree: readonly TreeNode[]): { prev: TreeNode | null; next: TreeNode | null } {
  const flat: TreeNode[] = [];
  const walk = (list: readonly TreeNode[]) => {
    for (const n of list) {
      flat.push(n);
      walk(n.children);
    }
  };
  walk(tree);
  const i = flat.findIndex((n) => n.id === id);
  return { prev: i > 0 ? flat[i - 1] : null, next: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null };
}
