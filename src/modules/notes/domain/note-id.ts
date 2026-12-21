import type { Brand } from "@/shared/domain/brand";
import { ValidationError } from "@/shared/domain/errors";

export type NoteId = Brand<string, "NoteId">;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function noteId(raw: string): NoteId {
  if (!UUID.test(raw)) throw ValidationError.field("id", "Note id must be a UUID");
  return raw.toLowerCase() as NoteId;
}
