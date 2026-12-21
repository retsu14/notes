import type { DomainEvent } from "@/shared/domain/domain-event";
import type { NoteId } from "./note-id";

export interface NoteCreated extends DomainEvent {
  readonly name: "note.created";
  readonly noteId: NoteId;
  readonly ownerId: string;
}

export interface NoteUpdated extends DomainEvent {
  readonly name: "note.updated";
  readonly noteId: NoteId;
}

export interface NoteDeleted extends DomainEvent {
  readonly name: "note.deleted";
  readonly noteId: NoteId;
}
