import { NotFoundError } from "@/shared/domain/errors";
import type { Actor } from "@/shared/application/ports";
import type { Note } from "../domain/note";
import { noteId } from "../domain/note-id";
import type { NoteRepository } from "../domain/note-repository";

/**
 * Loads a note the actor owns. Someone else's note answers "not found", the same as a
 * missing one, so ids of other users' notes cannot be probed.
 */
export async function loadOwnedNote(repo: NoteRepository, rawId: string, actor: Actor): Promise<Note> {
  const note = await repo.findById(noteId(rawId));
  if (!note || !note.isOwnedBy(actor.userId)) throw new NotFoundError("Note");
  return note;
}
