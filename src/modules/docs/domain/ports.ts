import type { Role } from "./role";
import type { Block } from "./blocks";
import type { Page } from "./page";
import type { PageId } from "./page-id";
import type { PageNode } from "./page-tree";
import type { SiteSettings } from "./site-settings";

export interface PageRepository {
  findById(id: PageId): Promise<Page | null>;
  /** Every page without its content. Documentation sites are small, so this is cheap. */
  findAllNodes(): Promise<PageNode[]>;
  save(page: Page): Promise<void>;
  /** Moves pages in the tree: sets parent and position for each entry. */
  updateOrder(entries: { id: string; parentId: string | null; position: number }[]): Promise<void>;
  delete(id: PageId): Promise<void>;
}

export interface PageRevision {
  id: string;
  pageId: string;
  version: number;
  title: string;
  summary: string;
  content: Block[];
  authorId: string;
  note: string;
  createdAt: Date;
}

export interface RevisionRepository {
  add(revision: PageRevision): Promise<void>;
  /** Newest first. */
  listForPage(pageId: string, limit: number): Promise<PageRevision[]>;
  findById(id: string): Promise<PageRevision | null>;
}

export interface SettingsRepository {
  get(): Promise<SiteSettings | null>;
  save(settings: SiteSettings): Promise<void>;
}

export interface FeedbackEntry {
  pageId: string;
  userId: string | null;
  helpful: boolean;
  comment: string;
  createdAt: Date;
}

export interface FeedbackRepository {
  add(entry: FeedbackEntry): Promise<void>;
  counts(pageId: string): Promise<{ helpful: number; notHelpful: number }>;
}

export interface SearchHit {
  id: string;
  snippet: string;
}

export interface PageSearch {
  /** Best matches first. May include pages the viewer cannot see; the use case filters them. */
  search(query: string, limit: number, pageIds?: string[]): Promise<SearchHit[]>;
}

export interface DirectoryUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface UserDirectory {
  list(): Promise<DirectoryUser[]>;
  find(userId: string): Promise<DirectoryUser | null>;
  setRole(userId: string, role: Role): Promise<void>;
  countAdmins(): Promise<number>;
}
