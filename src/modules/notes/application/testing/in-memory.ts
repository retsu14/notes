import type { Clock, EventPublisher, IdGenerator, TransactionManager } from "@/shared/application/ports";
import type { DomainEvent } from "@/shared/domain/domain-event";
import { Note } from "../../domain/note";
import type { NoteId } from "../../domain/note-id";
import type { NoteRepository } from "../../domain/note-repository";
import type { NoteDeps } from "../use-cases";

/** Test doubles for the application layer. No database, no framework. */
export class InMemoryNoteRepository implements NoteRepository {
  private rows = new Map<string, ReturnType<Note["toSnapshot"]>>();

  async findById(id: NoteId) {
    const s = this.rows.get(id);
    return s ? Note.rehydrate(s) : null;
  }

  async findByOwner(ownerId: string) {
    return [...this.rows.values()]
      .filter((s) => s.ownerId === ownerId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .map((s) => Note.rehydrate(s));
  }

  async save(note: Note) {
    this.rows.set(note.id, note.toSnapshot());
  }

  async delete(id: NoteId) {
    this.rows.delete(id);
  }
}

export class FixedClock implements Clock {
  constructor(private current: Date) {}
  now() {
    return this.current;
  }
  set(date: Date) {
    this.current = date;
  }
}

export class SequenceIds implements IdGenerator {
  private n = 0;
  next() {
    this.n += 1;
    return `00000000-0000-4000-8000-${String(this.n).padStart(12, "0")}`;
  }
}

export class RecordingPublisher implements EventPublisher {
  published: DomainEvent[] = [];
  async publish(events: readonly DomainEvent[]) {
    this.published.push(...events);
  }
}

export class PassthroughTransaction implements TransactionManager {
  async run<T>(work: () => Promise<T>) {
    return work();
  }
}

export function makeDeps(): NoteDeps & { events: RecordingPublisher; clock: FixedClock } {
  return {
    notes: new InMemoryNoteRepository(),
    clock: new FixedClock(new Date("2026-01-01T00:00:00Z")),
    ids: new SequenceIds(),
    tx: new PassthroughTransaction(),
    events: new RecordingPublisher(),
  };
}
