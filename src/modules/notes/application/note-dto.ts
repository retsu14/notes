import type { Note } from "../domain/note";

/** What leaves the application layer. Never expose the aggregate or a DB row. */
export interface NoteDto {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export function toNoteDto(note: Note): NoteDto {
  const s = note.toSnapshot();
  return {
    id: s.id,
    title: s.title,
    body: s.body,
    createdAt: s.createdAt.toISOString(),
    updatedAt: s.updatedAt.toISOString(),
  };
}
