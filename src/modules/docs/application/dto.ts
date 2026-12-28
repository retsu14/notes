import type { Block, Heading } from "../domain/blocks";
import type { PageSnapshot, PageStatus, Visibility } from "../domain/page";
import type { TreeNode } from "../domain/page-tree";
import type { PageRevision } from "../domain/ports";

export interface PageDto {
  id: string;
  parentId: string | null;
  slug: string;
  path: string;
  title: string;
  summary: string;
  content: Block[];
  visibility: Visibility;
  status: PageStatus;
  position: number;
  version: number;
  updatedAt: string;
  publishedAt: string | null;
}

export function toPageDto(s: PageSnapshot, path: string): PageDto {
  return {
    id: s.id,
    parentId: s.parentId,
    slug: s.slug,
    path,
    title: s.title,
    summary: s.summary,
    content: s.content,
    visibility: s.visibility,
    status: s.status,
    position: s.position,
    version: s.version,
    updatedAt: s.updatedAt.toISOString(),
    publishedAt: s.publishedAt?.toISOString() ?? null,
  };
}

export interface NavDto {
  id: string;
  parentId: string | null;
  title: string;
  summary: string;
  path: string;
  status: PageStatus;
  visibility: Visibility;
  updatedAt: string;
  children: NavDto[];
}

export function toNavDto(n: TreeNode): NavDto {
  return {
    id: n.id,
    parentId: n.parentId,
    title: n.title,
    summary: n.summary,
    path: n.path,
    status: n.status,
    visibility: n.visibility,
    updatedAt: n.updatedAt.toISOString(),
    children: n.children.map(toNavDto),
  };
}

export interface RevisionDto {
  id: string;
  version: number;
  title: string;
  note: string;
  authorId: string;
  createdAt: string;
}

export const toRevisionDto = (r: PageRevision): RevisionDto => ({
  id: r.id,
  version: r.version,
  title: r.title,
  note: r.note,
  authorId: r.authorId,
  createdAt: r.createdAt.toISOString(),
});

export interface PageViewDto {
  bundled?: boolean;
  page: PageDto;
  headings: Heading[];
  breadcrumbs: { title: string; path: string }[];
  prev: { title: string; path: string } | null;
  next: { title: string; path: string } | null;
}
