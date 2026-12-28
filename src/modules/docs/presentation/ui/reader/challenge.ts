import type { NavDto } from "../../../application/dto";

export function challengePages(tree: NavDto[]) {
  const pages: NavDto[] = [];
  const titles = new Set<string>();
  const summaries = new Set<string>();
  function visit(nodes: NavDto[]) {
    for (const node of nodes) {
      if (node.visibility !== "public" || node.status !== "published") continue;
      if (node.children.length) { visit(node.children); continue; }
      const title = node.title.trim().toLowerCase();
      const summary = node.summary.trim().toLowerCase();
      if (!summary || summary.length > 130 || title.length > 40 || titles.has(title) || summaries.has(summary)) continue;
      titles.add(title);
      summaries.add(summary);
      pages.push(node);
    }
  }
  visit(tree);
  return pages;
}

export function question(pages: NavDto[], round: number) {
  const count = Math.min(pages.length, 3);
  if (count < 2) return null;
  const index = (round + 1) % pages.length;
  const position = (round + 1) % count;
  const choices = Array.from({length: count}, (_, i) => pages[(index + pages.length + i - position) % pages.length]);
  return { answer: pages[index], choices };
}
