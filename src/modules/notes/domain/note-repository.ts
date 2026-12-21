import type { Note } from "./note";
import type { NoteId } from "./note-id";

/** Persistence contract for the Note aggregate. Implemented in infrastructure. */
export interface NoteRepository {
  findById(id: NoteId): Promise<Note | null>;
  findByOwner(ownerId: string): Promise<Note[]>;
  /** Inserts or updates. */
  save(note: Note): Promise<void>;
  delete(id: NoteId): Promise<void>;
}
