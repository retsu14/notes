import type { Actor, UseCase } from "@/shared/application/ports";
import { ConflictError, NotFoundError, ValidationError } from "@/shared/domain/errors";
import { Page, PAGE_STATUSES, type PageStatus } from "../domain/page";
import { pageId, type PageId } from "../domain/page-id";
import { buildTree, childrenOf, pathSegments, wouldCreateCycle, type PageNode } from "../domain/page-tree";
import type { PageRevision } from "../domain/ports";
import { Slug } from "../domain/slug";
import { requireStaff, type DocsDeps } from "./deps";
import { toNavDto, toPageDto, toRevisionDto, type NavDto, type PageDto, type RevisionDto } from "./dto";

function slugTaken(nodes: readonly PageNode[], parentId: string | null, slug: string, exceptId?: string): boolean {
  return nodes.some((n) => n.parentId === parentId && n.slug === slug && n.id !== exceptId);
}

function uniqueSlug(nodes: readonly PageNode[], parentId: string | null, base: string): string {
  let slug = base;
  for (let i = 2; slugTaken(nodes, parentId, slug); i++) slug = `${base.slice(0, 70)}-${i}`;
  return slug;
}

async function loadPage(d: DocsDeps, id: string): Promise<Page> {
  const page = await d.pages.findById(pageId(id));
  if (!page) throw new NotFoundError("Page");
  return page;
}

function revisionOf(d: DocsDeps, page: Page, actor: Actor, note: string): PageRevision {
  const s = page.toSnapshot();
  return {
    id: d.ids.next(),
    pageId: s.id,
    version: s.version,
    title: s.title,
    summary: s.summary,
    content: s.content,
    authorId: actor.userId,
    note,
    createdAt: d.clock.now(),
  };
}

/** Every page in every state, as a tree. Staff only. */
export class ListAllPages implements UseCase<void, { tree: NavDto[] }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(_input: void, actor: Actor) {
    requireStaff(actor);
    return { tree: buildTree(await this.d.pages.findAllNodes()).map(toNavDto) };
  }
}

export class GetPageForEditing
  implements UseCase<{ id: string }, { page: PageDto; feedback: { helpful: number; notHelpful: number } }>
{
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string }, actor: Actor) {
    requireStaff(actor);
    const page = await loadPage(this.d, input.id);
    const nodes = await this.d.pages.findAllNodes();
    return {
      page: toPageDto(page.toSnapshot(), pathSegments(page.id, nodes).join("/")),
      feedback: await this.d.feedback.counts(page.id),
    };
  }
}

export interface CreatePageInput {
  parentId?: string | null;
  title: string;
  slug?: string;
  summary?: string;
  content?: unknown;
  visibility?: string;
}

export class CreatePage implements UseCase<CreatePageInput, PageDto> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: CreatePageInput, actor: Actor): Promise<PageDto> {
    requireStaff(actor);
    const parentId = input.parentId ? pageId(input.parentId) : null;
    const nodes = await this.d.pages.findAllNodes();
    if (parentId && !nodes.some((n) => n.id === parentId)) throw new NotFoundError("Parent page");
    let slug: string;
    if (input.slug) {
      slug = Slug.create(input.slug).value;
      if (slugTaken(nodes, parentId, slug)) throw new ConflictError(`Another page here already uses "${slug}"`);
    } else {
      slug = uniqueSlug(nodes, parentId, Slug.fromTitle(input.title).value);
    }
    const siblings = childrenOf(parentId, nodes);
    const page = Page.create({
      id: pageId(this.d.ids.next()),
      parentId,
      slug,
      title: input.title,
      summary: input.summary,
      content: input.content,
      visibility: input.visibility,
      position: siblings.length ? Math.max(...siblings.map((s) => s.position)) + 1 : 0,
      authorId: actor.userId,
      now: this.d.clock.now(),
    });
    await this.d.tx.run(async () => {
      await this.d.pages.save(page);
      await this.d.revisions.add(revisionOf(this.d, page, actor, "Created"));
    });
    await this.d.events.publish(page.pullEvents());
    return toPageDto(page.toSnapshot(), [...pathSegments(parentId ?? "", nodes), slug].join("/"));
  }
}

export interface UpdatePageInput {
  id: string;
  title?: string;
  slug?: string;
  summary?: string;
  content?: unknown;
  visibility?: string;
  /** True when the author pressed "Save version"; autosave leaves it false so history stays readable. */
  saveVersion?: boolean;
  note?: string;
}

export class UpdatePage implements UseCase<UpdatePageInput, PageDto> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: UpdatePageInput, actor: Actor): Promise<PageDto> {
    requireStaff(actor);
    const page = await loadPage(this.d, input.id);
    const nodes = await this.d.pages.findAllNodes();
    const now = this.d.clock.now();
    if (input.slug !== undefined) {
      const slug = Slug.create(input.slug).value;
      if (slugTaken(nodes, page.parentId, slug, page.id)) throw new ConflictError(`Another page here already uses "${slug}"`);
      page.changeSlug(slug, now);
    }
    const changed = page.edit(
      { title: input.title, summary: input.summary, content: input.content, visibility: input.visibility },
      now,
    );
    await this.d.tx.run(async () => {
      await this.d.pages.save(page);
      if (input.saveVersion && changed) {
        await this.d.revisions.add(revisionOf(this.d, page, actor, (input.note ?? "").trim().slice(0, 200)));
      }
    });
    await this.d.events.publish(page.pullEvents());
    const fresh = await this.d.pages.findAllNodes();
    return toPageDto(page.toSnapshot(), pathSegments(page.id, fresh).join("/"));
  }
}

export class ChangePageStatus implements UseCase<{ id: string; status: string }, PageDto> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string; status: string }, actor: Actor): Promise<PageDto> {
    requireStaff(actor);
    if (!(PAGE_STATUSES as readonly string[]).includes(input.status)) {
      throw ValidationError.field("status", "Status must be draft, in_review or published");
    }
    const page = await loadPage(this.d, input.id);
    const status = input.status as PageStatus;
    const before = page.status;
    page.changeStatus(status, this.d.clock.now());
    await this.d.tx.run(async () => {
      await this.d.pages.save(page);
      if (status === "published" && before !== "published") {
        await this.d.revisions.add(revisionOf(this.d, page, actor, "Published"));
      }
    });
    await this.d.events.publish(page.pullEvents());
    const nodes = await this.d.pages.findAllNodes();
    return toPageDto(page.toSnapshot(), pathSegments(page.id, nodes).join("/"));
  }
}

/** Put a page under another parent (or at the top) at a position among its new siblings. */
export class MovePage implements UseCase<{ id: string; parentId: string | null; index: number }, void> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string; parentId: string | null; index: number }, actor: Actor): Promise<void> {
    requireStaff(actor);
    const id = pageId(input.id);
    const parentId: PageId | null = input.parentId ? pageId(input.parentId) : null;
    const nodes = await this.d.pages.findAllNodes();
    const node = nodes.find((n) => n.id === id);
    if (!node) throw new NotFoundError("Page");
    if (parentId && !nodes.some((n) => n.id === parentId)) throw new NotFoundError("Parent page");
    if (wouldCreateCycle(id, parentId, nodes)) throw new ConflictError("A page cannot be moved below itself");
    if (slugTaken(nodes, parentId, node.slug, id)) {
      throw new ConflictError(`Another page there already uses "${node.slug}". Rename one of them first.`);
    }
    const siblings = childrenOf(parentId, nodes).filter((n) => n.id !== id);
    const at = Math.min(Math.max(Math.trunc(input.index), 0), siblings.length);
    const ordered = [...siblings.slice(0, at).map((s) => s.id), id as string, ...siblings.slice(at).map((s) => s.id)];
    await this.d.tx.run(() =>
      this.d.pages.updateOrder(ordered.map((pid, position) => ({ id: pid, parentId, position }))),
    );
  }
}

export class DeletePage implements UseCase<{ id: string }, void> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string }, actor: Actor): Promise<void> {
    requireStaff(actor);
    const page = await loadPage(this.d, input.id);
    const nodes = await this.d.pages.findAllNodes();
    if (nodes.some((n) => n.parentId === page.id)) {
      throw new ConflictError("This page has pages below it. Move or delete those first.");
    }
    page.markDeleted(this.d.clock.now());
    await this.d.tx.run(() => this.d.pages.delete(page.id));
    await this.d.events.publish(page.pullEvents());
  }
}

export class ListRevisions implements UseCase<{ id: string }, { revisions: RevisionDto[] }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string }, actor: Actor) {
    requireStaff(actor);
    const page = await loadPage(this.d, input.id);
    return { revisions: (await this.d.revisions.listForPage(page.id, 50)).map(toRevisionDto) };
  }
}

export class GetRevision implements UseCase<{ id: string; revisionId: string }, { title: string; summary: string; content: unknown }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string; revisionId: string }, actor: Actor) {
    requireStaff(actor);
    const rev = await this.d.revisions.findById(input.revisionId);
    if (!rev || rev.pageId !== input.id) throw new NotFoundError("Version");
    return { title: rev.title, summary: rev.summary, content: rev.content };
  }
}

export class RestoreRevision implements UseCase<{ id: string; revisionId: string }, PageDto> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { id: string; revisionId: string }, actor: Actor): Promise<PageDto> {
    requireStaff(actor);
    const page = await loadPage(this.d, input.id);
    const rev = await this.d.revisions.findById(input.revisionId);
    if (!rev || rev.pageId !== page.id) throw new NotFoundError("Version");
    page.edit({ title: rev.title, summary: rev.summary, content: rev.content }, this.d.clock.now());
    await this.d.tx.run(async () => {
      await this.d.pages.save(page);
      await this.d.revisions.add(revisionOf(this.d, page, actor, `Restored version ${rev.version}`));
    });
    await this.d.events.publish(page.pullEvents());
    const nodes = await this.d.pages.findAllNodes();
    return toPageDto(page.toSnapshot(), pathSegments(page.id, nodes).join("/"));
  }
}
