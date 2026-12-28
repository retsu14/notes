import { Page } from "../../domain/page";
import { pageId } from "../../domain/page-id";
import type { PageNode } from "../../domain/page-tree";
import type { DocsDeps } from "../deps";
import { available } from "./catalog";

export async function readingSource(d: DocsDeps) {
  const stored = await d.pages.findAllNodes();
  const bundled = (d.courses ?? []).filter(b => available(b, stored)).flat();
  const lookup = new Map(bundled.map(p => [p.id, p]));
  const nodes: PageNode[] = [...bundled, ...stored];
  return {
    nodes,
    isBundled: (id: string) => lookup.has(pageId(id)),
    async load(raw: string) {
      const id = pageId(raw);
      const snapshot = lookup.get(id);
      return snapshot ? Page.rehydrate(snapshot) : d.pages.findById(id);
    },
    async search(query: string, ids?: string[]) {
      const term = query.toLowerCase();
      const matches = bundled.filter(p => !ids || ids.includes(p.id))
        .filter(p => (p.title + " " + p.summary + " " + p.contentText).toLowerCase().includes(term))
        .sort((a, b) => Number(b.title.toLowerCase().includes(term)) - Number(a.title.toLowerCase().includes(term)))
        .map(p => ({ id: p.id, title: p.title, snippet: p.summary }));
      const storedIds = ids?.filter(id => !lookup.has(pageId(id)));
      const hits = storedIds?.length === 0 ? [] : await d.search.search(query, 40, storedIds);
      const titles = matches.filter(p => p.title.toLowerCase().includes(term));
      return [...titles, ...hits, ...matches.slice(titles.length)];
    },
  };
}
