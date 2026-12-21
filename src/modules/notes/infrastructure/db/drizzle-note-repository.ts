import { desc, eq } from "drizzle-orm";
import type { DbContext } from "@/shared/infrastructure/db/db-context";
import { Note } from "../../domain/note";
import type { NoteId } from "../../domain/note-id";
import type { NoteRepository } from "../../domain/note-repository";
import { notesTable } from "./notes.schema";

type Row = typeof notesTable.$inferSelect;

function toDomain(row: Row): Note {
  return Note.rehydrate({
    id: row.id as NoteId,
    ownerId: row.ownerId,
    title: row.title,
    body: row.body,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  });
}

export class DrizzleNoteRepository implements NoteRepository {
  constructor(private readonly ctx: DbContext) {}

  async findById(id: NoteId): Promise<Note | null> {
    const [row] = await this.ctx.db.select().from(notesTable).where(eq(notesTable.id, id)).limit(1);
    return row ? toDomain(row) : null;
  }

  async findByOwner(ownerId: string): Promise<Note[]> {
    const rows = await this.ctx.db
      .select()
      .from(notesTable)
      .where(eq(notesTable.ownerId, ownerId))
      .orderBy(desc(notesTable.createdAt));
    return rows.map(toDomain);
  }

  async save(note: Note): Promise<void> {
    const s = note.toSnapshot();
    await this.ctx.db
      .insert(notesTable)
      .values(s)
      .onConflictDoUpdate({
        target: notesTable.id,
        set: { title: s.title, body: s.body, updatedAt: s.updatedAt },
      });
  }

  async delete(id: NoteId): Promise<void> {
    await this.ctx.db.delete(notesTable).where(eq(notesTable.id, id));
  }
}
