import { FixedClock, PassthroughTransaction, RecordingPublisher, SequenceIds } from "@/modules/notes/application/testing/in-memory";
import { Page } from "../../domain/page";
import type { PageId } from "../../domain/page-id";
import type { PageNode } from "../../domain/page-tree";
import type {
  DirectoryUser,
  FeedbackEntry,
  FeedbackRepository,
  PageRepository,
  PageRevision,
  PageSearch,
  RevisionRepository,
  SearchHit,
  SettingsRepository,
  UserDirectory,
} from "../../domain/ports";
import type { Role } from "../../domain/role";
import type { SiteSettings } from "../../domain/site-settings";
import type { DocsDeps } from "../deps";

/** Test doubles for the docs application layer. No database, no framework. */
export class InMemoryPages implements PageRepository {
  rows = new Map<string, ReturnType<Page["toSnapshot"]>>();
  async findById(id: PageId) {
    const s = this.rows.get(id);
    return s ? Page.rehydrate(s) : null;
  }
  async findAllNodes(): Promise<PageNode[]> {
    return [...this.rows.values()].map((s) => ({
      id: s.id, parentId: s.parentId, slug: s.slug, title: s.title, summary: s.summary,
      status: s.status, visibility: s.visibility, position: s.position, updatedAt: s.updatedAt,
    }));
  }
  async save(page: Page) {
    this.rows.set(page.id, page.toSnapshot());
  }
  async updateOrder(entries: { id: string; parentId: string | null; position: number }[]) {
    for (const e of entries) {
      const s = this.rows.get(e.id);
      if (s) this.rows.set(e.id, { ...s, parentId: e.parentId as PageId | null, position: e.position });
    }
  }
  async delete(id: PageId) {
    this.rows.delete(id);
  }
}

export class InMemoryRevisions implements RevisionRepository {
  rows: PageRevision[] = [];
  async add(r: PageRevision) {
    this.rows.push(r);
  }
  async listForPage(pageId: string, limit: number) {
    return this.rows.filter((r) => r.pageId === pageId).reverse().slice(0, limit);
  }
  async findById(id: string) {
    return this.rows.find((r) => r.id === id) ?? null;
  }
}

export class InMemorySettings implements SettingsRepository {
  value: SiteSettings | null = null;
  async get() {
    return this.value;
  }
  async save(s: SiteSettings) {
    this.value = s;
  }
}

export class InMemoryFeedback implements FeedbackRepository {
  rows: FeedbackEntry[] = [];
  async add(e: FeedbackEntry) {
    this.rows.push(e);
  }
  async counts(pageId: string) {
    const mine = this.rows.filter((r) => r.pageId === pageId);
    return { helpful: mine.filter((r) => r.helpful).length, notHelpful: mine.filter((r) => !r.helpful).length };
  }
}

/** Substring match over title and text; enough to test visibility filtering. */
export class InMemorySearch implements PageSearch {
  constructor(private readonly pages: InMemoryPages) {}
  async search(query: string, limit: number, pageIds?: string[]): Promise<SearchHit[]> {
    const q = query.toLowerCase();
    return [...this.pages.rows.values()]
      .filter(s => !pageIds || pageIds.includes(s.id))
      .filter((s) => `${s.title} ${s.contentText}`.toLowerCase().includes(q))
      .slice(0, limit)
      .map((s) => ({ id: s.id, snippet: s.contentText.slice(0, 80) }));
  }
}

export class InMemoryUsers implements UserDirectory {
  rows = new Map<string, DirectoryUser>();
  add(id: string, role: Role) {
    this.rows.set(id, { id, name: id, email: `${id}@example.test`, role, createdAt: new Date(0) });
  }
  async list() {
    return [...this.rows.values()];
  }
  async find(id: string) {
    return this.rows.get(id) ?? null;
  }
  async setRole(id: string, role: Role) {
    const u = this.rows.get(id);
    if (u) this.rows.set(id, { ...u, role });
  }
  async countAdmins() {
    return [...this.rows.values()].filter((u) => u.role === "admin").length;
  }
}

export function makeDocsDeps() {
  const pages = new InMemoryPages();
  const deps = {
    pages,
    revisions: new InMemoryRevisions(),
    settings: new InMemorySettings(),
    feedback: new InMemoryFeedback(),
    search: new InMemorySearch(pages),
    users: new InMemoryUsers(),
    clock: new FixedClock(new Date("2026-01-01T00:00:00Z")),
    ids: new SequenceIds(),
    tx: new PassthroughTransaction(),
    events: new RecordingPublisher(),
  };
  return deps satisfies DocsDeps;
}
