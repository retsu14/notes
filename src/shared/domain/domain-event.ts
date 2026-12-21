export interface DomainEvent {
  /** Past tense, dotted: "note.created". */
  readonly name: string;
  readonly occurredAt: Date;
}
