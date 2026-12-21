import "server-only";
import { CreateNote, DeleteNote, GetNote, ListMyNotes, UpdateNote, type NoteDeps } from "@/modules/notes/application/use-cases";
import { DrizzleNoteRepository } from "@/modules/notes/infrastructure/db/drizzle-note-repository";
import { createNotesController } from "@/modules/notes/presentation/http/notes.controller";
import { getDbContext } from "@/shared/infrastructure/db";
import { InProcessEventPublisher, systemClock, uuidGenerator } from "@/shared/infrastructure/system";

export function reportError(error: unknown): void {
  // Details go to the server log only; clients get a generic 500.
  console.error("[unhandled]", error);
}

function build() {
  const ctx = getDbContext();
  const events = new InProcessEventPublisher(reportError);
  const deps: NoteDeps = {
    notes: new DrizzleNoteRepository(ctx),
    clock: systemClock,
    ids: uuidGenerator,
    tx: ctx,
    events,
  };
  return {
    ctx,
    notes: createNotesController({
      create: new CreateNote(deps),
      list: new ListMyNotes(deps),
      get: new GetNote(deps),
      update: new UpdateNote(deps),
      remove: new DeleteNote(deps),
    }),
  };
}

type Container = ReturnType<typeof build>;
const globalForContainer = globalThis as unknown as { __notesContainer?: Container };

/** Composition root: the only place that knows concrete classes. Built on first use. */
export function getContainer(): Container {
  globalForContainer.__notesContainer ??= build();
  return globalForContainer.__notesContainer;
}
