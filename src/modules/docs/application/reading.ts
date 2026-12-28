import { readingSource } from "./courses/reader";
import type { Actor } from "@/shared/application/ports";
import { NotFoundError, ValidationError } from "@/shared/domain/errors";
import { viewerOf } from "../domain/access";
import { blocksToMarkdown, extractHeadings } from "../domain/blocks";
import { buildTree, neighbours, pathSegments, resolvePath, visibleNodes } from "../domain/page-tree";
import { pageId } from "../domain/page-id";
import { DEFAULT_SETTINGS, type SiteSettings } from "../domain/site-settings";
import { type DocsDeps, type PublicUseCase } from "./deps";
import { toNavDto, toPageDto, type NavDto, type PageViewDto } from "./dto";

/** The navigation tree this reader is allowed to see. */
export class GetNavigation implements PublicUseCase<void, { tree: NavDto[] }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(_input: void, actor: Actor | null) {
    const source = await readingSource(this.d);
    const nodes = visibleNodes(source.nodes, viewerOf(actor));
    return { tree: buildTree(nodes).map(toNavDto) };
  }
}

/** One page by its URL segments. A page the reader may not see is "not found", never "forbidden". */
export class GetPageByPath implements PublicUseCase<{ segments: string[] }, PageViewDto> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { segments: string[] }, actor: Actor | null): Promise<PageViewDto> {
    const source = await readingSource(this.d);
    const nodes = visibleNodes(source.nodes, viewerOf(actor));
    const node = resolvePath(input.segments, nodes);
    if (!node) throw new NotFoundError("Page");
    const page = await source.load(node.id);
    if (!page) throw new NotFoundError("Page");
    const tree = buildTree(nodes);
    const segs = pathSegments(node.id, nodes);
    const crumbs = segs.slice(0, -1).map((_, i) => {
      const upTo = segs.slice(0, i + 1);
      const n = resolvePath(upTo, nodes);
      return { title: n?.title ?? upTo[i], path: upTo.join("/") };
    });
    const { prev, next } = neighbours(node.id, tree);
    const snapshot = page.toSnapshot();
    return {
      bundled: source.isBundled(node.id),
      page: toPageDto(snapshot, segs.join("/")),
      headings: extractHeadings(snapshot.content),
      breadcrumbs: crumbs,
      prev: prev ? { title: prev.title, path: prev.path } : null,
      next: next ? { title: next.title, path: next.path } : null,
    };
  }
}

/** The first readable page, for the /docs landing redirect. */
export class GetSiteSettings implements PublicUseCase<void, SiteSettings> {
  constructor(private readonly d: DocsDeps) {}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- the interface passes (input, actor); settings are public
  async execute(_input?: void, _actor?: Actor | null): Promise<SiteSettings> {
    return (await this.d.settings.get()) ?? DEFAULT_SETTINGS;
  }
}

export interface SearchResultDto {
  id: string;
  title: string;
  path: string;
  snippet: string;
}

export interface SearchInput {
  query: string;
  subject?: string;
}

export class SearchPages implements PublicUseCase<SearchInput, { results: SearchResultDto[] }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: SearchInput, actor: Actor | null) {
    const query = input.query.trim();
    if (query.length < 2) return { results: [] };
    if (query.length > 100) throw ValidationError.field("q", "Search text is too long");
    const source = await readingSource(this.d);
    const nodes = visibleNodes(source.nodes, viewerOf(actor));
    const byId = new Map(nodes.map((n) => [n.id, n]));
    // Restrict candidates before ranking so unrelated matches cannot fill the limit.
    if (input.subject !== undefined) {
      const root = resolvePath([input.subject], nodes);
      if (!root) return { results: [] };
      const children = new Map<string, string[]>();
      for (const node of nodes) {
        if (!node.parentId) continue;
        const ids = children.get(node.parentId) ?? [];
        ids.push(node.id);
        children.set(node.parentId, ids);
      }
      const allowed = new Set([root.id]);
      for (const id of allowed) {
        for (const child of children.get(id) ?? []) allowed.add(child);
      }
      for (const id of byId.keys()) if (!allowed.has(id)) byId.delete(id);
    }
    const hits = await source.search(query, input.subject === undefined ? undefined : [...byId.keys()]);
    const results: SearchResultDto[] = [];
    for (const h of hits) {
      const n = byId.get(h.id);
      if (!n) continue;
      results.push({ id: n.id, title: n.title, path: pathSegments(n.id, nodes).join("/"), snippet: h.snippet });
      if (results.length >= 8) break;
    }
    return { results };
  }
}

export interface PublicDocEntry {
  updatedAt: string;
  title: string;
  path: string;
  summary: string;
  markdown: string;
}

/** Public pages only (signed-out view): llms.txt, llms-full.txt, sitemap. Content only when asked. */
export class ExportPublicDocs implements PublicUseCase<{ withMarkdown: boolean }, PublicDocEntry[]> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { withMarkdown: boolean }): Promise<PublicDocEntry[]> {
    const source = await readingSource(this.d);
    const nodes = visibleNodes(source.nodes, { role: null });
    const tree = buildTree(nodes);
    const out: PublicDocEntry[] = [];
    const walk = async (list: typeof tree) => {
      for (const n of list) {
        let markdown = "";
        if (input.withMarkdown) {
          const p = await source.load(n.id);
          markdown = p ? blocksToMarkdown(p.toSnapshot().content) : "";
        }
        out.push({ title: n.title, path: n.path, summary: n.summary, markdown, updatedAt: n.updatedAt.toISOString() });
        await walk(n.children);
      }
    };
    await walk(tree);
    return out;
  }
}

/** Page as Markdown for the "Copy as Markdown" button. Same visibility rules as reading. */
export class GetPageMarkdown implements PublicUseCase<{ segments: string[] }, { markdown: string }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { segments: string[] }, actor: Actor | null) {
    const source = await readingSource(this.d);
    const nodes = visibleNodes(source.nodes, viewerOf(actor));
    const node = resolvePath(input.segments, nodes);
    if (!node) throw new NotFoundError("Page");
    const page = await source.load(node.id);
    if (!page) throw new NotFoundError("Page");
    const s = page.toSnapshot();
    return { markdown: `# ${s.title}\n\n${s.summary ? `${s.summary}\n\n` : ""}${blocksToMarkdown(s.content)}\n` };
  }
}

export class SubmitFeedback
  implements PublicUseCase<{ pageId: string; helpful: boolean; comment?: string }, void>
{
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { pageId: string; helpful: boolean; comment?: string }, actor: Actor | null): Promise<void> {
    const id = pageId(input.pageId);
    const nodes = visibleNodes(await this.d.pages.findAllNodes(), viewerOf(actor));
    if (!nodes.some((n) => n.id === id)) throw new NotFoundError("Page");
    const comment = (input.comment ?? "").trim();
    if (comment.length > 500) throw ValidationError.field("comment", "Comment must be at most 500 characters");
    await this.d.feedback.add({
      pageId: id,
      userId: actor?.userId ?? null,
      helpful: input.helpful,
      comment,
      createdAt: this.d.clock.now(),
    });
  }
}
