import type { Brand } from "@/shared/domain/brand";
import { ValidationError } from "@/shared/domain/errors";

export type PageId = Brand<string, "PageId">;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function pageId(raw: string): PageId {
  if (!UUID.test(raw)) throw ValidationError.field("id", "Page id must be a UUID");
  return raw.toLowerCase() as PageId;
}
