import { AggregateRoot } from "@/shared/domain/entity";
import { ValidationError } from "@/shared/domain/errors";
import { blocksToText, parseBlocks, type Block } from "./blocks";
import type { PageCreated, PageDeleted, PagePublished, PageUpdated } from "./page-events";
import type { PageId } from "./page-id";
import { Slug } from "./slug";

export const PAGE_STATUSES = ["draft", "in_review", "published"] as const;
export type PageStatus = (typeof PAGE_STATUSES)[number];

/** public: anyone. members: signed-in accounts (your students). staff: admins and teachers only. */
export const VISIBILITIES = ["public", "members", "staff"] as const;
export type Visibility = (typeof VISIBILITIES)[number];

export const TITLE_MAX = 200;
export const SUMMARY_MAX = 300;

export interface PageSnapshot {
  id: PageId;
  parentId: PageId | null;
  slug: string;
  title: string;
  summary: string;
  content: Block[];
  contentText: string;
  visibility: Visibility;
  status: PageStatus;
  position: number;
  version: number;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
}

function cleanTitle(raw: string): string {
  const v = raw.trim();
  if (!v) throw ValidationError.field("title", "Title is required");
  if (v.length > TITLE_MAX) throw ValidationError.field("title", `Title must be at most ${TITLE_MAX} characters`);
  return v;
}

function cleanSummary(raw: string): string {
  const v = raw.trim();
  if (v.length > SUMMARY_MAX) throw ValidationError.field("summary", `Summary must be at most ${SUMMARY_MAX} characters`);
  return v;
}

function cleanVisibility(raw: string): Visibility {
  if (!(VISIBILITIES as readonly string[]).includes(raw)) {
    throw ValidationError.field("visibility", "Visibility must be public, members or staff");
  }
  return raw as Visibility;
}

/** One documentation page. Aggregate root: every change goes through these methods. */
export class Page extends AggregateRoot<PageId> {
  private constructor(
    id: PageId,
    private s: PageSnapshot,
  ) {
    super(id);
  }

  static create(input: {
    id: PageId;
    parentId: PageId | null;
    slug: string;
    title: string;
    summary?: string;
    content?: unknown;
    visibility?: string;
    position: number;
    authorId: string;
    now: Date;
  }): Page {
    const content = parseBlocks(input.content ?? []);
    const page = new Page(input.id, {
      id: input.id,
      parentId: input.parentId,
      slug: Slug.create(input.slug).value,
      title: cleanTitle(input.title),
      summary: cleanSummary(input.summary ?? ""),
      content,
      contentText: blocksToText(content),
      visibility: cleanVisibility(input.visibility ?? "public"),
      status: "draft",
      position: input.position,
      version: 1,
      authorId: input.authorId,
      createdAt: input.now,
      updatedAt: input.now,
      publishedAt: null,
    });
    const e: PageCreated = { name: "page.created", occurredAt: input.now, pageId: input.id };
    page.record(e);
    return page;
  }

  /** Rebuilds a stored page. Records no events. */
  static rehydrate(s: PageSnapshot): Page {
    return new Page(s.id, { ...s });
  }

  get parentId(): PageId | null {
    return this.s.parentId;
  }
  get slug(): string {
    return this.s.slug;
  }
  get title(): string {
    return this.s.title;
  }
  get status(): PageStatus {
    return this.s.status;
  }
  get visibility(): Visibility {
    return this.s.visibility;
  }
  get version(): number {
    return this.s.version;
  }
  get position(): number {
    return this.s.position;
  }

  /** Applies the given changes together; nothing changes if any value is invalid or nothing differs. */
  edit(changes: { title?: string; summary?: string; content?: unknown; visibility?: string }, now: Date): boolean {
    const title = changes.title === undefined ? this.s.title : cleanTitle(changes.title);
    const summary = changes.summary === undefined ? this.s.summary : cleanSummary(changes.summary);
    const visibility = changes.visibility === undefined ? this.s.visibility : cleanVisibility(changes.visibility);
    const content = changes.content === undefined ? this.s.content : parseBlocks(changes.content);
    const contentChanged = changes.content !== undefined && JSON.stringify(content) !== JSON.stringify(this.s.content);
    if (
      title === this.s.title &&
      summary === this.s.summary &&
      visibility === this.s.visibility &&
      !contentChanged
    ) {
      return false;
    }
    this.s = {
      ...this.s,
      title,
      summary,
      visibility,
      content,
      contentText: contentChanged ? blocksToText(content) : this.s.contentText,
      version: this.s.version + 1,
      updatedAt: now,
    };
    const e: PageUpdated = { name: "page.updated", occurredAt: now, pageId: this.id };
    this.record(e);
    return true;
  }

  changeSlug(raw: string, now: Date): void {
    const slug = Slug.create(raw).value;
    if (slug === this.s.slug) return;
    this.s = { ...this.s, slug, updatedAt: now };
  }

  changeStatus(status: PageStatus, now: Date): void {
    if (status === this.s.status) return;
    this.s = {
      ...this.s,
      status,
      updatedAt: now,
      publishedAt: status === "published" ? (this.s.publishedAt ?? now) : this.s.publishedAt,
    };
    if (status === "published") {
      const e: PagePublished = { name: "page.published", occurredAt: now, pageId: this.id };
      this.record(e);
    }
  }

  /** Marks the page as deleted for event purposes; the repository removes the row. */
  markDeleted(now: Date): void {
    const e: PageDeleted = { name: "page.deleted", occurredAt: now, pageId: this.id };
    this.record(e);
  }

  toSnapshot(): PageSnapshot {
    return { ...this.s };
  }
}
