import { and, inArray, asc, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { user } from "@/shared/infrastructure/auth/auth.schema";
import type { DbContext } from "@/shared/infrastructure/db/db-context";
import type { Block } from "../../domain/blocks";
import { Page, type PageSnapshot, type PageStatus, type Visibility } from "../../domain/page";
import type { PageId } from "../../domain/page-id";
import type { PageNode } from "../../domain/page-tree";
import type {
  FeedbackEntry, FeedbackRepository, PageRepository, PageRevision, PageSearch, RevisionRepository,
  SearchHit, SettingsRepository, UserDirectory,
} from "../../domain/ports";
import { parseRole, type Role } from "../../domain/role";
import { parseSettings, type SiteSettings } from "../../domain/site-settings";
import { docsFeedback, docsPageRevisions, docsPages, docsSettings } from "./docs.schema";

type PageRow = typeof docsPages.$inferSelect;

function toPage(row: PageRow): Page {
  return Page.rehydrate({
    id: row.id as PageId,
    parentId: row.parentId as PageId | null,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    content: row.content as Block[],
    contentText: row.contentText,
    visibility: row.visibility as Visibility,
    status: row.status as PageStatus,
    position: row.position,
    version: row.version,
    authorId: row.authorId,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    publishedAt: row.publishedAt,
  });
}

export class DrizzlePageRepository implements PageRepository {
  constructor(private readonly ctx: DbContext) {}

  async findById(id: PageId): Promise<Page | null> {
    const [row] = await this.ctx.db.select().from(docsPages).where(eq(docsPages.id, id)).limit(1);
    return row ? toPage(row) : null;
  }

  async findAllNodes(): Promise<PageNode[]> {
    const rows = await this.ctx.db
      .select({
        id: docsPages.id, parentId: docsPages.parentId, slug: docsPages.slug, title: docsPages.title,
        summary: docsPages.summary, status: docsPages.status, visibility: docsPages.visibility,
        position: docsPages.position, updatedAt: docsPages.updatedAt,
      })
      .from(docsPages)
      .orderBy(asc(docsPages.position));
    return rows.map((r) => ({ ...r, status: r.status as PageStatus, visibility: r.visibility as Visibility }));
  }

  async save(page: Page): Promise<void> {
    const s = page.toSnapshot();
    const { id, createdAt, ...rest } = s;
    await this.ctx.db
      .insert(docsPages)
      .values({ id, createdAt, ...rest })
      .onConflictDoUpdate({
        target: docsPages.id,
        // Position and parent are changed by updateOrder only, so a late autosave cannot undo a move.
        set: {
          slug: rest.slug, title: rest.title, summary: rest.summary, content: rest.content,
          contentText: rest.contentText, visibility: rest.visibility, status: rest.status,
          version: rest.version, updatedAt: rest.updatedAt, publishedAt: rest.publishedAt,
        },
      });
  }

  async updateOrder(entries: { id: string; parentId: string | null; position: number }[]): Promise<void> {
    for (const e of entries) {
      await this.ctx.db.update(docsPages).set({ parentId: e.parentId, position: e.position }).where(eq(docsPages.id, e.id));
    }
  }

  async delete(id: PageId): Promise<void> {
    await this.ctx.db.delete(docsPages).where(eq(docsPages.id, id));
  }
}

/** A course and its initial history must appear together. Never upsert on a collision. */
export class DrizzleCourseWriter {
  constructor(private readonly ctx: DbContext) {}

  async insert(pages: PageSnapshot[], revisions: PageRevision[]) {
    await this.ctx.run(async () => {
      await this.ctx.db.insert(docsPages).values(pages);
      await this.ctx.db.insert(docsPageRevisions).values(revisions);
    });
  }
}

export class DrizzleRevisionRepository implements RevisionRepository {
  constructor(private readonly ctx: DbContext) {}

  async add(r: PageRevision): Promise<void> {
    await this.ctx.db.insert(docsPageRevisions).values(r);
  }

  async listForPage(pageId: string, limit: number): Promise<PageRevision[]> {
    const rows = await this.ctx.db
      .select().from(docsPageRevisions).where(eq(docsPageRevisions.pageId, pageId))
      .orderBy(desc(docsPageRevisions.createdAt), desc(docsPageRevisions.version)).limit(limit);
    return rows.map((r) => ({ ...r, content: r.content as Block[] }));
  }

  async findById(id: string): Promise<PageRevision | null> {
    const [r] = await this.ctx.db.select().from(docsPageRevisions).where(eq(docsPageRevisions.id, id)).limit(1);
    return r ? { ...r, content: r.content as Block[] } : null;
  }
}

export class DrizzleSettingsRepository implements SettingsRepository {
  constructor(private readonly ctx: DbContext) {}

  async get(): Promise<SiteSettings | null> {
    const [row] = await this.ctx.db.select().from(docsSettings).where(eq(docsSettings.id, "site")).limit(1);
    // Re-validate on the way out: a hand-edited row can never break the site.
    try {
      return row ? parseSettings(row.data as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }

  async save(settings: SiteSettings): Promise<void> {
    const now = new Date();
    await this.ctx.db
      .insert(docsSettings)
      .values({ id: "site", data: settings, updatedAt: now })
      .onConflictDoUpdate({ target: docsSettings.id, set: { data: settings, updatedAt: now } });
  }
}

export class DrizzleFeedbackRepository implements FeedbackRepository {
  constructor(private readonly ctx: DbContext) {}

  async add(e: FeedbackEntry): Promise<void> {
    await this.ctx.db.insert(docsFeedback).values(e);
  }

  async counts(pageId: string): Promise<{ helpful: number; notHelpful: number }> {
    const rows = await this.ctx.db
      .select({ helpful: docsFeedback.helpful, n: count() })
      .from(docsFeedback).where(eq(docsFeedback.pageId, pageId)).groupBy(docsFeedback.helpful);
    return {
      helpful: rows.find((r) => r.helpful)?.n ?? 0,
      notHelpful: rows.find((r) => !r.helpful)?.n ?? 0,
    };
  }
}

const escapeLike = (s: string) => s.replace(/[\\%_]/g, (c) => `\\${c}`);

export class DrizzlePageSearch implements PageSearch {
  constructor(private readonly ctx: DbContext) {}

  async search(query: string, limit: number, pageIds?: string[]): Promise<SearchHit[]> {
    const tsq = sql`websearch_to_tsquery('simple', ${query})`;
    const doc = sql`to_tsvector('simple', ${docsPages.title} || ' ' || ${docsPages.contentText})`;
    const like = `%${escapeLike(query)}%`;
    const rows = await this.ctx.db
      .select({
        id: docsPages.id,
        snippet: sql<string>`ts_headline('simple', ${docsPages.contentText}, ${tsq}, 'MaxWords=26, MinWords=10, ShortWord=2, StartSel=<<, StopSel=>>')`,
      })
      .from(docsPages)
      .where(and(
        pageIds ? inArray(docsPages.id, pageIds) : undefined,
        or(sql`${doc} @@ ${tsq}`, ilike(docsPages.title, like), ilike(docsPages.contentText, like)),
      ))
      .orderBy(desc(sql`ts_rank(${doc}, ${tsq})`), desc(ilike(docsPages.title, like)))
      .limit(limit);
    return rows.map((r) => ({ id: r.id, snippet: r.snippet.replace(/<<|>>/g, "") }));
  }
}

export class DrizzleUserDirectory implements UserDirectory {
  constructor(private readonly ctx: DbContext) {}

  private map(r: { id: string; name: string; email: string; role: string; createdAt: Date }) {
    return { ...r, role: parseRole(r.role) as Role };
  }

  async list() {
    const rows = await this.ctx.db
      .select({ id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt })
      .from(user).orderBy(asc(user.createdAt));
    return rows.map((r) => this.map(r));
  }

  async find(userId: string) {
    const [r] = await this.ctx.db
      .select({ id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt })
      .from(user).where(eq(user.id, userId)).limit(1);
    return r ? this.map(r) : null;
  }

  async setRole(userId: string, role: Role) {
    await this.ctx.db.update(user).set({ role, updatedAt: new Date() }).where(eq(user.id, userId));
  }

  async countAdmins() {
    const [r] = await this.ctx.db.select({ n: count() }).from(user).where(eq(user.role, "admin"));
    return r?.n ?? 0;
  }
}

