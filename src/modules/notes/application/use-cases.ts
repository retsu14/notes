import type {
  Actor,
  Clock,
  EventPublisher,
  IdGenerator,
  TransactionManager,
  UseCase,
} from "@/shared/application/ports";
import { Note } from "../domain/note";
import { noteId } from "../domain/note-id";
import type { NoteRepository } from "../domain/note-repository";
import { loadOwnedNote } from "./load-owned-note";
import { toNoteDto, type NoteDto } from "./note-dto";

export interface NoteDeps {
  notes: NoteRepository;
  clock: Clock;
  ids: IdGenerator;
  tx: TransactionManager;
  events: EventPublisher;
}

export class CreateNote implements UseCase<{ title: string; body: string }, NoteDto> {
  constructor(private readonly d: NoteDeps) {}

  async execute(input: { title: string; body: string }, actor: Actor): Promise<NoteDto> {
    const note = Note.create({
      id: noteId(this.d.ids.next()),
      ownerId: actor.userId,
      title: input.title,
      body: input.body,
      now: this.d.clock.now(),
    });
    await this.d.tx.run(() => this.d.notes.save(note));
    await this.d.events.publish(note.pullEvents());
    return toNoteDto(note);
  }
}

export class ListMyNotes implements UseCase<void, NoteDto[]> {
  constructor(private readonly d: NoteDeps) {}

  async execute(_input: void, actor: Actor): Promise<NoteDto[]> {
    const notes = await this.d.notes.findByOwner(actor.userId);
    return notes.map(toNoteDto);
  }
}

export class GetNote implements UseCase<{ id: string }, NoteDto> {
  constructor(private readonly d: NoteDeps) {}

  async execute(input: { id: string }, actor: Actor): Promise<NoteDto> {
    return toNoteDto(await loadOwnedNote(this.d.notes, input.id, actor));
  }
}

export class UpdateNote implements UseCase<{ id: string; title?: string; body?: string }, NoteDto> {
  constructor(private readonly d: NoteDeps) {}

  async execute(input: { id: string; title?: string; body?: string }, actor: Actor): Promise<NoteDto> {
    const note = await loadOwnedNote(this.d.notes, input.id, actor);
    note.edit({ title: input.title, body: input.body }, this.d.clock.now());
    await this.d.tx.run(() => this.d.notes.save(note));
    await this.d.events.publish(note.pullEvents());
    return toNoteDto(note);
  }
}

export class DeleteNote implements UseCase<{ id: string }, void> {
  constructor(private readonly d: NoteDeps) {}

  async execute(input: { id: string }, actor: Actor): Promise<void> {
    const note = await loadOwnedNote(this.d.notes, input.id, actor);
    note.markDeleted(this.d.clock.now());
    await this.d.tx.run(() => this.d.notes.delete(note.id));
    await this.d.events.publish(note.pullEvents());
  }
}
