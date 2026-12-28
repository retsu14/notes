import type { DomainEvent } from "@/shared/domain/domain-event";
import type { PageId } from "./page-id";

export interface PageCreated extends DomainEvent {
  name: "page.created";
  pageId: PageId;
}
export interface PageUpdated extends DomainEvent {
  name: "page.updated";
  pageId: PageId;
}
export interface PagePublished extends DomainEvent {
  name: "page.published";
  pageId: PageId;
}
export interface PageDeleted extends DomainEvent {
  name: "page.deleted";
  pageId: PageId;
}
