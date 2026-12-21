import { AggregateRoot } from "@/shared/domain/entity";
import { Body } from "./body";
import type { NoteCreated, NoteDeleted, NoteUpdated } from "./note-events";
import type { NoteId } from "./note-id";
import { Title } from "./title";

export interface NoteSnapshot {
  id: NoteId;
  ownerId: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

/** A user's note. Aggregate root: all changes go through these methods. */
export class Note extends AggregateRoot<NoteId> {
  private constructor(
    id: NoteId,
    readonly ownerId: string,
    private _title: Title,
    private _body: Body,
    readonly createdAt: Date,
    private _updatedAt: Date,
  ) {
    super(id);
  }

  static create(input: { id: NoteId; ownerId: string; title: string; body: string; now: Date }): Note {
    const note = new Note(
      input.id,
      input.ownerId,
      Title.create(input.title),
      Body.create(input.body),
      input.now,
      input.now,
    );
    const created: NoteCreated = { name: "note.created", occurredAt: input.now, noteId: input.id, ownerId: input.ownerId };
    note.record(created);
    return note;
  }

  /** Rebuilds a stored note. Records no events. */
  static rehydrate(s: NoteSnapshot): Note {
    return new Note(s.id, s.ownerId, Title.create(s.title), Body.create(s.body), s.createdAt, s.updatedAt);
  }

  get title(): Title {
    return this._title;
  }

  get body(): Body {
    return this._body;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  isOwnedBy(userId: string): boolean {
    return this.ownerId === userId;
  }

  /** Applies the given changes together; nothing changes if any value is invalid. */
  edit(changes: { title?: string; body?: string }, now: Date): void {
    const title = changes.title === undefined ? this._title : Title.create(changes.title);
    const body = changes.body === undefined ? this._body : Body.create(changes.body);
    if (title.equals(this._title) && body.equals(this._body)) return;
    this._title = title;
    this._body = body;
    this._updatedAt = now;
    const updated: NoteUpdated = { name: "note.updated", occurredAt: now, noteId: this.id };
    this.record(updated);
  }

  /** Marks the note as deleted for event purposes; the repository removes the row. */
  markDeleted(now: Date): void {
    const deleted: NoteDeleted = { name: "note.deleted", occurredAt: now, noteId: this.id };
    this.record(deleted);
  }

  toSnapshot(): NoteSnapshot {
    return {
      id: this.id,
      ownerId: this.ownerId,
      title: this._title.value,
      body: this._body.value,
      createdAt: this.createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
